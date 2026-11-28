import { isObjectSaveInterruptedError } from "../../persistence/objectSaveInterruptedError";
import type { ObjectRecoveryPort } from "../../persistence/ports/objectRecoveryPort";
import type { CancelledOperation } from "../../shared/cancelledOperation";
import type {
	ImportDecisionAction,
	ImportWriteRecoveryDecision,
} from "../applicationDecision";
import { expectedApplicationError } from "../applicationError";
import type { NamedObjectImportSuccess } from "../objectSuccess";
import { createContextualApplicationOperationError } from "./applicationErrorMapping";

export class ImportWriteRecovery<Success extends NamedObjectImportSuccess> {
	readonly #pending = new Map<string, Success>();

	constructor(private readonly recovery: ObjectRecoveryPort) {}

	has(commandId: string): boolean {
		return this.#pending.has(commandId);
	}

	async write(
		success: Success,
		write: () => Promise<unknown>,
		recoverTargetConflict = false,
	): Promise<Success | ImportWriteRecoveryDecision> {
		try {
			await write();
			return success;
		} catch (error) {
			if (
				!isObjectSaveInterruptedError(error) ||
				!error.commandId ||
				(error.reason === "targetExists" && !recoverTargetConflict)
			)
				throw error;
			this.#pending.set(error.commandId, success);
			return {
				status: "decisionRequired",
				decisionKind: "importWriteRecovery",
				commandId: error.commandId,
				reason: error.reason,
				availableActions: ["retry", "cancel"],
			};
		}
	}

	async resolve(
		commandId: string,
		decision: ImportDecisionAction,
	): Promise<Success | ImportWriteRecoveryDecision | CancelledOperation> {
		const success = this.#pending.get(commandId);
		if (!success)
			throw expectedApplicationError("resolve", "unknown", "decisionExpired");
		if (decision === "cancel") {
			await this.continueStorage(commandId, decision);
			this.#pending.delete(commandId);
			return { status: "cancelled" };
		}
		if (decision !== "retry")
			throw expectedApplicationError(
				"resolve",
				success.kind,
				"invalidDecision",
			);
		const result = await this.write(
			success,
			() => this.continueStorage(commandId, decision),
			true,
		);
		if (result.status === "imported" || result.commandId !== commandId)
			this.#pending.delete(commandId);
		return result;
	}

	async continueStorage(
		commandId: string,
		decision: "retry" | "cancel" | "overwrite",
	): Promise<void> {
		try {
			const result = await this.recovery.continueObjectSave(
				commandId,
				decision,
			);
			if (result.status === "discarded") {
				this.#pending.delete(commandId);
				throw expectedApplicationError("resolve", "unknown", "decisionExpired");
			}
		} catch (error) {
			if (isObjectSaveInterruptedError(error)) throw error;
			throw createContextualApplicationOperationError(error, "resolve");
		}
	}
}
