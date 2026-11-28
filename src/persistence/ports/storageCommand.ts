import type { DataFileReference } from "./dataFileTypes";
import type { StorageRecoveryResolution } from "./storageRecovery";

export type StorageCommandDecision =
	| StorageRecoveryResolution
	| "retry"
	| "finishLater"
	| "cancel"
	| "overwrite";

export type StorageCommandContinuation = {
	file: DataFileReference;
	bytes: Uint8Array;
};

export type EnqueueInternalCommandOptions<T> = {
	key: string;
	recoveryKey?: string;
	execute: () => Promise<T>;
	recover?: (
		decision: Exclude<StorageCommandDecision, "retry" | "finishLater">,
		continuation?: StorageCommandContinuation,
	) => Promise<unknown>;
};

export interface InternalStorageCommandScheduler {
	enqueue<T>(options: EnqueueInternalCommandOptions<T>): Promise<T>;
	continue(
		commandId: string,
		decision: StorageCommandDecision,
		continuation?: StorageCommandContinuation,
	): Promise<boolean>;
}
