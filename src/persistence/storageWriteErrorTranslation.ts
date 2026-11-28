import {
	ObjectPersistenceError,
	ObjectStorageError,
} from "./objectPersistenceError";
import type { ObjectExportCompletion } from "./objectPersistenceTypes";
import { ObjectSaveInterruptedError } from "./objectSaveInterruptedError";
import {
	type ExternalDataFileWriteResult,
	isRecoverableStorageWriteError,
} from "./ports/dataFileStorage";
import {
	isStorageOperationError,
	type StorageOperationResult,
} from "./ports/storageFailure";
import {
	requireStorageOperationSuccess,
	storageOperationOutcome,
	translateStorageFailure,
} from "./storageFailureTranslation";

/** Übersetzt erwartete Low-Level-Schreibfehler an die Persistence-Grenze. */
export async function translateStorageWriteError<T>(
	operation: () => Promise<T | StorageOperationResult<T>> | undefined,
	storageOperation: "save" | "delete" | "export" = "save",
): Promise<T> {
	try {
		const result = operation();
		if (!result)
			throw new ObjectStorageError(undefined, storageOperation, false);
		return await requireStorageOperationSuccess(result, storageOperation);
	} catch (error) {
		if (isRecoverableStorageWriteError(error))
			throw new ObjectSaveInterruptedError(
				error.diagnostic,
				error.commandId,
				error.reason,
				undefined,
				error.file,
			);
		if (error instanceof ObjectPersistenceError) throw error;
		if (isStorageOperationError(error))
			throw translateStorageFailure(error.failure, storageOperation);
		throw error;
	}
}

export async function externalWriteOutcome(
	operation: Promise<ExternalDataFileWriteResult>,
): Promise<ObjectExportCompletion> {
	try {
		const result = await storageOperationOutcome(operation, "export");
		return result.status === "cancelled"
			? result
			: (result.value ?? { status: "exported" });
	} catch (error) {
		if (isStorageOperationError(error))
			throw translateStorageFailure(error.failure, "export");
		throw error;
	}
}
