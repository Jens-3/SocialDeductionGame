import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createGameUseCases } from "../src/application/gameUseCases";
import { InternalStorageCommandQueue } from "../src/persistence/internalStorageCommandQueue";
import { encodeGameExportDocument } from "../src/serialization/gameExport";
import { DevDataFileStorage } from "../src/storage/dataFileStorage.dev";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { fixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

const originalDirectory = process.cwd();
let directory: string;
beforeEach(async () => {
	directory = await mkdtemp(path.join(tmpdir(), "sdg-save-queue-"));
	process.chdir(directory);
});
afterEach(async () => {
	process.chdir(originalDirectory);
	vi.restoreAllMocks();
	if (path.dirname(directory) !== path.resolve(tmpdir()))
		throw new Error("Unexpected fixture directory");
	await rm(directory, { recursive: true, force: true });
});

it("cancels the queued import conflict without changing the existing game", async () => {
	const original = createTestGame();
	const storage = Object.assign(
		new DevDataFileStorage(new InternalStorageCommandQueue()),
		{
			readExternal: vi
				.fn()
				.mockResolvedValueOnce(encodeGameExportDocument(original))
				.mockResolvedValueOnce(
					encodeGameExportDocument({ ...original, name: "Importierte Runde" }),
				),
		},
	);
	const { persistence } = createGameUseCases(
		createTestObjectPersistence(storage, fixedDomainServices),
		fixedDomainServices,
	);
	await expect(persistence.importSavedGame({})).resolves.toMatchObject({
		status: "imported",
	});
	const file = { category: "game", fileName: `${original.id}.json` } as const;
	const before = await storage.readInternal(file);
	const conflict = await persistence.importSavedGame({});
	if (conflict.status !== "decisionRequired")
		throw new Error("Expected an import conflict");
	const continueCommand = vi.spyOn(storage, "continueInternalCommand");
	const followingFile = {
		category: "game",
		fileName: "game_following_write.json",
	} as const;
	const followingWrite = storage.writeInternal(
		followingFile,
		new Uint8Array([1]),
		{},
	);

	await expect(
		persistence.resolveSavedGameImport(conflict.commandId, "cancel"),
	).resolves.toEqual({ status: "cancelled" });
	expect(continueCommand).toHaveBeenCalledExactlyOnceWith(
		conflict.commandId,
		"cancel",
		undefined,
	);
	expect(await continueCommand.mock.results[0]?.value).toBe("completed");
	await followingWrite;
	expect(await storage.readInternal(file)).toEqual(before);
	expect(await storage.readInternal(followingFile)).toMatchObject({
		status: "success",
	});
	await expect(
		persistence.resolveSavedGameImport(conflict.commandId, "overwrite"),
	).rejects.toMatchObject({ reason: "decisionExpired" });
});

it.each(["overwrite", "cancel", "keepBoth", "finishLater"] as const)(
	"routes a regular-save collision through the real queue: %s",
	async (decision) => {
		const storage = new DevDataFileStorage(new InternalStorageCommandQueue());
		const services = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		const game = createTestGame();
		services.session.setPreparedGame(game);
		const original = await services.persistence.saveLoadedGame();
		services.session.setPreparedGame(game);
		let commandId = "";
		await expect(services.persistence.saveLoadedGame()).rejects.toSatisfy(
			(error: { commandId: string; reason: string }) => {
				commandId = error.commandId;
				return error.reason === "targetExists" && !!commandId;
			},
		);
		const queuedRead = storage.listInternalFileNames("game");
		const result = await services.persistence.continueGameSave(
			commandId,
			decision,
		);
		const files = await queuedRead;
		expect(files).toContain(`${original.id}.json`);
		if (decision === "cancel") expect(result).toEqual({ status: "cancelled" });
		if (decision === "keepBoth") {
			if ("status" in result) throw new Error("Saved game expected");
			expect(files).toContain(`${result.id}.json`);
			expect(result.id).not.toBe(original.id);
		}
		expect(services.session.isLoadedGameDirty()).toBe(
			decision === "cancel" || decision === "finishLater",
		);
	},
);

it.each(["overwrite", "keepBoth", "cancel"] as const)(
	"routes a known save-as collision through the real queue: %s",
	async (decision) => {
		const storage = new DevDataFileStorage(new InternalStorageCommandQueue());
		const services = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		services.session.setPreparedGame(createTestGame());
		const target = await services.persistence.saveLoadedGameAs("Occupied name");
		await services.persistence.saveLoadedGameAs("Occupied name 2");
		const source = await services.persistence.saveLoadedGameAs("Source game");
		services.session.advanceLoadedGameTime();
		await services.persistence.listObjects("game");

		let commandId = "";
		await expect(
			services.persistence.saveLoadedGameAs(target.name),
		).rejects.toSatisfy((error: { commandId: string; reason: string }) => {
			commandId = error.commandId;
			return error.reason === "targetExists" && !!commandId;
		});
		const result = await services.persistence.continueGameSave(
			commandId,
			decision,
		);
		const loadNight = async (id: string) =>
			(await services.persistence.loadGame(id)).document.time.currentNight;
		expect(await loadNight(source.id)).toBe(0);
		expect(await loadNight(target.id)).toBe(decision === "overwrite" ? 1 : 0);
		if (decision === "cancel") {
			expect(result).toEqual({ status: "cancelled" });
			return;
		}
		if ("status" in result) throw new Error("Saved game expected");
		if (decision === "keepBoth") {
			expect(result.id).toBe("game_occupied_name_3");
			expect(await loadNight(result.id)).toBe(1);
		} else expect(result.id).toBe(target.id);
	},
);

it("keeps both templates after a known collision without rebinding the loaded game", async () => {
	const storage = new DevDataFileStorage(new InternalStorageCommandQueue());
	const services = createGameUseCases(
		createTestObjectPersistence(storage, fixedDomainServices),
		fixedDomainServices,
	);
	services.session.setPreparedGame(createTestGame());
	await services.persistence.saveLoadedGameAs("Source game");
	const { template } =
		await services.persistence.saveLoadedGameAsTemplate("Occupied template");
	await services.persistence.saveLoadedGameAsTemplate("Occupied template 2");
	const game = services.session.advanceLoadedGameTime();
	const file = {
		category: "template",
		fileName: `${template.id}.json`,
	} as const;
	const original = await storage.readInternal(file);
	expect(original.status).toBe("success");
	await services.persistence.listObjects("template");

	let commandId = "";
	await expect(
		services.persistence.saveLoadedGameAsTemplate(template.name),
	).rejects.toSatisfy((error: { commandId: string; reason: string }) => {
		commandId = error.commandId;
		return error.reason === "targetExists" && !!commandId;
	});
	await expect(
		services.persistence.continueGameSave(commandId, "keepBoth"),
	).resolves.toEqual(game);

	const copy = await services.persistence.loadTemplateDocument(
		"template_occupied_template_3",
	);
	expect(copy).toMatchObject({
		id: "template_occupied_template_3",
		isTemplate: true,
		time: { currentNight: 0, phase: "setup" },
	});
	expect(await storage.readInternal(file)).toEqual(original);
	expect(services.session.getLoadedGame()).toEqual(game);
	expect(services.session.isLoadedGameDirty()).toBe(true);
});

it("rejects an unknown save ID in Persistence and forwards the registered ID", async () => {
	const storage = new DevDataFileStorage(new InternalStorageCommandQueue());
	const services = createGameUseCases(
		createTestObjectPersistence(storage, fixedDomainServices),
		fixedDomainServices,
	);
	const game = createTestGame();
	services.session.setPreparedGame(game);
	const original = await services.persistence.saveLoadedGame();
	services.session.setPreparedGame(game);
	let commandId = "";
	await expect(services.persistence.saveLoadedGame()).rejects.toSatisfy(
		(error: { commandId: string }) => {
			commandId = error.commandId;
			return !!commandId;
		},
	);
	const forward = vi.spyOn(storage, "continueInternalCommand");
	await expect(
		services.persistence.continueGameSave("unknown", "cancel"),
	).rejects.toMatchObject({ reason: "decisionExpired" });
	await expect(
		services.persistence.finishInternalStorageCommand("unknown"),
	).rejects.toMatchObject({ reason: "decisionExpired" });
	expect(forward).not.toHaveBeenCalled();
	await services.persistence.continueGameSave(commandId, "cancel");
	expect(forward).toHaveBeenCalledExactlyOnceWith(
		commandId,
		"cancel",
		undefined,
	);
	expect(await storage.listInternalFileNames("game")).toEqual([
		`${original.id}.json`,
	]);
});

it.each([false, true])(
	"keeps the save-as binding after a queued regular save completes (newer edits: %s)",
	async (editWhileSaving) => {
		const storage = new DevDataFileStorage(new InternalStorageCommandQueue());
		const services = createGameUseCases(
			createTestObjectPersistence(storage, fixedDomainServices),
			fixedDomainServices,
		);
		services.session.setPreparedGame(createTestGame());
		const original = await services.persistence.saveLoadedGame();
		const write = storage.writeInternal.bind(storage);
		let signalEnqueued: (() => void) | undefined;
		const copyEnqueued = new Promise<void>((resolve) => {
			signalEnqueued = resolve;
		});
		vi.spyOn(storage, "writeInternal").mockImplementation(
			(file, bytes, options) => {
				const completion = write(file, bytes, options);
				if (file.fileName === "game_queue_copy.json") signalEnqueued?.();
				return completion;
			},
		);
		const copy = services.persistence.saveLoadedGameAs("Queue copy");
		await copyEnqueued;
		if (editWhileSaving) services.session.advanceLoadedGameTime();
		const regular = services.persistence.saveLoadedGame();
		const [copied, completed] = await Promise.all([copy, regular]);

		expect(completed.id).toBe("game_queue_copy");
		expect(completed.storageKey).toBe(copied.storageKey);
		expect(completed.storageKey).not.toBe(original.storageKey);
		expect(services.session.getLoadedGame()).toEqual(completed);
		expect(services.session.isLoadedGameDirty()).toBe(editWhileSaving);
		expect(await storage.listInternalFileNames("game")).toEqual(
			[`${original.storageKey}.json`, "game_queue_copy.json"].sort(),
		);
		// A later explicit save must use B and may mark those newer edits saved.
		const final = await services.persistence.saveLoadedGame();
		expect(final.storageKey).toBe(copied.storageKey);
		expect(services.session.isLoadedGameDirty()).toBe(false);
		const loaded = await services.persistence.loadGame(
			final.storageKey ?? final.id,
		);
		expect(loaded.document.time.currentNight).toBe(editWhileSaving ? 1 : 0);
		const stored = await storage.readInternal({
			category: "game",
			fileName: "game_queue_copy.json",
		});
		expect(stored.status).toBe("success");
		if (stored.status === "success")
			expect(new TextDecoder().decode(stored.bytes)).not.toContain(
				"storageBindingRevision",
			);
	},
);
