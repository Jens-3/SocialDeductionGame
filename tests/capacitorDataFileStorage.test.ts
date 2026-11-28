import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createGameUseCases } from "../src/application/gameUseCases";
import { createLibraryUseCases } from "../src/application/libraryUseCases";
import { createTemplateFromGame } from "../src/domain/templateFactory";
import { queueDataFileStorageWrites } from "../src/persistence/queuedDataFileStorage";
import { createGameExportJsonText } from "../src/serialization/gameExport";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { fixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

const files = new Map<string, { data: string; mtime: number }>();
const filesystem = vi.hoisted(() => ({
	readFile: vi.fn(({ path }: { path: string }) => {
		const file = files.get(path);
		if (!file) return Promise.reject(new Error("File does not exist"));
		return Promise.resolve({ data: file.data });
	}),
	writeFile: vi.fn(({ path, data }: { path: string; data: string | Blob }) => {
		if (typeof data !== "string")
			return Promise.reject(new Error("Unexpected Blob"));
		files.set(path, { data, mtime: Date.now() });
		return Promise.resolve({ uri: `file://${path}` });
	}),
	deleteFile: vi.fn(({ path }: { path: string }) => {
		return files.delete(path)
			? Promise.resolve()
			: Promise.reject(new Error("File does not exist"));
	}),
	stat: vi.fn(({ path }: { path: string }) => {
		const file = files.get(path);
		if (!file) return Promise.reject(new Error("File does not exist"));
		return Promise.resolve({
			name: path.split("/").at(-1) ?? path,
			type: "file" as const,
			size: file.data.length,
			mtime: file.mtime,
			uri: `file://${path}`,
		});
	}),
	readdir: vi.fn(({ path }: { path: string }) =>
		Promise.resolve({
			files: [...files.entries()]
				.filter(([filePath]) => {
					const remainder = filePath.slice(`${path}/`.length);
					return filePath.startsWith(`${path}/`) && !remainder.includes("/");
				})
				.map(([filePath, file]) => ({
					name: filePath.split("/").at(-1) ?? filePath,
					type: "file" as const,
					size: file.data.length,
					mtime: file.mtime,
					uri: `file://${filePath}`,
				})),
		}),
	),
	rename: vi.fn(({ from, to }: { from: string; to: string }) => {
		const file = files.get(from);
		if (!file) return Promise.reject(new Error("File does not exist"));
		files.delete(from);
		files.set(to, file);
		return Promise.resolve();
	}),
	copy: vi.fn(({ from, to }: { from: string; to: string }) => {
		const file = files.get(from);
		if (!file) return Promise.reject(new Error("File does not exist"));
		files.set(to, { ...file });
		return Promise.resolve({ uri: `file://${to}` });
	}),
	getUri: vi.fn(({ path }: { path: string }) =>
		Promise.resolve({ uri: `content://app/${path}` }),
	),
}));

vi.mock("@capacitor/filesystem", () => ({
	Directory: { Data: "DATA", Cache: "CACHE" },
	Filesystem: filesystem,
}));

afterEach(() => vi.unstubAllGlobals());

import { repairInternalDataFileNames } from "../src/persistence/internalDataFileNameRepair";
import { RecoverableStorageWriteError } from "../src/persistence/ports/dataFileStorage";
import {
	CapacitorDataFileStorage,
	type NativeDataFilePlugin,
} from "../src/storage/capacitorDataFileStorage";

function createStorage(
	...args: ConstructorParameters<typeof CapacitorDataFileStorage>
) {
	return queueDataFileStorageWrites(new CapacitorDataFileStorage(...args));
}

describe("CapacitorDataFileStorage", () => {
	beforeEach(() => {
		files.clear();
		vi.clearAllMocks();
		vi.stubGlobal("document", { baseURI: "https://app.test/" });
	});

	it.each([
		{ kind: "game", stage: "initial", decision: "cancel" },
		{ kind: "template", stage: "initial", decision: "retry" },
		{ kind: "game", stage: "overwrite", decision: "cancel" },
		{ kind: "template", stage: "overwrite", decision: "retry" },
		{ kind: "game", stage: "keepBoth", decision: "retry" },
		{ kind: "template", stage: "keepBoth", decision: "cancel" },
	] as const)(
		"resumes a disk-full $kind import ($stage, $decision)",
		async ({ kind, stage, decision }) => {
			const storage = createStorage();
			const persistence = createTestObjectPersistence(
				storage,
				fixedDomainServices,
			);
			const game = createGameUseCases(
				persistence,
				fixedDomainServices,
			).persistence;
			const scenario = createLibraryUseCases(
				persistence,
				fixedDomainServices,
			).import;
			const importFile = (file: File) =>
				kind === "game"
					? game.importSavedGame(file)
					: scenario.importScenario(file);
			const resolve = (
				commandId: string,
				action: "overwrite" | "keepBoth" | "retry" | "cancel",
			) =>
				kind === "game"
					? game.resolveSavedGameImport(commandId, action)
					: scenario.resolveScenarioImport(commandId, action);
			const gameDocument = createTestGame();
			const original =
				kind === "game"
					? gameDocument
					: createTemplateFromGame({
							services: fixedDomainServices,
							game: gameDocument,
							name: "Template",
						}).template;
			const imported = new File(
				[createGameExportJsonText({ ...original, name: "Imported" })],
				"import.json",
			);
			const target = { category: kind, fileName: `${original.id}.json` };
			const failWrite = () =>
				filesystem.writeFile.mockImplementationOnce(({ path }) => {
					files.set(path, { data: btoa("{"), mtime: Date.now() });
					return Promise.reject(new Error("ENOSPC: no space left on device"));
				});
			if (stage !== "initial") {
				await expect(
					importFile(
						new File([createGameExportJsonText(original)], "old.json"),
					),
				).resolves.toMatchObject({ status: "imported" });
			} else failWrite();
			const before = await storage.readInternal(target);
			const started = await importFile(imported);
			if (started.status !== "decisionRequired")
				throw new Error("Expected a pending import");
			if (stage !== "initial") failWrite();
			const recovery =
				stage === "initial" ? started : await resolve(started.commandId, stage);
			expect(recovery).toMatchObject({
				decisionKind: "importWriteRecovery",
				reason: "diskFull",
				availableActions: ["retry", "cancel"],
			});
			if (recovery?.status !== "decisionRequired")
				throw new Error("Expected a pending write");
			if (stage === "overwrite")
				expect(recovery.commandId).toBe(started.commandId);
			const following = {
				category: "game",
				fileName: "game_waiting_after_import.json",
			} as const;
			const write = storage.writeInternal(following, new Uint8Array([1]), {});
			expect(await storage.readInternal(following)).toMatchObject({
				status: "error",
			});

			const result = await resolve(recovery.commandId, decision);
			await write;
			expect(await storage.readInternal(following)).toMatchObject({
				status: "success",
			});
			if (decision === "cancel") {
				expect(result).toEqual({ status: "cancelled" });
				expect(await storage.readInternal(target)).toEqual(before);
				expect(
					(await storage.listInternalFiles(kind))
						.filter((file) => file.fileName !== following.fileName)
						.map((file) => file.fileName),
				).toEqual(stage === "initial" ? [] : [target.fileName]);
			} else {
				expect(result).toMatchObject({ status: "imported", kind });
				if (result?.status !== "imported")
					throw new Error("Expected import success");
				const stored = await storage.readInternal({
					category: kind,
					fileName: `${result.id}.json`,
				});
				if (stored.status !== "success")
					throw new Error("Expected saved import bytes");
				expect(
					JSON.parse(new TextDecoder().decode(stored.bytes)),
				).toMatchObject({ id: result.id, name: result.name });
				if (stage === "keepBoth")
					expect(await storage.readInternal(target)).toEqual(before);
			}
		},
	);

	it("wartet beim Lesen auf das Ende eines laufenden nativen Dateiaustauschs", async () => {
		const storage = createStorage();
		const file = { category: "game", fileName: "game_replace.json" } as const;
		const encoder = new TextEncoder();
		await storage.writeInternal(file, encoder.encode("old"), {});
		let writing!: () => void;
		let release!: () => void;
		const writeStarted = new Promise<void>((resolve) => {
			writing = resolve;
		});
		const writeAllowed = new Promise<void>((resolve) => {
			release = resolve;
		});
		filesystem.writeFile.mockImplementationOnce(async ({ path, data }) => {
			writing();
			await writeAllowed;
			if (typeof data !== "string") throw new Error("Unexpected Blob");
			files.set(path, { data, mtime: 1 });
			return { uri: `file://${path}` };
		});
		const write = storage.writeInternal(file, encoder.encode("new"), {});
		await writeStarted;
		const readCalls = filesystem.readFile.mock.calls.length;
		const read = storage.readInternal(file);
		await Promise.resolve();
		expect(filesystem.readFile).toHaveBeenCalledTimes(readCalls);
		release();
		await write;
		await expect(read).resolves.toEqual({
			status: "success",
			bytes: encoder.encode("new"),
		});
	});

	it.each(["beforeWrite", "write", "verify"])(
		"bewahrt bei einem Fehler während %s die alte Datei und erlaubt Retry",
		async (stage) => {
			const storage = createStorage();
			const file = {
				category: "game",
				fileName: "game_interrupted.json",
			} as const;
			const primary = "social-deduction-game/game/game_interrupted.json";
			const temporary = "social-deduction-game/game/game_interrupted.temp.json";
			await storage.writeInternal(file, new TextEncoder().encode("old"), {});
			if (stage === "beforeWrite")
				filesystem.writeFile.mockRejectedValueOnce(
					new Error("Write interrupted"),
				);
			else if (stage === "write")
				filesystem.writeFile.mockImplementationOnce(({ path }) => {
					files.set(path, { data: btoa("partial"), mtime: 1 });
					return Promise.reject(new Error("Write interrupted"));
				});
			else filesystem.readFile.mockResolvedValueOnce({ data: btoa("corrupt") });
			const error: unknown = await storage
				.writeInternal(file, new TextEncoder().encode("new"), { backup: true })
				.catch((caught: unknown) => caught);
			if (!(error instanceof RecoverableStorageWriteError) || !error.commandId)
				throw new Error("Recovery-Befehl erwartet.");
			expect(error.reason).toBe("writeFailure");
			expect(files.get(temporary)?.data).toBe(btoa("old"));
			await expect(storage.readInternal(file)).resolves.toEqual({
				status: "success",
				bytes: new TextEncoder().encode("old"),
			});
			await expect(storage.readAllInternal("game")).resolves.toEqual([
				{ ...file, bytes: new TextEncoder().encode("old") },
			]);
			await expect(
				storage.continueInternalCommand(error.commandId, "retry"),
			).resolves.toBe("completed");
			expect(files.get(primary)?.data).toBe(btoa("new"));
			expect(
				files.get("social-deduction-game/game/game_interrupted.backup.json")
					?.data,
			).toBe(btoa("old"));
			expect(files.has(temporary)).toBe(false);
			filesystem.writeFile.mockRejectedValueOnce(
				new Error("Write interrupted"),
			);
			const nextError: unknown = await storage
				.writeInternal(file, new TextEncoder().encode("later"), {
					backup: true,
				})
				.catch((caught: unknown) => caught);
			if (
				!(nextError instanceof RecoverableStorageWriteError) ||
				!nextError.commandId
			)
				throw new Error("Recovery-Befehl erwartet.");
			await expect(
				storage.continueInternalCommand(nextError.commandId, "cancel"),
			).resolves.toBe("completed");
			expect(files.get(primary)?.data).toBe(btoa("new"));
		},
	);

	it("liest den bisherigen Stand während ein Namenskonflikt die Schreibqueue anhält", async () => {
		const storage = createStorage();
		const file = { category: "game", fileName: "game_conflict.json" } as const;
		const nextFile = { ...file, fileName: "game_next.json" };
		const encoder = new TextEncoder();
		await storage.writeInternal(file, encoder.encode("old"), {});
		const error: unknown = await storage
			.writeInternal(file, encoder.encode("new"), { createOnly: true })
			.catch((caught: unknown) => caught);
		if (!(error instanceof RecoverableStorageWriteError) || !error.commandId)
			throw new Error("Recovery-Befehl erwartet.");
		expect(error.reason).toBe("targetExists");
		const nextWrite = storage.writeInternal(
			nextFile,
			encoder.encode("next"),
			{},
		);
		await expect(storage.readInternal(file)).resolves.toEqual({
			status: "success",
			bytes: encoder.encode("old"),
		});
		await expect(storage.listInternalFileNames("game")).resolves.toEqual([
			file.fileName,
		]);
		await expect(
			storage.continueInternalCommand(error.commandId, "overwrite"),
		).resolves.toBe("completed");
		await nextWrite;
		await expect(storage.readInternal(file)).resolves.toEqual({
			status: "success",
			bytes: encoder.encode("new"),
		});
		await expect(storage.listInternalFileNames("game")).resolves.toEqual([
			file.fileName,
			nextFile.fileName,
		]);
	});

	it("stellt bei Abbruch eines teilweise geschriebenen Updates die alte Datei wieder her", async () => {
		const storage = createStorage();
		const file = { category: "game", fileName: "game_cancel.json" } as const;
		const primary = "social-deduction-game/game/game_cancel.json";
		await storage.writeInternal(file, new TextEncoder().encode("old"), {});
		filesystem.writeFile.mockImplementationOnce(({ path }) => {
			files.set(path, { data: btoa("partial"), mtime: 1 });
			return Promise.reject(new Error("Write interrupted"));
		});
		const error: unknown = await storage
			.writeInternal(file, new TextEncoder().encode("new"), {})
			.catch((caught: unknown) => caught);
		if (!(error instanceof RecoverableStorageWriteError) || !error.commandId)
			throw new Error("Recovery-Befehl erwartet.");
		await expect(
			storage.continueInternalCommand(error.commandId, "cancel"),
		).resolves.toBe("completed");
		expect(files.get(primary)?.data).toBe(btoa("old"));
		expect(files.has("social-deduction-game/game/game_cancel.temp.json")).toBe(
			false,
		);
		await expect(storage.readInternal(file)).resolves.toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("old"),
		});
	});

	it("erhält die Quelle bei einem fehlgeschlagenen Umbenennen und erlaubt einen neuen Versuch", async () => {
		const storage = createStorage();
		const source = { category: "game", fileName: "game_before.json" } as const;
		const target = { category: "game", fileName: "game_after.json" } as const;
		await storage.writeInternal(source, new TextEncoder().encode("saved"), {});
		filesystem.rename.mockRejectedValueOnce(new Error("Rename interrupted"));
		await expect(storage.renameInternal(source, target)).rejects.toThrow(
			"Rename interrupted",
		);
		expect(files.get("social-deduction-game/game/game_before.json")?.data).toBe(
			btoa("saved"),
		);
		expect(files.has("social-deduction-game/game/game_after.json")).toBe(false);
		await storage.renameInternal(source, target);
		await expect(storage.readInternal(target)).resolves.toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("saved"),
		});
	});

	it("bewahrt die Sicherung bei einem Recovery-Fehler und kann sie mit neuer Entscheidung wiederherstellen", async () => {
		const primary = "social-deduction-game/game/game_recovery_failure.json";
		const temporary =
			"social-deduction-game/game/game_recovery_failure.temp.json";
		files.set(primary, { data: btoa("new"), mtime: 1 });
		files.set(temporary, { data: btoa("old"), mtime: 1 });
		const storage = createStorage();
		const key = "game:game_recovery_failure.json";
		const first = await storage.requestRecovery(key);
		if (first.status !== "decisionRequired")
			throw new Error("Recovery-Entscheidung erwartet.");
		filesystem.rename.mockRejectedValueOnce(new Error("Restore interrupted"));
		await expect(
			storage.continueInternalCommand(first.commandId, "keepOld"),
		).rejects.toThrow("Restore interrupted");
		expect(files.get(temporary)?.data).toBe(btoa("old"));
		const retry = await storage.requestRecovery(key);
		if (retry.status !== "decisionRequired")
			throw new Error("Erneute Recovery-Entscheidung erwartet.");
		let renaming!: () => void;
		let release!: () => void;
		const renameStarted = new Promise<void>((resolve) => {
			renaming = resolve;
		});
		const renameAllowed = new Promise<void>((resolve) => {
			release = resolve;
		});
		filesystem.rename.mockImplementationOnce(async ({ from, to }) => {
			renaming();
			await renameAllowed;
			const stored = files.get(from);
			if (!stored) throw new Error("Missing recovery file");
			files.set(to, stored);
			files.delete(from);
		});
		const restore = storage.continueInternalCommand(retry.commandId, "keepOld");
		await renameStarted;
		const readCalls = filesystem.readFile.mock.calls.length;
		const read = storage.readInternal({
			category: "game",
			fileName: "game_recovery_failure.json",
		});
		await Promise.resolve();
		expect(filesystem.readFile).toHaveBeenCalledTimes(readCalls);
		release();
		await expect(restore).resolves.toBe("completed");
		await expect(read).resolves.toEqual({
			status: "success",
			bytes: new TextEncoder().encode("old"),
		});
		expect(files.get(primary)?.data).toBe(btoa("old"));
		expect(files.has(temporary)).toBe(false);
	});

	it("kopiert Library, Templates und Games beim ersten Start genau einmal", async () => {
		const payloads = new Map([
			["library.json", '{"library":true}'],
			["template/template_one.json", '{"template":true}'],
			["game/game_one.json", '{"game":true}'],
		]);
		vi.stubGlobal(
			"fetch",
			vi.fn((input: string | URL | Request) => {
				const url =
					typeof input === "string"
						? input
						: input instanceof URL
							? input.toString()
							: input.url;
				if (url.endsWith("/native-seed/manifest.json"))
					return Promise.resolve(
						new Response(JSON.stringify({ files: [...payloads.keys()] })),
					);
				const path = [...payloads.keys()].find((entry) =>
					url.endsWith(`/native-seed/${entry}`),
				);
				return Promise.resolve(
					path
						? new Response(payloads.get(path))
						: new Response(undefined, { status: 404 }),
				);
			}),
		);
		const storage = createStorage();
		await storage.initializeFromBundle();
		expect(await storage.listInternalFileNames("template")).toEqual([
			"template_one.json",
		]);
		expect(await storage.listInternalFileNames("game")).toEqual([
			"game_one.json",
		]);
		files.set("social-deduction-game/library.json", {
			data: btoa("changed"),
			mtime: Date.now(),
		});
		await storage.initializeFromBundle();
		expect(filesystem.writeFile).toHaveBeenCalledTimes(4);
		expect(
			await storage.readInternal({
				category: "library",
				fileName: "library.json",
			}),
		).toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("changed"),
		});
	});

	it("schreibt, liest, sichert und benennt native Spieldateien um", async () => {
		const storage = createStorage();
		const file = { category: "game" as const, fileName: "game_one.json" };
		await storage.writeInternal(file, new TextEncoder().encode("old"), {
			createOnly: true,
		});
		await storage.writeInternal(file, new TextEncoder().encode("new"), {
			backup: true,
		});
		expect(await storage.readInternal(file, "backup")).toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("old"),
		});
		await storage.renameInternal(file, {
			category: "game",
			fileName: "game_renamed.json",
		});
		expect(await storage.listInternalFileNames("game")).toEqual([
			"game_one.backup.json",
			"game_renamed.json",
		]);
	});

	it("bezieht Backup- und Tempdateien in die Dateinamenreparatur ein", async () => {
		for (const fileName of ["Test.json", "Test.backup.json", "Test.temp.json"])
			files.set(`social-deduction-game/game/${fileName}`, {
				data: btoa(fileName),
				mtime: Date.now(),
			});
		const storage = createStorage();

		await expect(repairInternalDataFileNames(storage)).resolves.toEqual({
			renamedFiles: 3,
			repairedIds: 1,
		});
		expect(await storage.listInternalFileNames("game")).toEqual([
			"game_test.backup.json",
			"game_test.json",
			"game_test.temp.json",
		]);
	});

	it("verschiebt die bisherige native Datei beim Speichern zum neuen Backupnamen", async () => {
		const storage = createStorage();
		const oldFile = {
			category: "game" as const,
			fileName: "game_alt.restored.json",
		};
		const newFile = {
			category: "game" as const,
			fileName: "game_neu.json",
		};
		await storage.writeInternal(oldFile, new TextEncoder().encode("alt"), {
			createOnly: true,
		});

		await storage.writeInternal(newFile, new TextEncoder().encode("neu"), {
			createOnly: true,
			backup: true,
			previousFile: oldFile,
		});

		expect(await storage.readInternal(newFile)).toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("neu"),
		});
		expect(await storage.readInternal(newFile, "backup")).toMatchObject({
			status: "success",
			bytes: new TextEncoder().encode("alt"),
		});
		expect(await storage.readInternal(oldFile)).toMatchObject({
			status: "error",
			error: { reason: "notFound", file: oldFile },
		});
	});

	it("klassifiziert einen vollen nativen Datenträger", async () => {
		filesystem.writeFile.mockImplementationOnce(({ path }) => {
			files.set(path, { data: btoa("partial"), mtime: 1 });
			return Promise.reject(
				Object.assign(new Error("No space left on device"), { code: "ENOSPC" }),
			);
		});
		const file = {
			category: "game" as const,
			fileName: "game_disk_full.json",
		};

		const storage = createStorage();
		const error = await storage
			.writeInternal(file, Uint8Array.from([1]), {})
			.catch((caught: unknown) => caught);

		expect(error).toMatchObject({
			name: "RecoverableStorageWriteError",
			reason: "diskFull",
			file,
		});
		expect(error).toHaveProperty("commandId", expect.any(String));
		await expect(storage.readInternal(file)).resolves.toMatchObject({
			status: "error",
			error: { reason: "unreadable" },
		});
		await expect(storage.listInternalFiles("game")).resolves.toEqual([]);
		await expect(
			storage.continueInternalCommand(
				(error as { commandId: string }).commandId,
				"cancel",
			),
		).resolves.toBe("completed");
	});

	it("importiert und exportiert externe Dateien über den nativen Adapter", async () => {
		const writeExternal = vi.fn<NativeDataFilePlugin["writeExternal"]>(() =>
			Promise.resolve({ status: "success" }),
		);
		const storage = createStorage({ writeExternal });
		const bytes = new TextEncoder().encode('{"native":true}');

		await expect(
			storage.readExternal(new File([bytes], "import.json")),
		).resolves.toEqual(bytes);
		await storage.writeExternal(bytes, {
			suggestedFileName: "export.json",
			description: "JSON-Datei",
		});

		expect(writeExternal).toHaveBeenCalledWith({
			bytesBase64: btoa('{"native":true}'),
			suggestedFileName: "export.json",
			description: "JSON-Datei",
		});
	});

	it("teilt Exporte als temporäre Cache-Datei", async () => {
		const share = vi.fn(() => Promise.resolve({ activityType: "test" }));
		const storage = createStorage(
			{ writeExternal: () => Promise.resolve({ status: "success" }) },
			{ share },
		);
		const bytes = new TextEncoder().encode('{"shared":true}');

		await storage.writeExternal(bytes, {
			suggestedFileName: "game_shared.json",
			description: "Spielstand",
			delivery: "share",
		});

		expect(filesystem.writeFile).toHaveBeenCalledWith({
			path: "shared-exports/game_shared.json",
			data: btoa('{"shared":true}'),
			directory: "CACHE",
			recursive: true,
		});
		expect(share).toHaveBeenCalledWith({
			files: ["content://app/shared-exports/game_shared.json"],
			title: "Spielstand",
			dialogTitle: "Spielstand",
		});
		expect(files.has("shared-exports/game_shared.json")).toBe(false);
	});

	it("meldet den Abbruch beider Android-Dialoge bis zur Application und entfernt die Cache-Datei", async () => {
		const storage = createStorage(
			{ writeExternal: () => Promise.resolve({ status: "cancelled" }) },
			{ share: vi.fn().mockRejectedValue(new Error("Share canceled")) },
		);
		const persistence = createTestObjectPersistence(
			storage,
			fixedDomainServices,
		);
		const game = createGameUseCases(persistence, fixedDomainServices);
		game.session.setPreparedGame(createTestGame());
		const saved = await game.persistence.saveLoadedGame();
		if (!saved.storageKey)
			throw new Error("Gespeicherter Spielstand erwartet.");

		await expect(
			game.persistence.exportSavedGame(saved.storageKey),
		).resolves.toEqual({
			status: "cancelled",
		});
		await expect(
			game.persistence.shareSavedGame(saved.storageKey),
		).resolves.toEqual({
			status: "cancelled",
		});
		expect(files.has(`shared-exports/${saved.id}.json`)).toBe(false);
	});

	it("erkennt und löst persistente native Schreib-Recoveries", async () => {
		files.set("social-deduction-game/game/game_recovery.temp.json", {
			data: btoa("alt"),
			mtime: Date.now(),
		});
		files.set("social-deduction-game/game/game_recovery.json", {
			data: btoa("neu"),
			mtime: Date.now(),
		});
		const storage = createStorage();

		const [candidate] = await storage.listRecoveries("game");
		expect(candidate).toMatchObject({
			recoveryKey: "game:game_recovery.json",
			recoverySource: "temporary",
			oldBytes: new TextEncoder().encode("alt"),
			newBytes: new TextEncoder().encode("neu"),
		});
		const request = await storage.requestRecovery(candidate?.recoveryKey ?? "");
		expect(request.status).toBe("decisionRequired");
		if (request.status !== "decisionRequired") return;

		await expect(
			storage.continueInternalCommand(request.commandId, "keepBoth"),
		).resolves.toBe("completed");
		expect(
			files.get("social-deduction-game/game/game_recovery.json")?.data,
		).toBe(btoa("neu"));
		expect(
			files.get("social-deduction-game/game/game_recovery.restored.json")?.data,
		).toBe(btoa("alt"));
	});

	it.each([
		["keepOld", "alt", false],
		["keepNew", "neu", false],
	] as const)(
		"löst native Schreib-Recoveries mit %s auf",
		async (resolution, expectedContent, recoveryRemains) => {
			files.set("social-deduction-game/game/game_recovery.temp.json", {
				data: btoa("alt"),
				mtime: Date.now(),
			});
			files.set("social-deduction-game/game/game_recovery.json", {
				data: btoa("neu"),
				mtime: Date.now(),
			});
			const storage = createStorage();
			const request = await storage.requestRecovery("game:game_recovery.json");
			if (request.status !== "decisionRequired")
				throw new Error("Recovery-Entscheidung erwartet.");

			await expect(
				storage.continueInternalCommand(request.commandId, resolution),
			).resolves.toBe("completed");
			expect(
				atob(
					files.get("social-deduction-game/game/game_recovery.json")?.data ??
						"",
				),
			).toBe(expectedContent);
			expect(
				files.has("social-deduction-game/game/game_recovery.temp.json"),
			).toBe(recoveryRemains);
		},
	);
});
