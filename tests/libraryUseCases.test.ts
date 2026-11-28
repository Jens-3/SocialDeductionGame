import { describe, expect, it, vi } from "vitest";
import { createLibraryUseCases } from "../src/application/libraryUseCases";
import { InternalStorageCommandQueue } from "../src/persistence/internalStorageCommandQueue";
import {
	type DataFileStorage,
	RecoverableStorageWriteError,
} from "../src/persistence/ports/dataFileStorage";
import { storageFailure } from "../src/persistence/ports/storageFailure";
import { encodeRuleSetExportDocument } from "../src/serialization/ruleSetExport";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { fixedClock } from "./fixedClock";
import { createTestGame, createTestRuleSet } from "./fixtures";
import { missingRead } from "./storageReadResult";

describe("Library-Anwendungsfälle", () => {
	it("prüft die Importversion nach dem davor eingereihten Bibliotheks-Save", async () => {
		const original = createTestRuleSet();
		const imported = { ...original, version: 2 };
		const newer = { ...original, version: 3 };
		let stored = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: { [original.id]: original },
			}),
		);
		let finishWrite!: () => void;
		const writeGate = new Promise<void>((resolve) => {
			finishWrite = resolve;
		});
		const storage: DataFileStorage = {
			readInternal: () => Promise.resolve({ status: "success", bytes: stored }),
			readExternal: () =>
				Promise.resolve(encodeRuleSetExportDocument(imported)),
			writeInternal: async (_file, bytes) => {
				await writeGate;
				stored = Uint8Array.from(bytes);
			},
		};
		const services = createLibraryUseCases(
			createTestObjectPersistence(storage, fixedClock),
			fixedClock,
		);
		const conflict = await services.import.importScenario({});
		expect(conflict.status).toBe("decisionRequired");
		if (conflict.status !== "decisionRequired")
			throw new Error("Importkonflikt erwartet");

		const save = services.management.saveRuleSet(newer);
		const overwrite = services.import.resolveScenarioImport(
			conflict.commandId,
			"overwrite",
		);
		const rejected = expect(overwrite).rejects.toMatchObject({
			reason: "decisionRequired",
			diagnostic: "currentVersion=3; importedVersion=2",
		});
		await Promise.resolve();
		finishWrite();
		await Promise.all([save, rejected]);
		const reopened = createLibraryUseCases(
			createTestObjectPersistence(storage, fixedClock),
			fixedClock,
		);
		await expect(
			reopened.browse.loadRuleSet(original.id),
		).resolves.toMatchObject({ version: 3 });
		await expect(
			services.import.resolveScenarioImport(conflict.commandId, "keepBoth"),
		).resolves.toMatchObject({ status: "imported" });
		await expect(
			services.browse.loadRuleSet(original.id),
		).resolves.toMatchObject({ version: 3 });
	});
	it("behält zwei parallele Änderungen bei leerem Bibliothekscache", async () => {
		const first = createTestRuleSet();
		const second = {
			...first,
			id: "ruleset_second",
			name: "Zweites Regelwerk",
		};
		let stored = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: {},
			}),
		);
		let finishRead!: () => void;
		const readGate = new Promise<void>((resolve) => {
			finishRead = resolve;
		});
		const storage: DataFileStorage = {
			readInternal: async () => {
				const bytes = stored;
				await readGate;
				return { status: "success", bytes };
			},
			writeInternal: (_file, bytes) => {
				stored = Uint8Array.from(bytes);
				return Promise.resolve();
			},
		};
		const services = createLibraryUseCases(
			createTestObjectPersistence(storage, fixedClock),
			fixedClock,
		);
		const writes = Promise.all([
			services.management.saveRuleSet(first),
			services.management.saveRuleSet(second),
		]);
		await Promise.resolve();
		finishRead();
		await writes;

		const reopened = createLibraryUseCases(
			createTestObjectPersistence(storage, fixedClock),
			fixedClock,
		);
		await expect(reopened.browse.listObjects("ruleSet")).resolves.toMatchObject(
			{
				status: "loaded",
				ids: [first.id, second.id],
			},
		);
	});

	it.each(["keepOld", "keepNew"] as const)(
		"wartet mit dem nächsten Bibliotheks-Save auf die Recovery-Entscheidung %s",
		async (decision) => {
			const first = createTestRuleSet();
			const second = {
				...first,
				id: "ruleset_second",
				name: "Zweites Regelwerk",
			};
			let stored = new TextEncoder().encode(
				JSON.stringify({
					storageType: "social-deduction-app-library",
					storageVersion: 1,
					ruleSetsById: {},
				}),
			);
			const queue = new InternalStorageCommandQueue();
			let failWrite = true;
			const writeInternal = vi.fn<
				NonNullable<DataFileStorage["writeInternal"]>
			>((file, bytes) =>
				queue.enqueue({
					key: file.fileName,
					execute: () => {
						if (failWrite) {
							failWrite = false;
							return Promise.reject(
								new RecoverableStorageWriteError(
									"Disk full",
									undefined,
									"diskFull",
									file,
								),
							);
						}
						stored = Uint8Array.from(bytes);
						return Promise.resolve();
					},
					recover: () => Promise.resolve(),
				}),
			);
			const storage: DataFileStorage = {
				readInternal: () =>
					Promise.resolve({ status: "success", bytes: stored }),
				writeInternal,
				continueInternalCommand: async (commandId, action) =>
					(await queue.continue(commandId, action)) ? "completed" : "discarded",
			};
			const services = createLibraryUseCases(
				createTestObjectPersistence(storage, fixedClock),
				fixedClock,
			);
			const failed = services.management.saveRuleSet(first);
			const following = services.management.saveRuleSet(second);
			await expect(failed).rejects.toMatchObject({ reason: "diskFull" });
			await expect(
				services.browse.listObjects("ruleSet"),
			).resolves.toMatchObject({
				status: "loaded",
				ids: [],
			});
			expect(writeInternal).toHaveBeenCalledTimes(1);
			const [recovery] = await services.recovery.listWriteRecoveries({
				pendingOnly: true,
			});
			expect(recovery).toMatchObject({ pendingSaveReason: "diskFull" });
			await services.recovery.resolveWriteRecovery(
				recovery.commandId,
				decision,
			);
			await following;
			expect(writeInternal).toHaveBeenCalledTimes(2);

			const reopened = createLibraryUseCases(
				createTestObjectPersistence(storage, fixedClock),
				fixedClock,
			);
			await expect(
				reopened.browse.listObjects("ruleSet"),
			).resolves.toMatchObject({
				status: "loaded",
				ids: decision === "keepNew" ? [first.id, second.id] : [second.id],
			});
		},
	);

	it.each(["throw", "result"])(
		"bewahrt andere Regelwerke nach einem Schreibfehler (%s) und speichert beim Retry vollständig",
		async (failureMode) => {
			const first = createTestRuleSet();
			const other = {
				...createTestRuleSet(),
				id: "ruleset_other",
				name: "Unverändert",
			};
			let storedBytes = new TextEncoder().encode(
				JSON.stringify({
					storageType: "social-deduction-app-library",
					storageVersion: 1,
					ruleSetsById: { [first.id]: first, [other.id]: other },
				}),
			);
			const before = Uint8Array.from(storedBytes);
			let failNextWrite = true;
			const writeInternal = vi.fn<
				NonNullable<DataFileStorage["writeInternal"]>
			>((_file, bytes) => {
				if (failNextWrite) {
					failNextWrite = false;
					const error = storageFailure("write", "diskFull");
					return failureMode === "throw"
						? Promise.reject(error)
						: Promise.resolve({ status: "error", error: error.failure });
				}
				storedBytes = Uint8Array.from(bytes);
				return Promise.resolve();
			});
			const storage: DataFileStorage = {
				readInternal: () =>
					Promise.resolve({ status: "success", bytes: storedBytes }),
				writeInternal,
			};
			const services = createLibraryUseCases(
				createTestObjectPersistence(storage, fixedClock),
				fixedClock,
			);
			await services.browse.loadRuleSet(first.id);
			const unchanged = await services.browse.loadRuleSet(other.id);
			const otherSnapshot = structuredClone(unchanged);
			const edited = { ...first, name: "Geändert", version: 2 };
			await expect(
				services.management.saveRuleSet(edited),
			).rejects.toMatchObject({ source: "storage", reason: "diskFull" });
			expect(storedBytes).toEqual(before);
			expect(await services.browse.loadRuleSet(first.id)).toMatchObject({
				name: first.name,
				version: first.version,
			});
			expect(await services.browse.loadRuleSet(other.id)).toEqual(
				otherSnapshot,
			);
			await services.management.saveRuleSet(edited);
			expect(writeInternal).toHaveBeenCalledTimes(2);
			const reopened = createLibraryUseCases(
				createTestObjectPersistence(storage, fixedClock),
				fixedClock,
			);
			expect(await reopened.browse.loadRuleSet(first.id)).toMatchObject({
				id: first.id,
				name: "Geändert",
				version: 2,
			});
			expect(await reopened.browse.loadRuleSet(other.id)).toEqual(
				otherSnapshot,
			);
			expect(first.name).toBe("Test Rules");
		},
	);
	it("teilen Cache und Schreibzustand, aber nicht ihre öffentlichen Methoden", async () => {
		const initialRuleSet = createTestRuleSet();
		let storedBytes = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: { [initialRuleSet.id]: initialRuleSet },
			}),
		);
		const storage: DataFileStorage = {
			readInternal: () =>
				Promise.resolve({ status: "success", bytes: storedBytes }),
			writeInternal: (_file, bytes) => {
				storedBytes = Uint8Array.from(bytes);
				return Promise.resolve();
			},
		};
		const services = createLibraryUseCases(
			createTestObjectPersistence(storage, fixedClock),
			fixedClock,
		);

		await expect(services.browse.listObjects("ruleSet")).resolves.toMatchObject(
			{
				status: "loaded",
				metadata: [expect.objectContaining({ id: initialRuleSet.id })],
			},
		);
		await services.management.saveRuleSet({
			...initialRuleSet,
			name: "Geänderter Name",
		});

		await expect(
			services.browse.loadRuleSet(initialRuleSet.id),
		).resolves.toMatchObject({ name: "Geänderter Name" });
		expect("saveRuleSet" in services.browse).toBe(false);
		expect("listObjects" in services.management).toBe(false);
	});

	it("lehnt beschädigte RuleSets vor dem Speichern strikt ab", async () => {
		const initialRuleSet = createTestRuleSet();
		const storedBytes = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: { [initialRuleSet.id]: initialRuleSet },
			}),
		);
		let writes = 0;
		const services = createLibraryUseCases(
			createTestObjectPersistence(
				{
					readInternal: () =>
						Promise.resolve({ status: "success", bytes: storedBytes }),
					writeInternal: () => {
						writes += 1;
						return Promise.resolve();
					},
				},
				fixedClock,
			),
			fixedClock,
		);

		await expect(
			services.management.saveRuleSet({
				...initialRuleSet,
				id: "wrong",
			}),
		).rejects.toMatchObject({ reason: "invalidObject" });
		expect(writes).toBe(0);
	});

	it("verändert eine Library bei einem fehlgeschlagenen Speicherversuch nicht", async () => {
		const ruleSet = createTestRuleSet();
		const storedBytes = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: { [ruleSet.id]: ruleSet },
			}),
		);
		let exported: Uint8Array | undefined;
		const services = createLibraryUseCases(
			createTestObjectPersistence(
				{
					readInternal: () =>
						Promise.resolve({ status: "success", bytes: storedBytes }),
					writeInternal: () => Promise.reject(new Error("Datenträger voll")),
					writeExternal: (bytes) => {
						exported = bytes;
						return Promise.resolve();
					},
				},
				fixedClock,
			),
			fixedClock,
		);

		await expect(
			services.management.saveRuleSet(ruleSet),
		).rejects.toMatchObject({ reason: "unexpectedFailure" });
		await services.backup.exportLibraryBackup();
		expect(JSON.parse(new TextDecoder().decode(exported))).toEqual(
			JSON.parse(new TextDecoder().decode(storedBytes)),
		);
	});

	it("verändert das Template bei einem fehlgeschlagenen Speicherversuch nicht", async () => {
		const template = {
			...createTestGame(),
			id: "template_test",
			isTemplate: true,
		};
		const before = structuredClone(template);
		const services = createLibraryUseCases(
			createTestObjectPersistence(
				{
					readInternal: (file) => Promise.resolve(missingRead(file)),
					writeInternal: () => Promise.reject(new Error("Datenträger voll")),
				},
				fixedClock,
			),
			fixedClock,
		);

		await expect(
			services.management.saveTemplate(template),
		).rejects.toMatchObject({ reason: "unexpectedFailure" });
		expect(template).toEqual(before);
	});
});
