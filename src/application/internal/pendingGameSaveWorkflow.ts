import type { GameState } from "../../domain/gameFactory";
import { renameGame, renameTemplate } from "../../domain/scenarioRenaming";
import { createUniqueNameAndId } from "../../domain/stringSanitizer";
import type {
	GameObjectSaveOptions,
	ObjectSaveContinuationDecision,
	SavedStoredGameObject,
} from "../../persistence/objectPersistenceTypes";
import { isObjectSaveInterruptedError } from "../../persistence/objectSaveInterruptedError";
import type { ObjectRecoveryPort } from "../../persistence/ports/objectRecoveryPort";
import type { CancelledOperation } from "../../shared/cancelledOperation";
import type { SaveContinuationResult } from "../applicationDecision";
import { expectedApplicationError } from "../applicationError";
import type { LoadedGameDocument } from "../gameTypes";
import { createContextualApplicationOperationError } from "./applicationErrorMapping";
import type { ApplicationObjectWriter } from "./applicationObjectWriter";
import type { GameCatalog } from "./gameCatalog";
import type {
	LoadedGameSaveSnapshot,
	LoadedGameSession,
} from "./loadedGameSession";
import type { PersistenceOperationRegistry } from "./persistenceOperationRegistry";

type PendingSaveContext = {
	category: "game" | "template";
	document: GameState;
	name: string;
	usedIds: Set<string>;
	snapshot?: LoadedGameSaveSnapshot;
	rename?: true;
	overwriteProtected?: boolean;
};

/** Speichert neue Dokumente und hält den Kontext für die Konfliktfortsetzung. */
export class PendingGameSaveWorkflow {
	readonly #pendingSaves = new Map<string, PendingSaveContext>();

	constructor(
		private readonly recovery: ObjectRecoveryPort,
		private readonly writer: ApplicationObjectWriter,
		private readonly session: LoadedGameSession,
		private readonly catalog: GameCatalog,
		private readonly operations: PersistenceOperationRegistry,
	) {}

	async saveNewDocument(
		document: GameState,
		{
			snapshot,
			duplicateSourceKey,
		}: {
			snapshot?: LoadedGameSaveSnapshot;
			duplicateSourceKey?: string;
		} = {},
	): Promise<SavedStoredGameObject> {
		const category = document.isTemplate ? "template" : "game";
		const [gameIds, templateIds] = await Promise.all([
			this.catalog.getStoredDocumentIds("game"),
			this.catalog.getStoredDocumentIds("template"),
		]);
		const otherCategoryIds = document.isTemplate ? gameIds : templateIds;
		if (otherCategoryIds.has(document.id))
			throw expectedApplicationError(
				"save",
				category,
				"targetExists",
				`id=${document.id}`,
			);
		const usedIds = new Set([...gameIds, ...templateIds]);
		if (duplicateSourceKey) usedIds.add(duplicateSourceKey);
		return this.#saveDocument(
			document,
			{
				previousStorageKey: null,
				conflictPolicy: "reject",
				resolveTargetConflict: true,
			},
			{
				category,
				document,
				name: document.name,
				usedIds,
				snapshot,
				overwriteProtected: duplicateSourceKey === document.id,
			},
		);
	}

	async saveRenamedGame(
		document: GameState,
		options: GameObjectSaveOptions,
		snapshot?: LoadedGameSaveSnapshot,
	): Promise<SavedStoredGameObject> {
		const usedIds = await this.catalog.getStoredDocumentIds();
		return this.#saveDocument(
			document,
			{ ...options, resolveTargetConflict: true },
			{
				category: "game",
				document,
				name: document.name,
				usedIds,
				snapshot,
				rename: true,
			},
		);
	}

	async #saveDocument(
		document: GameState,
		options: GameObjectSaveOptions,
		context: PendingSaveContext,
	): Promise<SavedStoredGameObject> {
		try {
			return await this.writer.saveObject(document, options);
		} catch (error) {
			if (isObjectSaveInterruptedError(error) && error.commandId)
				this.#pendingSaves.set(error.commandId, context);
			throw error;
		}
	}

	rememberInterruptedLoadedGameSave(
		error: unknown,
		snapshot: LoadedGameSaveSnapshot,
	): void {
		if (isObjectSaveInterruptedError(error) && error.commandId)
			this.#pendingSaves.set(error.commandId, {
				category: "game",
				document: snapshot.game.document,
				name: snapshot.game.name,
				usedIds: new Set<string>([snapshot.game.document.id]),
				snapshot,
			});
	}

	finishInterruptedLoadedGameSave(commandId: string): void {
		this.#pendingSaves.delete(commandId);
	}

	async continuePendingCreatedDocument(
		commandId: string,
		decision: "retry" | "cancel" | "finishLater" | "overwrite" | "keepBoth",
	): Promise<LoadedGameDocument | CancelledOperation> {
		return this.continueGameSave(commandId, decision);
	}

	async continueGameSave(
		commandId: string,
		decision: ObjectSaveContinuationDecision,
	): Promise<LoadedGameDocument | CancelledOperation> {
		const result = await this.continueGameFileAction(commandId, decision);
		if (result.status === "cancelled") return result;
		return this.session.requireLoadedGame();
	}

	async continueGameFileAction(
		commandId: string,
		decision: ObjectSaveContinuationDecision,
	): Promise<SaveContinuationResult> {
		if (
			decision === "overwrite" &&
			this.#pendingSaves.get(commandId)?.overwriteProtected
		)
			throw expectedApplicationError("resolve", "game", "protectedObject");
		return this.operations.continue(commandId, () =>
			this.#continueSave(commandId, decision),
		);
	}

	async #continueSave(
		commandId: string,
		decision: ObjectSaveContinuationDecision,
	): Promise<SaveContinuationResult> {
		const pending = this.#pendingSaves.get(commandId);
		let finalDocument = pending?.document;
		let finalName = pending?.name;
		if (decision === "keepBoth" && pending) {
			const identity = createUniqueNameAndId(
				pending.name,
				pending.category,
				pending.usedIds,
				{ firstSuffix: 2, forceSuffix: true },
			);
			pending.usedIds.add(identity.id);
			finalName = identity.name;
			finalDocument =
				pending.category === "template"
					? renameTemplate(pending.document, finalName)
					: renameGame(pending.document, finalName);
		}
		const continuation = await this.recovery
			.continueObjectSave(
				commandId,
				decision,
				decision === "keepBoth" ? finalDocument : undefined,
			)
			.catch((error: unknown) => {
				if (isObjectSaveInterruptedError(error)) throw error;
				throw createContextualApplicationOperationError(error, "resolve");
			});
		if (continuation.status === "discarded")
			throw expectedApplicationError(
				"resolve",
				pending?.category ?? "unknown",
				"decisionExpired",
			);
		this.#pendingSaves.delete(commandId);
		this.catalog.clearBrowseCache();
		if (continuation.status === "cancelled") return continuation;
		if (decision === "finishLater") return { status: "deferred" };
		if (pending?.category === "game") {
			if (continuation.savedObject && pending.snapshot)
				this.session.commitSavedGame(
					continuation.savedObject,
					pending.snapshot,
				);
			else if (
				pending.snapshot &&
				!pending.rename &&
				finalDocument &&
				finalName
			)
				this.session.openLoadedGame({
					storageKey: String(finalDocument.id),
					id: String(finalDocument.id),
					name: finalName,
					displayName: finalName,
					document: finalDocument,
				});
		}
		return { status: "saved" };
	}
}
