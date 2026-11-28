import {
	IDBFactory,
	IDBObjectStore,
	IDBOpenDBRequest,
	IDBVersionChangeEvent,
} from "fake-indexeddb";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createGameUseCases } from "../src/application/gameUseCases";
import { LoadProblemDecisionService } from "../src/application/loadProblemQueue";
import { LoadProblemResolutionService } from "../src/application/loadProblemResolutionService";
import { queueDataFileStorageWrites } from "../src/persistence/queuedDataFileStorage";
import { IndexedDbDataFileStorage } from "../src/storage/indexedDbDataFileStorage";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { fixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

const file = { category: "game", fileName: "game_test.json" } as const;
const bytes = (value: string) => new TextEncoder().encode(value);

async function pendingRecovery() {
	const storage = new IndexedDbDataFileStorage();
	await storage.writeInternal(file, bytes("old"), {});
	await storage.writeInternal(file, bytes("new"), { backup: true });
	await storage.deleteInternal(file);
	const [candidate] = await storage.listRecoveries();
	const recovery = await storage.requestRecovery(candidate.recoveryKey);
	if (recovery.status !== "decisionRequired")
		throw new Error("Missing recovery");
	return { storage, commandId: recovery.commandId, candidate };
}
beforeEach(() => vi.stubGlobal("indexedDB", new IDBFactory()));
afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("PWA save queue", () => {
	it("defers only the selected backup recovery while a separate save waits", async () => {
		const { storage: adapter, commandId: earlierId } = await pendingRecovery();
		await adapter.continueInternalCommand(earlierId, "finishLater");
		const storage = queueDataFileStorageWrites(adapter);
		const { persistence } = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		const resolver = new LoadProblemResolutionService(
			new LoadProblemDecisionService(),
			persistence,
		);
		const [recovery] = await persistence.listWriteRecoveries("game");
		if (!recovery) throw new Error("Expected a backup recovery");
		const occupied = { ...file, fileName: "game_occupied.json" };
		await storage.writeInternal(occupied, bytes("occupied"), {});
		let saveId = "";
		await expect(
			storage.writeInternal(occupied, bytes("new"), {
				createOnly: true,
				resolveTargetConflict: true,
			}),
		).rejects.toSatisfy((error: { commandId: string }) => {
			saveId = error.commandId;
			return !!saveId;
		});
		const followingFile = { ...file, fileName: "game_following_write.json" };
		const followingWrite = storage.writeInternal(
			followingFile,
			bytes("queued"),
			{},
		);
		await expect(
			resolver.resolve(
				{ ...recovery, queueType: "write", value: recovery },
				"later",
			),
		).resolves.toEqual({ applied: true });
		const forward = vi.spyOn(adapter, "continueInternalCommand");
		await expect(
			persistence.resolveWriteRecovery(recovery.commandId, "keepOld"),
		).rejects.toMatchObject({ reason: "decisionExpired" });
		await expect(
			persistence.finishInternalStorageCommand(recovery.commandId),
		).rejects.toMatchObject({ reason: "decisionExpired" });
		expect(forward).not.toHaveBeenCalled();
		expect(
			await storage.continueInternalCommand(recovery.commandId, "keepOld"),
		).toBe("discarded");
		expect(await storage.readInternal(file, "backup")).toEqual({
			status: "success",
			bytes: bytes("old"),
		});
		expect(await storage.readInternal(followingFile)).toMatchObject({
			status: "error",
		});
		await expect(
			storage.continueInternalCommand(saveId, "cancel"),
		).resolves.toBe("completed");
		await followingWrite;
		expect(await storage.readInternal(followingFile)).toEqual({
			status: "success",
			bytes: bytes("queued"),
		});
		const [renewed] = await persistence.listWriteRecoveries("game");
		expect(renewed?.recoveryKey).toBe(recovery.recoveryKey);
		expect(renewed?.commandId).not.toBe(recovery.commandId);
	});

	it("reports a registered recovery as expired if the backup changed before the decision", async () => {
		const { storage: adapter, commandId } = await pendingRecovery();
		await adapter.continueInternalCommand(commandId, "finishLater");
		const storage = queueDataFileStorageWrites(adapter);
		const { persistence } = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		const [recovery] = await persistence.listWriteRecoveries("game");
		if (!recovery) throw new Error("Expected a backup recovery");
		await adapter.writeInternal(file, bytes("other old"), {});
		await adapter.writeInternal(file, bytes("other new"), { backup: true });
		await adapter.deleteInternal(file);
		const forward = vi.spyOn(adapter, "continueInternalCommand");

		await expect(
			persistence.resolveWriteRecovery(recovery.commandId, "keepOld"),
		).rejects.toMatchObject({ reason: "decisionExpired" });
		expect(forward).toHaveBeenCalledExactlyOnceWith(
			recovery.commandId,
			"keepOld",
			undefined,
		);
		await expect(
			persistence.resolveWriteRecovery(recovery.commandId, "keepOld"),
		).rejects.toMatchObject({ reason: "decisionExpired" });
		expect(forward).toHaveBeenCalledTimes(1);
		expect(await storage.readInternal(file)).toMatchObject({ status: "error" });
		const [renewed] = await persistence.listWriteRecoveries("game");
		if (!renewed) throw new Error("Expected a new backup recovery");
		expect(renewed.commandId).not.toBe(recovery.commandId);
		await expect(
			persistence.resolveWriteRecovery(renewed.commandId, "keepOld"),
		).resolves.toMatchObject({ status: "recovered" });
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("other old"),
		});
	});

	it.each([
		{ decision: "overwrite", sameSource: false },
		{ decision: "keepBoth", sameSource: false },
		{ decision: "cancel", sameSource: false },
		{ decision: "keepBoth", sameSource: true },
	] as const)(
		"preserves the duplicate source and releases the next write ($decision, same source: $sameSource)",
		async ({ decision, sameSource }) => {
			const storage = queueDataFileStorageWrites(
				new IndexedDbDataFileStorage(),
			);
			const game = createGameUseCases(
				createTestObjectPersistence(storage, fixedDomainServices),
				fixedDomainServices,
			);
			game.session.setPreparedGame(createTestGame());
			const source = await game.persistence.saveLoadedGameAs("Source");
			game.session.advanceLoadedGameTime();
			const target = sameSource
				? source
				: await game.persistence.saveLoadedGameAs("Occupied");
			const session = game.session.getLoadedGame();
			const sourceFile = { ...file, fileName: `${source.id}.json` };
			const targetFile = { ...file, fileName: `${target.id}.json` };
			const sourceBefore = await storage.readInternal(sourceFile);
			const targetBefore = await storage.readInternal(targetFile);

			let commandId = "";
			await expect(
				game.persistence.duplicateSavedGame(source.id, target.name),
			).rejects.toSatisfy((error: { commandId: string; reason: string }) => {
				commandId = error.commandId;
				return error.reason === "targetExists" && !!commandId;
			});
			const followingWrite = storage.writeInternal(file, bytes("queued"), {});
			if (sameSource) {
				await expect(
					game.persistence.continueGameFileAction(commandId, "overwrite"),
				).rejects.toMatchObject({ reason: "protectedObject" });
			}
			expect(await storage.readInternal(file)).toMatchObject({
				status: "error",
			});
			expect(await storage.readInternal(targetFile)).toEqual(targetBefore);

			await game.persistence.continueGameFileAction(commandId, decision);
			await followingWrite;
			expect(await storage.readInternal(file)).toEqual({
				status: "success",
				bytes: bytes("queued"),
			});
			expect(await storage.readInternal(sourceFile)).toEqual(sourceBefore);
			expect(game.session.getLoadedGame()).toEqual(session);
			if (decision !== "overwrite")
				expect(await storage.readInternal(targetFile)).toEqual(targetBefore);
			if (decision !== "cancel") {
				const copyId = decision === "keepBoth" ? `${target.id}_2` : target.id;
				expect(
					(await game.persistence.loadGame(copyId)).document.time.currentNight,
				).toBe(0);
			}
		},
	);

	it.each(["overwrite", "keepBoth", "cancel"] as const)(
		"continues a conflicting rename and releases the next write: %s",
		async (decision) => {
			const storage = queueDataFileStorageWrites(
				new IndexedDbDataFileStorage(),
			);
			const persistence = createTestObjectPersistence(
				storage,
				fixedDomainServices,
			);
			const game = createGameUseCases(persistence, fixedDomainServices);
			game.session.setPreparedGame(createTestGame());
			const source = await game.persistence.saveLoadedGameAs("Source");
			game.session.advanceLoadedGameTime();
			const target = await game.persistence.saveLoadedGameAs("Occupied");
			const sourceFile = { ...file, fileName: `${source.id}.json` };
			const targetFile = { ...file, fileName: `${target.id}.json` };
			const sourceBefore = await storage.readInternal(sourceFile);
			const targetBefore = await storage.readInternal(targetFile);
			// The load screen can rename a file without a game in its session.
			const active =
				decision === "overwrite"
					? game
					: createGameUseCases(persistence, fixedDomainServices);
			if (active === game) await game.persistence.loadGame(source.id);

			let commandId = "";
			await expect(
				active.persistence.renameSavedGame(source.id, target.name),
			).rejects.toSatisfy((error: { commandId: string; reason: string }) => {
				commandId = error.commandId;
				return error.reason === "targetExists" && !!commandId;
			});
			const followingWrite = storage.writeInternal(file, bytes("queued"), {});
			expect(await storage.readInternal(sourceFile)).toEqual(sourceBefore);
			expect(await storage.readInternal(targetFile)).toEqual(targetBefore);
			expect(await storage.readInternal(file)).toMatchObject({
				status: "error",
			});

			await active.persistence.continueGameFileAction(commandId, decision);
			await followingWrite;
			expect(await storage.readInternal(file)).toEqual({
				status: "success",
				bytes: bytes("queued"),
			});
			if (decision === "cancel") {
				expect(await storage.readInternal(sourceFile)).toEqual(sourceBefore);
			} else {
				expect(await storage.readInternal(sourceFile)).toMatchObject({
					status: "error",
				});
			}
			if (decision === "overwrite") {
				expect(active.session.getLoadedGame()).toMatchObject({
					storageKey: target.id,
					document: { time: { currentNight: 0 } },
				});
				expect(
					(await active.persistence.loadGame(target.id)).document.time
						.currentNight,
				).toBe(0);
			} else {
				expect(await storage.readInternal(targetFile)).toEqual(targetBefore);
				expect(active.session.getLoadedGame()).toBeUndefined();
				if (decision === "keepBoth") {
					const renamed = await active.persistence.loadGame("game_occupied_2");
					expect(renamed.document.time.currentNight).toBe(0);
				}
			}
		},
	);

	it("queues backup restoration behind a pending save decision", async () => {
		const storage = queueDataFileStorageWrites(new IndexedDbDataFileStorage());
		await storage.writeInternal(file, bytes("backup"), {});
		await storage.writeInternal(file, bytes("primary"), { backup: true });
		await storage.deleteInternal(file);
		const [candidate] = await storage.listRecoveries();
		const occupied = { ...file, fileName: "game_occupied.json" };
		await storage.writeInternal(occupied, bytes("occupied"), {});
		let commandId = "";
		await expect(
			storage.writeInternal(occupied, bytes("new"), {
				createOnly: true,
				resolveTargetConflict: true,
			}),
		).rejects.toSatisfy((error: { commandId: string }) => {
			commandId = error.commandId;
			return !!commandId;
		});
		const request = await storage.requestRecovery(candidate.recoveryKey);
		if (request.status !== "decisionRequired")
			throw new Error("Missing recovery");
		const restored = storage.continueInternalCommand(
			request.commandId,
			"keepOld",
		);
		expect(await storage.readInternal(file)).toMatchObject({ status: "error" });
		await expect(
			storage.continueInternalCommand("unknown", "keepOld"),
		).resolves.toBe("discarded");
		await storage.continueInternalCommand(commandId, "cancel");
		await expect(restored).resolves.toBe("completed");
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("backup"),
		});
	});

	it.each(["overwrite", "cancel", "keepBoth"] as const)(
		"resolves a regular save collision through Application: %s",
		async (decision) => {
			const storage = queueDataFileStorageWrites(
				new IndexedDbDataFileStorage(),
			);
			const game = createGameUseCases(
				createTestObjectPersistence(storage, fixedDomainServices),
				fixedDomainServices,
			);
			game.session.setPreparedGame(createTestGame());
			const original = await game.persistence.saveLoadedGame();
			const target = { ...file, fileName: `${original.id}.json` };
			const before = await storage.readInternal(target);
			game.session.setPreparedGame(createTestGame());
			game.session.advanceLoadedGameTime();
			let commandId = "";
			await expect(game.persistence.saveLoadedGame()).rejects.toSatisfy(
				(error: { commandId: string; reason: string }) => {
					commandId = error.commandId;
					return error.reason === "targetExists" && !!commandId;
				},
			);
			const followingWrite = storage.writeInternal(file, bytes("queued"), {});
			expect(await storage.readInternal(target)).toEqual(before);
			expect(await storage.readInternal(file)).toMatchObject({
				status: "error",
			});
			const saved = await game.persistence.continueGameSave(
				commandId,
				decision,
			);
			await followingWrite;
			expect(await storage.readInternal(file)).toMatchObject({
				status: "success",
			});
			if (decision === "overwrite") {
				if ("status" in saved) throw new Error("Saved game expected");
				expect(saved.storageKey).toBe(original.storageKey);
				expect(await storage.readInternal(target)).not.toEqual(before);
			} else {
				expect(await storage.readInternal(target)).toEqual(before);
			}
			if (decision === "keepBoth") {
				if ("status" in saved) throw new Error("Saved game expected");
				expect(saved.id).not.toBe(original.id);
				expect(
					await storage.readInternal({ ...file, fileName: `${saved.id}.json` }),
				).toMatchObject({ status: "success" });
			}
			if (decision === "cancel") expect(saved).toEqual({ status: "cancelled" });
			expect(game.session.isLoadedGameDirty()).toBe(decision === "cancel");
		},
	);

	it("keeps the save-as command open when a second tab claims the copy name", async () => {
		const storage = queueDataFileStorageWrites(new IndexedDbDataFileStorage());
		const secondTab = new IndexedDbDataFileStorage();
		const game = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		game.session.setPreparedGame(createTestGame());
		const source = await game.persistence.saveLoadedGame();
		await game.persistence.suggestLoadedGameSaveAsName();
		const target = { ...file, fileName: "game_collision.json" };
		await secondTab.writeInternal(target, bytes("other tab target"), {});
		let commandId = "";
		await expect(
			game.persistence.saveLoadedGameAs("Collision"),
		).rejects.toSatisfy((error: { commandId: string; reason: string }) => {
			commandId = error.commandId;
			return error.reason === "targetExists" && !!commandId;
		});
		const occupiedCopy = { ...file, fileName: "game_collision_2.json" };
		await secondTab.writeInternal(occupiedCopy, bytes("other tab copy"), {});
		await expect(
			game.persistence.continueGameSave(commandId, "keepBoth"),
		).rejects.toMatchObject({ commandId, reason: "targetExists" });
		expect(game.session.getLoadedGame()?.storageKey).toBe(source.storageKey);
		const saved = await game.persistence.continueGameSave(
			commandId,
			"keepBoth",
		);
		expect(saved).toMatchObject({ storageKey: "game_collision_3" });
		expect(await storage.readInternal(target)).toEqual({
			status: "success",
			bytes: bytes("other tab target"),
		});
		expect(await storage.readInternal(occupiedCopy)).toEqual({
			status: "success",
			bytes: bytes("other tab copy"),
		});
		expect(await storage.listInternalFileNames("game")).toContain(
			"game_collision_3.json",
		);
	});
});

describe("PWA local storage", () => {
	it("persists across adapter instances without network access", async () => {
		const network = vi.fn(() => {
			throw new Error("offline");
		});
		vi.stubGlobal("fetch", network);
		await new IndexedDbDataFileStorage().writeInternal(
			file,
			bytes("first"),
			{},
		);
		const reopened = new IndexedDbDataFileStorage();
		expect(await reopened.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("first"),
		});
		expect(await reopened.listInternalFileNames("game")).toEqual([
			file.fileName,
		]);
		expect(network).not.toHaveBeenCalled();
	});
	it("keeps previous bytes as backup and recovers a missing primary", async () => {
		const storage = new IndexedDbDataFileStorage();
		await storage.writeInternal(file, bytes("old"), {});
		await storage.writeInternal(file, bytes("new"), { backup: true });
		expect(await storage.readInternal(file, "backup")).toEqual({
			status: "success",
			bytes: bytes("old"),
		});
		expect(await storage.listRecoveries()).toEqual([]);
		await storage.deleteInternal(file);
		const [recovery] = await storage.listRecoveries();
		const result = await storage.requestRecovery(recovery.recoveryKey);
		if (result.status !== "decisionRequired")
			throw new Error("Missing recovery");
		await storage.continueInternalCommand(result.commandId, "keepOld");
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("old"),
		});
	});
	it("rolls back writes and backup changes when the transaction fails", async () => {
		const storage = new IndexedDbDataFileStorage();
		await storage.writeInternal(file, bytes("old"), {});
		// eslint-disable-next-line @typescript-eslint/unbound-method
		const original = IDBObjectStore.prototype.put;
		const put = vi
			.spyOn(IDBObjectStore.prototype, "put")
			.mockImplementation(function (
				this: IDBObjectStore,
				value: unknown,
				key?: IDBValidKey,
			) {
				if ((value as { version?: string }).version === "primary")
					throw new DOMException("full", "QuotaExceededError");
				return original.call(this, value, key);
			});
		await expect(
			storage.writeInternal(file, bytes("new"), { backup: true }),
		).rejects.toMatchObject({ failure: { reason: "diskFull" } });
		put.mockRestore();
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("old"),
		});
		expect(await storage.readInternal(file, "backup")).toMatchObject({
			status: "error",
			error: { reason: "notFound" },
		});
	});
	it("does not overwrite a conflicting destination during rename or create", async () => {
		const storage = new IndexedDbDataFileStorage();
		const target = { category: "game", fileName: "game_other.json" } as const;
		await storage.writeInternal(file, bytes("first"), {});
		await storage.writeInternal(target, bytes("second"), {});
		await expect(storage.renameInternal(file, target)).resolves.toMatchObject({
			reason: "targetExists",
		});
		await expect(
			storage.writeInternal(file, bytes("replacement"), { createOnly: true }),
		).resolves.toMatchObject({ status: "conflict", reason: "targetExists" });
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("first"),
		});
		expect(await storage.readInternal(target)).toEqual({
			status: "success",
			bytes: bytes("second"),
		});
	});
	it("moves an existing document atomically and retains its previous bytes", async () => {
		const storage = new IndexedDbDataFileStorage();
		const target = { category: "game", fileName: "game_renamed.json" } as const;
		await storage.writeInternal(file, bytes("old"), {});
		await storage.writeInternal(target, bytes("new"), {
			previousFile: file,
			backup: true,
			createOnly: true,
		});
		expect(await storage.readInternal(file)).toMatchObject({
			status: "error",
			error: { reason: "notFound" },
		});
		expect(await storage.readInternal(target, "backup")).toEqual({
			status: "success",
			bytes: bytes("old"),
		});
	});
	it("seeds once and never replaces user data on subsequent starts", async () => {
		vi.stubGlobal("document", { baseURI: "https://example.test/game/" });
		const network = vi.fn(() => Promise.resolve(new Response(bytes("seed"))));
		vi.stubGlobal("fetch", network);
		const storage = new IndexedDbDataFileStorage();
		await Promise.all([
			storage.initializeFromBundle(),
			storage.initializeFromBundle(),
		]);
		const library = { category: "library", fileName: "library.json" } as const;
		await storage.writeInternal(library, bytes("custom"), {});
		await new IndexedDbDataFileStorage().initializeFromBundle();
		expect(network).toHaveBeenCalledTimes(2);
		expect(await storage.readInternal(library)).toEqual({
			status: "success",
			bytes: bytes("custom"),
		});
	});

	it("keeps recovered bytes under a new name and consumes the decision", async () => {
		const { storage, commandId } = await pendingRecovery();
		const target = { ...file, fileName: "game_recovered.json" };
		await expect(
			storage.continueInternalCommand(commandId, "keepBoth", {
				file: target,
				bytes: bytes("repaired"),
			}),
		).resolves.toBe("completed");
		expect(await storage.readInternal(target)).toEqual({
			status: "success",
			bytes: bytes("repaired"),
		});
		expect(await storage.readInternal(file)).toMatchObject({
			status: "error",
			error: { reason: "notFound" },
		});
		expect(await storage.listRecoveries()).toEqual([]);
		await expect(
			storage.continueInternalCommand(commandId, "keepOld"),
		).resolves.toBe("discarded");
	});

	it.each(["original", "occupied"])(
		"preserves the backup on a keepBoth %s name conflict and permits retry",
		async (conflict) => {
			const { storage, commandId } = await pendingRecovery();
			const occupied = { ...file, fileName: "game_occupied.json" };
			await storage.writeInternal(occupied, bytes("user data"), {});
			await expect(
				storage.continueInternalCommand(commandId, "keepBoth", {
					file: conflict === "original" ? file : occupied,
					bytes: bytes("repaired"),
				}),
			).rejects.toMatchObject({ conflict: { reason: "targetExists" } });
			expect(await storage.readInternal(file, "backup")).toEqual({
				status: "success",
				bytes: bytes("old"),
			});
			expect(await storage.readInternal(occupied)).toEqual({
				status: "success",
				bytes: bytes("user data"),
			});
			const target = { ...file, fileName: "game_retry.json" };
			await expect(
				storage.continueInternalCommand(commandId, "keepBoth", {
					file: target,
					bytes: bytes("repaired"),
				}),
			).resolves.toBe("completed");
			expect(await storage.readInternal(target)).toEqual({
				status: "success",
				bytes: bytes("repaired"),
			});
		},
	);

	it.each(["cancel", "finishLater"] as const)(
		"retains the recoverable backup after %s",
		async (decision) => {
			const { storage, commandId, candidate } = await pendingRecovery();
			await expect(
				storage.continueInternalCommand(commandId, decision),
			).resolves.toBe("completed");
			await expect(
				storage.continueInternalCommand(commandId, "keepOld"),
			).resolves.toBe("discarded");
			expect(await storage.readInternal(file, "backup")).toEqual({
				status: "success",
				bytes: bytes("old"),
			});
			expect(await storage.readInternal(file)).toMatchObject({
				status: "error",
				error: { reason: "notFound" },
			});
			const renewed = await storage.requestRecovery(candidate.recoveryKey);
			if (renewed.status !== "decisionRequired")
				throw new Error("Missing recovery");
			await storage.continueInternalCommand(renewed.commandId, "keepOld");
			expect(await storage.readInternal(file)).toEqual({
				status: "success",
				bytes: bytes("old"),
			});
		},
	);

	it("does not create a recovered file when the backup disappears during a decision", async () => {
		const { storage, commandId, candidate } = await pendingRecovery();
		await storage.deleteInternal(file, { includeBackup: true });
		const target = { ...file, fileName: "game_recovered.json" };
		await expect(
			storage.continueInternalCommand(commandId, "keepBoth", {
				file: target,
				bytes: bytes("repaired"),
			}),
		).resolves.toBe("discarded");
		expect(await storage.readInternal(target)).toMatchObject({
			status: "error",
			error: { reason: "notFound" },
		});
		await expect(
			storage.requestRecovery(candidate.recoveryKey),
		).resolves.toEqual({ status: "discarded" });
	});

	it.each(["network", "http"])(
		"retries initialization after a %s download failure",
		async (failure) => {
			vi.stubGlobal("document", { baseURI: "https://example.test/game/" });
			const network = vi.fn<typeof fetch>();
			if (failure === "network")
				network.mockRejectedValueOnce(new Error("offline"));
			else network.mockResolvedValueOnce(new Response(null, { status: 404 }));
			network.mockResolvedValue(new Response(bytes("seed")));
			vi.stubGlobal("fetch", network);
			const storage = new IndexedDbDataFileStorage();
			const library = {
				category: "library",
				fileName: "library.json",
			} as const;
			await expect(storage.initializeFromBundle()).rejects.toThrow();
			expect(await storage.readInternal(library)).toMatchObject({
				status: "error",
				error: { reason: "notFound" },
			});
			await storage.initializeFromBundle();
			expect(await storage.readInternal(library)).toEqual({
				status: "success",
				bytes: bytes("seed"),
			});
			await new IndexedDbDataFileStorage().initializeFromBundle();
			expect(network).toHaveBeenCalledTimes(2);
			expect(network).toHaveBeenCalledWith(
				new URL("https://example.test/game/native-seed/library.json"),
			);
		},
	);

	it.each(["error", "blocked"])(
		"reports an IndexedDB open %s and retries with a fresh connection",
		async (event) => {
			const opening = new IDBOpenDBRequest();
			if (event === "error") {
				Object.defineProperty(opening, "error", {
					value: new DOMException("Database unavailable", "UnknownError"),
				});
			}
			const open = vi.spyOn(indexedDB, "open").mockReturnValueOnce(opening);
			const storage = new IndexedDbDataFileStorage();
			const first = storage.readInternal(file);
			opening.dispatchEvent(new IDBVersionChangeEvent(event));
			await expect(first).resolves.toMatchObject({
				status: "error",
				error: { operation: "read", reason: "storageUnavailable" },
			});
			await storage.writeInternal(file, bytes("retry"), {});
			expect(open).toHaveBeenCalledTimes(2);
			expect(await storage.readInternal(file)).toEqual({
				status: "success",
				bytes: bytes("retry"),
			});
		},
	);

	it("closes a connection on versionchange and reopens without losing saved bytes", async () => {
		const open = vi.spyOn(indexedDB, "open");
		const storage = new IndexedDbDataFileStorage();
		await storage.writeInternal(file, bytes("saved"), {});
		const opening = open.mock.results[0]?.value as IDBOpenDBRequest | undefined;
		const db = opening?.result;
		if (!db) throw new Error("Missing database");
		const close = vi.spyOn(db, "close");
		db.dispatchEvent(
			new IDBVersionChangeEvent("versionchange", {
				oldVersion: 1,
				newVersion: 2,
			}),
		);
		expect(close).toHaveBeenCalledOnce();
		expect(await storage.readInternal(file)).toEqual({
			status: "success",
			bytes: bytes("saved"),
		});
		expect(open).toHaveBeenCalledTimes(2);
	});
});
