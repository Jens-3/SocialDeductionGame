import { language } from "../../config";
import type { ObjectStoreImportResolution } from "../../persistence/objectPersistenceTypes";
import type { ObjectTransferPort } from "../../persistence/ports/objectTransferPort";
import type { CancelledOperation } from "../../shared/cancelledOperation";
import { expectedApplicationError } from "../applicationError";
import type { ApplicationExportResult, ExportDecision } from "../exportTypes";
import type {
	LibraryBackupService,
	LibraryRestorePreview,
	LibraryRestoreSuccess,
} from "../libraryUseCaseContracts";
import { executeApplicationOperation } from "./applicationErrorMapping";
import {
	exportOptionsFromDecision,
	toApplicationExportResult,
} from "./exportResultMapping";

export class DefaultLibraryBackupService implements LibraryBackupService {
	readonly #pendingRestores = new Map<string, LibraryRestorePreview>();

	constructor(private readonly transfer: ObjectTransferPort) {}

	async exportLibraryBackup(
		decision?: Exclude<ExportDecision, "cancel">,
	): Promise<ApplicationExportResult> {
		return toApplicationExportResult(
			await executeApplicationOperation(
				() =>
					this.transfer.exportObjectStore(
						"ruleSet",
						{ ansiFallbackLocale: language },
						exportOptionsFromDecision(decision),
					),
				"export",
			),
			"library",
		);
	}

	async shareLibraryBackup(): Promise<ApplicationExportResult> {
		return toApplicationExportResult(
			await executeApplicationOperation(
				() =>
					this.transfer.exportObjectStore(
						"ruleSet",
						{ ansiFallbackLocale: language },
						{ delivery: "share" },
					),
				"export",
			),
			"library",
		);
	}

	async restoreLibraryBackup(
		selection: unknown,
	): Promise<LibraryRestoreSuccess | CancelledOperation> {
		const preview = await this.prepareLibraryBackupRestore(selection);
		if ("status" in preview) return preview;
		if (
			!preview.availableDecisions.some(
				(decision: string) => decision === "replace",
			)
		) {
			await this.resolveLibraryBackupRestore(preview.commandId, "cancel");
			throw expectedApplicationError("import", "library", "decisionRequired");
		}
		const result = await this.resolveLibraryBackupRestore(
			preview.commandId,
			"replace",
		);
		return result;
	}

	async prepareLibraryBackupRestore(
		selection: unknown,
	): Promise<LibraryRestorePreview | CancelledOperation> {
		const preview = await executeApplicationOperation(
			() =>
				this.transfer.prepareObjectStoreRestore("ruleSet", selection, {
					ansiFallbackLocale: language,
				}),
			"import",
		);
		if (!("status" in preview))
			this.#pendingRestores.set(preview.commandId, preview);
		return preview;
	}

	async resolveLibraryBackupRestore(
		commandId: string,
		resolution: ObjectStoreImportResolution,
	): Promise<LibraryRestoreSuccess | CancelledOperation> {
		const preview = this.#pendingRestores.get(commandId);
		if (!preview)
			throw expectedApplicationError("resolve", "library", "decisionExpired");
		const outcome = await executeApplicationOperation(
			() =>
				this.transfer.resolveObjectStoreRestore(
					"ruleSet",
					commandId,
					resolution,
				),
			"recover",
		);
		this.#pendingRestores.delete(commandId);
		if (outcome.status === "cancelled") return outcome;
		return {
			status: "restored",
			kind: "library",
			source: "backup",
			preview,
		};
	}
}
