import type {
	DataFileCategory,
	DataFileReference,
	DataFileVersion,
	DataFileWriteOptions,
	StoredByteDocument,
	StoredFileMetadata,
} from "../persistence/ports/dataFileStorage";
import type {
	StorageCommandContinuation,
	StorageCommandDecision,
} from "../persistence/ports/storageCommand";
import {
	isStorageOperationError,
	type StorageOperation,
	StorageOperationConflictError,
	type StorageOperationResult,
	storageFailure,
} from "../persistence/ports/storageFailure";
import type {
	StorageRecoveryCandidate,
	StorageRecoveryRequestResult,
} from "../persistence/ports/storageRecovery";
import { createStorageCommandId } from "../shared/storageCommandId";
import { BrowserDataFileStorage } from "./browserDataFileStorage";
import {
	classifyStorageFailureReason,
	externalErrorDiagnostic,
} from "./storageError";

type RecordData = StoredByteDocument & {
	key: string;
	version: DataFileVersion;
	modifiedAt: number;
};

/** Local, transactional storage for the published web app; no development server required. */
export class IndexedDbDataFileStorage {
	#database?: Promise<IDBDatabase>;
	readonly #externalFiles = new BrowserDataFileStorage();
	readonly #recoveries = new Map<string, StorageRecoveryCandidate>();
	constructor(private readonly databaseName = "social-deduction-game.data") {}

	readExternal(selection: unknown) {
		return this.#externalFiles.readExternal(selection);
	}
	writeExternal(
		bytes: Uint8Array,
		options: Parameters<BrowserDataFileStorage["writeExternal"]>[1],
	) {
		return this.#externalFiles.writeExternal(bytes, options);
	}
	async initializeFromBundle(): Promise<void> {
		if (
			await this.#transaction("initialize", async (tx) =>
				request<boolean | undefined>(tx.objectStore("meta").get("seed")),
			)
		)
			return;
		const response = await fetch(
			new URL("native-seed/library.json", document.baseURI),
		);
		if (!response.ok) throw storageFailure("initialize", "notFound");
		const bytes = new Uint8Array(await response.arrayBuffer());
		await this.#transaction(
			"initialize",
			async (tx) => {
				const meta = tx.objectStore("meta");
				if (await request<boolean | undefined>(meta.get("seed"))) return;
				const store = tx.objectStore("files");
				const file = { category: "library", fileName: "library.json" } as const;
				if (!(await request<RecordData | undefined>(store.get(key(file)))))
					store.put(record(file, bytes));
				meta.put(true, "seed");
			},
			"readwrite",
		);
	}

	async listInternalFileNames(
		category: "game" | "template",
	): Promise<string[]> {
		return (await this.listInternalFiles(category)).map(
			(file) => file.fileName,
		);
	}
	async listInternalFiles(
		category: DataFileCategory,
	): Promise<StoredFileMetadata[]> {
		return (await this.#records())
			.filter(
				(file) => file.category === category && file.version === "primary",
			)
			.map(({ category, fileName, modifiedAt }) => ({
				category,
				fileName,
				modifiedAt,
			}));
	}
	async readAllInternal(
		category: DataFileCategory,
	): Promise<StoredByteDocument[]> {
		return (await this.#records())
			.filter(
				(file) => file.category === category && file.version === "primary",
			)
			.map(({ category, fileName, bytes }) => ({ category, fileName, bytes }));
	}
	async readInternal(
		file: DataFileReference,
		version: DataFileVersion = "primary",
	) {
		try {
			const value = await this.#transaction("read", async (tx) =>
				request<RecordData | undefined>(
					tx.objectStore("files").get(key(file, version)),
				),
			);
			if (!value) throw storageFailure("read", "notFound", { file });
			return { status: "success" as const, bytes: value.bytes };
		} catch (error) {
			if (isStorageOperationError(error))
				return { status: "error" as const, error: error.failure };
			throw error;
		}
	}
	async writeInternal(
		file: DataFileReference,
		bytes: Uint8Array,
		options: DataFileWriteOptions,
	): Promise<void | StorageOperationResult<void>> {
		return this.#transaction(
			"write",
			async (tx) => {
				const store = tx.objectStore("files");
				const current = await request<RecordData | undefined>(
					store.get(key(file)),
				);
				if (current && options.createOnly)
					return {
						status: "conflict" as const,
						reason: "targetExists" as const,
						file,
					};
				const previousFile = options.previousFile;
				const moved = previousFile && key(previousFile) !== key(file);
				const previous = moved
					? await request<RecordData | undefined>(store.get(key(previousFile)))
					: current;
				if (previous && options.backup)
					store.put(record(file, previous.bytes, "backup"));
				else if (!options.backup) store.delete(key(file, "backup"));
				store.put(record(file, bytes));
				if (moved) {
					store.delete(key(previousFile));
					store.delete(key(previousFile, "backup"));
				}
			},
			"readwrite",
		);
	}
	async deleteInternal(
		file: DataFileReference,
		options: { includeBackup?: boolean; includeRecovery?: boolean } = {},
	): Promise<void> {
		await this.#transaction(
			"delete",
			async (tx) => {
				await request(tx.objectStore("files").delete(key(file)));
				if (options.includeBackup || options.includeRecovery)
					tx.objectStore("files").delete(key(file, "backup"));
			},
			"readwrite",
		);
	}
	async renameInternal(
		oldFile: DataFileReference,
		newFile: DataFileReference,
	): Promise<void | StorageOperationResult<void>> {
		if (key(oldFile) === key(newFile)) return;
		if (oldFile.category !== newFile.category || oldFile.category === "library")
			throw new Error("Invalid rename category.");
		return this.#transaction(
			"rename",
			async (tx) => {
				const store = tx.objectStore("files");
				if (await request<RecordData | undefined>(store.get(key(newFile))))
					return {
						status: "conflict" as const,
						reason: "targetExists" as const,
						file: oldFile,
						targetFile: newFile,
					};
				const source = await request<RecordData | undefined>(
					store.get(key(oldFile)),
				);
				if (!source)
					throw storageFailure("rename", "notFound", { file: oldFile });
				store.put(record(newFile, source.bytes));
				store.delete(key(oldFile));
				const backup = await request<RecordData | undefined>(
					store.get(key(oldFile, "backup")),
				);
				if (backup) {
					store.put(record(newFile, backup.bytes, "backup"));
					store.delete(key(oldFile, "backup"));
				}
			},
			"readwrite",
		);
	}
	async listRecoveries(
		category?: DataFileCategory,
	): Promise<StorageRecoveryCandidate[]> {
		const records = await this.#records();
		return records
			.filter(
				(file) =>
					file.version === "backup" &&
					!records.some((primary) => primary.key === key(file)) &&
					(!category || file.category === category),
			)
			.map((file) => ({
				category: file.category,
				fileName: file.fileName,
				recoveryKey: key(file),
				recoverySource: "backup",
				oldBytes: file.bytes,
				newBytes: records.find((primary) => primary.key === key(file))?.bytes,
			}));
	}
	async requestRecovery(
		recoveryKey: string,
	): Promise<StorageRecoveryRequestResult> {
		const candidate = (await this.listRecoveries()).find(
			(file) => file.recoveryKey === recoveryKey,
		);
		if (!candidate) return { status: "discarded" };
		const commandId = createStorageCommandId();
		this.#recoveries.set(commandId, candidate);
		return { status: "decisionRequired", commandId, candidate };
	}
	async continueInternalCommand(
		commandId: string,
		decision: StorageCommandDecision,
		continuation?: StorageCommandContinuation,
	): Promise<"completed" | "discarded"> {
		const candidate = this.#recoveries.get(commandId);
		if (!candidate) return "discarded";
		if (decision === "cancel" || decision === "finishLater") {
			this.#recoveries.delete(commandId);
			return "completed";
		}
		if (
			decision !== "keepOld" &&
			decision !== "keepNew" &&
			decision !== "keepBoth"
		)
			throw new Error("Invalid recovery decision.");
		const status = await this.#transaction(
			"write",
			async (tx) => {
				if (this.#recoveries.get(commandId) !== candidate)
					return "discarded" as const;
				const store = tx.objectStore("files");
				const backup = await request<RecordData | undefined>(
					store.get(key(candidate, "backup")),
				);
				const primary = await request<RecordData | undefined>(
					store.get(key(candidate)),
				);
				if (
					!backup ||
					primary ||
					backup.bytes.length !== candidate.oldBytes.length ||
					!backup.bytes.every(
						(byte, index) => byte === candidate.oldBytes[index],
					)
				)
					return "discarded" as const;
				if (decision === "keepOld") store.put(record(candidate, backup.bytes));
				if (decision === "keepBoth") {
					if (!continuation) throw new Error("Recovery continuation required.");
					if (
						key(continuation.file) === key(candidate) ||
						(await request<RecordData | undefined>(
							store.get(key(continuation.file)),
						))
					)
						throw new FileConflict(continuation.file);
					store.put(record(continuation.file, continuation.bytes));
				}
				store.delete(key(candidate, "backup"));
				return "completed" as const;
			},
			"readwrite",
		);
		this.#recoveries.delete(commandId);
		return status;
	}

	async #records(): Promise<RecordData[]> {
		return (
			await this.#transaction("list", async (tx) =>
				request<RecordData[]>(tx.objectStore("files").getAll()),
			)
		).sort((a, b) => a.key.localeCompare(b.key));
	}
	async #transaction<T>(
		operation: StorageOperation,
		action: (tx: IDBTransaction) => Promise<T>,
		mode: IDBTransactionMode = "readonly",
	): Promise<T> {
		try {
			const db = await this.#open();
			const tx = db.transaction(["files", "meta"], mode);
			const completed = new Promise<void>((resolve, reject) => {
				tx.oncomplete = () => resolve();
				tx.onabort = () =>
					reject(tx.error ?? new Error("IndexedDB transaction aborted."));
				tx.onerror = () => {
					/* onabort reports the transaction failure. */
				};
			});
			const work = action(tx).catch((error: unknown) => {
				try {
					tx.abort();
				} catch {
					/* The request may already have aborted the transaction. */
				}
				throw error;
			});
			const [result] = await Promise.all([work, completed]);
			return result;
		} catch (error) {
			if (isStorageOperationError(error) || error instanceof FileConflict)
				throw error;
			throw storageFailure(
				operation,
				classifyStorageFailureReason(error, "storageUnavailable"),
				{ diagnostic: externalErrorDiagnostic(error) },
			);
		}
	}
	#open(): Promise<IDBDatabase> {
		this.#database ??= new Promise((resolve, reject) => {
			const opening = indexedDB.open(this.databaseName, 1);
			opening.onupgradeneeded = () => {
				opening.result.createObjectStore("files", { keyPath: "key" });
				opening.result.createObjectStore("meta");
			};
			opening.onerror = () => {
				this.#database = undefined;
				reject(opening.error ?? new Error("IndexedDB open failed."));
			};
			opening.onblocked = () => {
				this.#database = undefined;
				reject(new Error("IndexedDB upgrade blocked."));
			};
			opening.onsuccess = () => {
				const db = opening.result;
				db.onversionchange = () => {
					db.close();
					this.#database = undefined;
				};
				resolve(db);
			};
		});
		return this.#database;
	}
}

class FileConflict extends StorageOperationConflictError {
	constructor(readonly file: DataFileReference) {
		super({ status: "conflict", reason: "targetExists", file });
	}
}
function key(
	file: DataFileReference,
	version: DataFileVersion = "primary",
): string {
	if (
		!["library", "game", "template"].includes(file.category) ||
		!file.fileName.endsWith(".json") ||
		/[<>:"/\\|?*]/.test(file.fileName) ||
		[...file.fileName].some((character) => character.charCodeAt(0) < 32) ||
		(file.category === "library" && file.fileName !== "library.json")
	)
		throw new Error("Invalid data file reference.");
	return `${file.category}/${file.fileName}/${version}`;
}
function record(
	file: DataFileReference,
	bytes: Uint8Array,
	version: DataFileVersion = "primary",
): RecordData {
	return {
		category: file.category,
		fileName: file.fileName,
		key: key(file, version),
		version,
		bytes: bytes.slice(),
		modifiedAt: Date.now(),
	};
}
function request<T>(value: IDBRequest): Promise<T> {
	return new Promise((resolve, reject) => {
		value.onsuccess = () => resolve(value.result as T);
		value.onerror = () =>
			reject(value.error ?? new Error("IndexedDB request failed."));
	});
}
