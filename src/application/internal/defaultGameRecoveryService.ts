import type { ObjectRecoveryResolution } from "../../persistence/objectPersistenceTypes";
import type { CancelledOperation } from "../../shared/cancelledOperation";
import {
	ApplicationOperationError,
	expectedApplicationError,
} from "../applicationError";
import type { ExportCompletion } from "../exportTypes";
import type { LoadedGameDocument } from "../gameTypes";
import type { ObjectRecoverySuccess } from "../objectSuccess";
import type { StorageRecoverySummary } from "../storageRecovery";
import {
	createContextualApplicationOperationError,
	executeApplicationOperation,
} from "./applicationErrorMapping";
import type { GameCatalog } from "./gameCatalog";
import type { PendingGameSaveWorkflow } from "./pendingGameSaveWorkflow";
import type { PersistenceOperationRegistry } from "./persistenceOperationRegistry";
import type { WriteRecoveryCoordinator } from "./writeRecoveryCoordinator";

/** Orchestriert Wiederaufnahme und Auflösung unterbrochener Game-Schreibvorgänge. */
export class DefaultGameRecoveryService {
	readonly #catalog: GameCatalog;
	readonly #writeRecovery: WriteRecoveryCoordinator;
	readonly #pendingSave: PendingGameSaveWorkflow;
	readonly #operations: PersistenceOperationRegistry;
	readonly #writeRecoveriesByCommandId = new Map<
		string,
		StorageRecoverySummary
	>();

	constructor(
		catalog: GameCatalog,
		writeRecovery: WriteRecoveryCoordinator,
		pendingSave: PendingGameSaveWorkflow,
		operations: PersistenceOperationRegistry,
	) {
		this.#catalog = catalog;
		this.#writeRecovery = writeRecovery;
		this.#pendingSave = pendingSave;
		this.#operations = operations;
	}

	async listWriteRecoveries(
		category?: "game" | "template",
	): Promise<StorageRecoverySummary[]> {
		return this.#operations.run(
			`list:write-recoveries:${category ?? "all"}`,
			() => this.#listWriteRecoveries(category),
		);
	}

	async #listWriteRecoveries(
		category?: "game" | "template",
	): Promise<StorageRecoverySummary[]> {
		const summaries = await executeApplicationOperation(
			() =>
				this.#writeRecovery.listWriteRecoveries({
					kinds: category ? [category] : ["game", "template"],
				}),
			"recover",
		);
		for (const summary of summaries)
			this.#writeRecoveriesByCommandId.set(summary.commandId, summary);
		return summaries;
	}

	async resolveWriteRecovery(
		commandId: string,
		resolution: ObjectRecoveryResolution | "cancel",
	): Promise<ObjectRecoverySuccess | CancelledOperation> {
		return this.#operations.continue(commandId, () =>
			this.#resolveWriteRecovery(commandId, resolution),
		);
	}

	async #resolveWriteRecovery(
		commandId: string,
		resolution: ObjectRecoveryResolution | "cancel",
	): Promise<ObjectRecoverySuccess | CancelledOperation> {
		const summary = this.#writeRecoveriesByCommandId.get(commandId);
		if (!summary)
			throw expectedApplicationError("resolve", "unknown", "decisionExpired");
		try {
			await this.#writeRecovery.resolveWriteRecovery(commandId, resolution);
		} catch (error) {
			const failure = createContextualApplicationOperationError(
				error,
				"recover",
			);
			if (
				failure instanceof ApplicationOperationError &&
				failure.reason === "decisionExpired"
			)
				this.#writeRecoveriesByCommandId.delete(commandId);
			throw failure;
		}
		this.#writeRecoveriesByCommandId.delete(commandId);
		this.#pendingSave.finishInterruptedLoadedGameSave(commandId);
		this.#catalog.clearBrowseCache();
		if (resolution === "cancel") return { status: "cancelled" };
		return {
			status: "recovered",
			kind: summary.kind,
			id: summary.id,
			...(summary.recoverySource
				? { recoverySource: summary.recoverySource }
				: {}),
		};
	}

	async finishInternalStorageCommand(commandId: string): Promise<void> {
		return this.#operations.continue(commandId, () =>
			this.#finishInternalStorageCommand(commandId),
		);
	}

	async #finishInternalStorageCommand(commandId: string): Promise<void> {
		await executeApplicationOperation(
			() => this.#writeRecovery.finishInternalStorageCommand(commandId),
			"resolve",
		);
		this.#writeRecoveriesByCommandId.delete(commandId);
		this.#pendingSave.finishInterruptedLoadedGameSave(commandId);
	}

	async retryLoadedGameSave(
		commandId: string,
	): Promise<LoadedGameDocument | CancelledOperation> {
		return this.#pendingSave.continueGameSave(commandId, "retry");
	}

	async exportFailedWrite(recoveryKey: string): Promise<ExportCompletion> {
		return this.#operations.run(`export:failed-write:${recoveryKey}`, () =>
			executeApplicationOperation(
				() => this.#writeRecovery.exportFailedWrite(recoveryKey),
				"export",
			),
		);
	}
}
