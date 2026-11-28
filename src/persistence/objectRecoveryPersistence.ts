import type { GameState } from "../domain/gameFactory";
import { createIdFromText } from "../domain/stringSanitizer";
import type { GameObjectPersistence } from "./gameObjectPersistence";
import {
	internalFileReference,
	parseInternalDocumentFileName,
} from "./internalDocumentFileName";
import {
	ObjectSerializationError,
	ObjectStorageError,
} from "./objectPersistenceError";
import type {
	ObjectDecodingOptions,
	ObjectExportCompletion,
	ObjectReadProblem,
	ObjectRecoveryKind,
	ObjectRecoveryResolution,
	ObjectRecoverySource,
	ObjectSaveContinuationDecision,
	ObjectSaveContinuationResult,
	ObjectStoreRecoveryInspection,
	PersistedObjectKind,
	PreparedWriteRecovery,
	RepairedObjectStore,
} from "./objectPersistenceTypes";
import { isObjectSaveInterruptedError } from "./objectSaveInterruptedError";
import type { PendingObjectSaveRegistry } from "./objectSaveWorkflow";
import {
	type DataFileStorage,
	hasDataFileCapability,
	unsupportedDataFileCapability,
} from "./ports/dataFileStorage";
import type { DataFileCategory } from "./ports/dataFileTypes";
import type { ObjectRecoveryPort } from "./ports/objectRecoveryPort";
import type {
	StorageCommandContinuation,
	StorageCommandDecision,
} from "./ports/storageCommand";
import type {
	StorageRecoveryCandidate,
	StorageRecoveryResolution,
} from "./ports/storageRecovery";
import type { RuleSetObjectPersistence } from "./ruleSetObjectPersistence";
import {
	externalWriteOutcome,
	translateStorageWriteError,
} from "./storageWriteErrorTranslation";

/** Interne Implementierung der Recovery-Capability. */
export class ObjectRecoveryPersistence implements ObjectRecoveryPort {
	readonly #preparedRecoveries = new Map<
		string,
		{ candidate: StorageRecoveryCandidate; ansiFallbackLocale: string }
	>();

	constructor(
		private readonly storage: DataFileStorage,
		private readonly games: GameObjectPersistence,
		private readonly ruleSets: RuleSetObjectPersistence,
		private readonly pendingObjectSaves: PendingObjectSaveRegistry,
	) {}

	async prepareWriteRecoveries(
		kinds: ObjectRecoveryKind[],
		options: ObjectDecodingOptions & { pendingOnly?: boolean },
	): Promise<PreparedWriteRecovery[]> {
		const categories = kinds.map(toDataFileCategory);
		const pending = categories.includes("library")
			? this.ruleSets.pendingWrite
			: undefined;
		if (pending?.callerHandlesRecovery) return [];
		if (pending)
			return [
				{
					commandId: pending.commandId,
					recoveryKey: "library:pending-write",
					kind: "ruleSet",
					id: "ruleSet",
					hasNew: false,
					pendingSaveReason: pending.reason,
				},
			];
		if (
			options.pendingOnly ||
			!hasDataFileCapability(this.storage, "listRecoveries") ||
			!hasDataFileCapability(this.storage, "requestRecovery")
		)
			return [];
		const discovered =
			categories.length === 1
				? await this.storage.listRecoveries(categories[0])
				: (await this.storage.listRecoveries()).filter((candidate) =>
						categories.includes(candidate.category),
					);
		const prepared: PreparedWriteRecovery[] = [];
		for (const entry of discovered) {
			const request = await this.storage.requestRecovery(entry.recoveryKey);
			if (request.status === "discarded") continue;
			const { candidate } = request;
			if (!categories.includes(candidate.category)) continue;
			this.#preparedRecoveries.set(request.commandId, {
				candidate,
				ansiFallbackLocale: options.ansiFallbackLocale,
			});
			const id =
				candidate.category === "library"
					? "ruleSet"
					: (parseInternalDocumentFileName(
							candidate.category,
							candidate.fileName,
						)?.id ??
						createIdFromText(
							candidate.fileName.split(".", 1)[0] ?? "",
							candidate.category,
						));
			const validationProblem = candidate.newBytes
				? candidate.category === "library"
					? this.ruleSets.validateLibraryBytes(
							candidate.newBytes,
							options.ansiFallbackLocale,
						)
					: this.games.validateObjectBytes(
							candidate.category,
							id,
							candidate.newBytes,
							options.ansiFallbackLocale,
						)
				: undefined;
			prepared.push({
				commandId: request.commandId,
				recoveryKey: candidate.recoveryKey,
				id,
				kind: toObjectRecoveryKind(candidate.category),
				hasNew: candidate.newBytes !== undefined,
				...(validationProblem ? { validationProblem } : {}),
				...(candidate.recoverySource
					? {
							recoverySource: toObjectRecoverySource(candidate.recoverySource),
						}
					: {}),
			});
		}
		return prepared;
	}

	async resolveWriteRecovery(
		commandId: string,
		resolution: ObjectRecoveryResolution | "cancel",
	): Promise<void> {
		if (this.ruleSets.pendingWrite?.commandId === commandId) {
			if (resolution === "keepBoth") throw expiredStorageDecision();
			const status = await this.#continueLibraryWrite(
				commandId,
				resolution === "keepNew" ? "retry" : "cancel",
			);
			if (status !== "completed") throw expiredStorageDecision();
			return;
		}
		const prepared = this.#preparedRecoveries.get(commandId);
		if (!prepared) throw expiredStorageDecision();
		const { candidate } = prepared;
		if (
			resolution !== "keepOld" &&
			resolution !== "cancel" &&
			(!candidate.newBytes ||
				(candidate.category === "library"
					? this.ruleSets.validateLibraryBytes(
							candidate.newBytes,
							prepared.ansiFallbackLocale,
						)
					: this.games.validateObjectBytes(
							candidate.category,
							parseInternalDocumentFileName(
								candidate.category,
								candidate.fileName,
							)?.id ?? "",
							candidate.newBytes,
							prepared.ansiFallbackLocale,
						)))
		)
			throw new ObjectSerializationError(
				undefined,
				"decode",
				false,
				undefined,
				"invalidDocument",
			);
		const resolve = () =>
			this.#continueInternalCommand(
				commandId,
				toStorageRecoveryDecision(resolution),
			);
		const status =
			candidate.category === "library"
				? await this.ruleSets.resolveStoredRecovery(resolve)
				: await resolve();
		this.#preparedRecoveries.delete(commandId);
		if (status !== "completed") throw expiredStorageDecision();
		if (candidate.category !== "library") this.games.clearCache();
	}

	async finishStorageCommand(commandId: string): Promise<void> {
		if (this.ruleSets.pendingWrite?.commandId === commandId) {
			if (
				(await this.#continueLibraryWrite(commandId, "finishLater")) !==
				"completed"
			)
				throw expiredStorageDecision();
			return;
		}
		const candidate = this.#preparedRecoveries.get(commandId)?.candidate;
		if (!candidate && !this.pendingObjectSaves.has(commandId))
			throw expiredStorageDecision();
		const status = await this.#continueInternalCommand(
			commandId,
			"finishLater",
		);
		this.#preparedRecoveries.delete(commandId);
		this.pendingObjectSaves.delete(commandId);
		if (status !== "completed") throw expiredStorageDecision();
		if (candidate && candidate.category !== "library") this.games.clearCache();
	}

	async continueObjectSave(
		commandId: string,
		decision: ObjectSaveContinuationDecision,
		continuationObject?: GameState,
	): Promise<ObjectSaveContinuationResult> {
		if (this.ruleSets.pendingWrite?.commandId === commandId) {
			if (
				continuationObject ||
				(decision !== "retry" &&
					decision !== "cancel" &&
					decision !== "finishLater")
			)
				throw expiredStorageDecision();
			const status = await this.#continueLibraryWrite(commandId, decision);
			return {
				status:
					status === "completed" && decision === "cancel"
						? "cancelled"
						: status,
			};
		}
		if (!this.pendingObjectSaves.has(commandId)) return { status: "discarded" };
		const original = this.pendingObjectSaves.get(commandId);
		const pending = continuationObject
			? this.games.prepareSaveObject(continuationObject, {
					conflictPolicy: "reject",
					previousStorageKey: original?.previousStorageKey,
				})
			: original;
		const continuation = continuationObject
			? {
					file: internalFileReference(
						continuationObject.isTemplate ? "template" : "game",
						continuationObject.id,
					),
					bytes: this.games.encodeObject(
						continuationObject,
						continuationObject.isTemplate ? "template" : "game",
					),
				}
			: undefined;
		const status = await this.#continueInternalCommand(
			commandId,
			toStorageCommandDecision(decision),
			continuation,
		).catch((error: unknown) => {
			if (
				continuation &&
				pending &&
				isObjectSaveInterruptedError(error) &&
				error.file?.category === continuation.file.category &&
				error.file.fileName === continuation.file.fileName
			)
				this.pendingObjectSaves.set(commandId, pending);
			throw error;
		});
		this.pendingObjectSaves.delete(commandId);
		this.games.clearCache();
		if (status === "completed" && decision === "cancel")
			return { status: "cancelled" };
		return status === "completed"
			? {
					status,
					...(pending && decision !== "finishLater"
						? { savedObject: this.games.completePreparedSave(pending) }
						: {}),
				}
			: { status };
	}

	#continueLibraryWrite(
		commandId: string,
		decision: "retry" | "cancel" | "finishLater",
	) {
		return translateStorageWriteError(() =>
			this.ruleSets.continuePendingWrite(commandId, decision),
		);
	}

	#continueInternalCommand(
		commandId: string,
		decision: StorageCommandDecision,
		continuation?: StorageCommandContinuation,
	): Promise<"completed" | "discarded"> {
		if (!hasDataFileCapability(this.storage, "continueInternalCommand"))
			throw unsupportedDataFileCapability("continueInternalCommand");
		const continueInternalCommand = this.storage.continueInternalCommand.bind(
			this.storage,
		);
		return translateStorageWriteError(() =>
			continueInternalCommand(commandId, decision, continuation),
		);
	}

	async exportFailedWrite(
		recoveryKey: string,
	): Promise<ObjectExportCompletion> {
		if (
			!hasDataFileCapability(this.storage, "listRecoveries") ||
			!hasDataFileCapability(this.storage, "writeExternal")
		)
			throw unsupportedDataFileCapability(
				!hasDataFileCapability(this.storage, "listRecoveries")
					? "listRecoveries"
					: "writeExternal",
			);
		const candidate = (await this.storage.listRecoveries()).find(
			(entry) => entry.recoveryKey === recoveryKey,
		);
		if (!candidate?.newBytes)
			throw new ObjectStorageError(undefined, "export", false);
		return externalWriteOutcome(
			this.storage.writeExternal(candidate.newBytes, {
				suggestedFileName:
					candidate.category === "library"
						? "library.failed.json"
						: candidate.fileName.replace(/\.json$/, ".failed.json"),
				...(candidate.category === "library"
					? { description: "Bibliothek" }
					: {}),
			}),
		);
	}

	inspectObjectStoreRecovery(
		kind: PersistedObjectKind,
		options: ObjectDecodingOptions,
	): Promise<ObjectStoreRecoveryInspection | undefined> {
		return kind === "ruleSet"
			? this.ruleSets.inspectRecoverySources(options.ansiFallbackLocale)
			: Promise.resolve(undefined);
	}

	repairObjectStore(
		kind: PersistedObjectKind,
		options: ObjectDecodingOptions,
	): Promise<RepairedObjectStore> {
		requireRuleSetStore(kind, "save");
		return translateStorageWriteError(() =>
			this.ruleSets.repairLibrary(options.ansiFallbackLocale),
		);
	}

	restoreObjectStoreBackup(
		kind: PersistedObjectKind,
		options: ObjectDecodingOptions,
	): Promise<void> {
		requireRuleSetStore(kind, "save");
		return translateStorageWriteError(() =>
			this.ruleSets.restoreInternalBackup(options.ansiFallbackLocale),
		);
	}

	createEmptyObjectStore(
		kind: PersistedObjectKind,
		mode: "stored" | "temporary",
	): Promise<void> {
		requireRuleSetStore(kind, "save");
		return translateStorageWriteError(() =>
			this.ruleSets.createEmptyLibrary(mode),
		);
	}

	exportUnreadableObjectStore(
		kind: PersistedObjectKind,
	): Promise<ObjectExportCompletion> {
		requireRuleSetStore(kind, "export");
		return this.ruleSets.exportUnreadableLibrary();
	}

	deleteObjectReadProblem(
		problem: ObjectReadProblem,
		options: ObjectDecodingOptions,
	): Promise<void> {
		return translateStorageWriteError(
			() =>
				problem.kind === "ruleSet"
					? this.ruleSets.deleteObject(problem.id, options.ansiFallbackLocale)
					: this.games.deleteObjectReadProblem(problem),
			"delete",
		);
	}

	exportObjectReadProblem(
		problem: ObjectReadProblem,
	): Promise<ObjectExportCompletion> {
		if (problem.kind === "ruleSet")
			return Promise.reject(
				new Error("Ein einzelnes Regelwerk kann nicht roh exportiert werden."),
			);
		return this.games.exportObjectReadProblem(problem);
	}

	repairObjectReadProblem(
		problem: ObjectReadProblem,
		options: ObjectDecodingOptions,
		keepBoth = false,
	): Promise<RepairedObjectStore | undefined> {
		if (problem.kind === "ruleSet")
			return translateStorageWriteError(() =>
				this.ruleSets.repairLibrary(options.ansiFallbackLocale),
			);
		if (problem.category !== "storage")
			return translateStorageWriteError(() =>
				this.games
					.repairObjectReadProblem(problem, options.ansiFallbackLocale)
					.then(() => undefined),
			);
		return translateStorageWriteError(() =>
			this.games.repairObjectFileName(
				problem,
				options.ansiFallbackLocale,
				keepBoth,
			),
		).then(() => undefined);
	}
}

function toDataFileCategory(kind: ObjectRecoveryKind): DataFileCategory {
	return kind === "ruleSet" ? "library" : kind;
}

function toObjectRecoveryKind(category: DataFileCategory): ObjectRecoveryKind {
	return category === "library" ? "ruleSet" : category;
}

function requireRuleSetStore(
	kind: PersistedObjectKind,
	operation: "save" | "export",
): asserts kind is "ruleSet" {
	if (kind === "ruleSet") return;
	throw new ObjectStorageError(undefined, operation, false);
}

function toObjectRecoverySource(
	source: StorageRecoveryCandidate["recoverySource"] & string,
): ObjectRecoverySource {
	switch (source) {
		case "temporary":
			return "temporary";
		case "backup":
			return "backup";
	}
}

function toStorageRecoveryDecision(
	resolution: ObjectRecoveryResolution | "cancel",
): StorageRecoveryResolution | "cancel" {
	switch (resolution) {
		case "keepOld":
			return "keepOld";
		case "keepNew":
			return "keepNew";
		case "keepBoth":
			return "keepBoth";
		case "cancel":
			return "cancel";
	}
}

function expiredStorageDecision(): ObjectStorageError {
	return new ObjectStorageError(undefined, "resolve", false, "decisionExpired");
}

function toStorageCommandDecision(
	decision: ObjectSaveContinuationDecision,
): StorageCommandDecision {
	switch (decision) {
		case "keepOld":
			return "keepOld";
		case "keepNew":
			return "keepNew";
		case "keepBoth":
			return "keepBoth";
		case "retry":
			return "retry";
		case "finishLater":
			return "finishLater";
		case "cancel":
			return "cancel";
		case "overwrite":
			return "overwrite";
	}
}
