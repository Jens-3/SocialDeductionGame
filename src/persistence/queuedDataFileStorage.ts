import { InternalStorageCommandQueue } from "./internalStorageCommandQueue";
import {
	type DataFileStorage,
	type InternalDataFileWritePort,
	type InternalStorageCommandPort,
	type PreparedInternalWritePort,
	RecoverableStorageWriteError,
} from "./ports/dataFileStorage";
import type { StorageRecoveryPort } from "./ports/storageRecovery";
import { requireStorageOperationSuccess } from "./storageFailureTranslation";

type QueuedMethods = InternalDataFileWritePort &
	InternalStorageCommandPort &
	Pick<StorageRecoveryPort, "requestRecovery">;

/** Schedules internal writes for a transactional adapter such as IndexedDB. */
export function queueDataFileStorageWrites<
	Storage extends DataFileStorage &
		QueuedMethods &
		Partial<PreparedInternalWritePort>,
>(storage: Storage): Storage {
	const queue = new InternalStorageCommandQueue();
	const recoveryIds = new Set<string>();
	const methods: QueuedMethods = {
		writeInternal(file, bytes, options) {
			if (storage.prepareInternalWrite)
				return queue.enqueue(
					storage.prepareInternalWrite(file, bytes, options),
				);
			const write: InternalDataFileWritePort["writeInternal"] = async (
				target,
				content,
				writeOptions,
			) => {
				const result = await storage.writeInternal(
					target,
					content,
					writeOptions,
				);
				if (options.resolveTargetConflict && result?.status === "conflict")
					throw new RecoverableStorageWriteError(
						`Die Zieldatei ${target.fileName} existiert bereits.`,
						undefined,
						"targetExists",
						target,
						result.diagnostic,
					);
				return result;
			};
			let target = file;
			let content = bytes;
			let writeOptions = options;
			return queue.enqueue({
				key: "writeInternal",
				execute: () => write(target, content, writeOptions),
				recover: async (decision, continuation) => {
					if (decision === "cancel") return;
					if (decision === "overwrite") {
						await requireStorageOperationSuccess(
							write(target, content, { ...writeOptions, createOnly: false }),
						);
						return;
					}
					if (decision === "keepBoth" && continuation) {
						target = continuation.file;
						content = continuation.bytes;
						writeOptions = { ...options, createOnly: true };
						await requireStorageOperationSuccess(
							write(target, content, writeOptions),
						);
						return;
					}
					throw new Error("Ungültige Entscheidung für den Schreibauftrag.");
				},
			});
		},
		deleteInternal(file, options) {
			return queue.enqueue({
				key: "deleteInternal",
				execute: () => storage.deleteInternal(file, options),
			});
		},
		renameInternal(oldFile, newFile) {
			return queue.enqueue({
				key: "renameInternal",
				execute: () => storage.renameInternal(oldFile, newFile),
			});
		},
		async requestRecovery(recoveryKey) {
			const result = await storage.requestRecovery(recoveryKey);
			if (result.status === "decisionRequired")
				recoveryIds.add(result.commandId);
			return result;
		},
		async continueInternalCommand(commandId, decision, continuation) {
			if (await queue.continue(commandId, decision, continuation))
				return "completed";
			if (!recoveryIds.has(commandId)) return "discarded";
			const resolve = async () => {
				if (!recoveryIds.has(commandId)) return "discarded" as const;
				const result = await storage.continueInternalCommand(
					commandId,
					decision,
					continuation,
				);
				recoveryIds.delete(commandId);
				return result;
			};
			if (decision === "cancel" || decision === "finishLater") return resolve();
			return queue.enqueue({ key: "resolveRecovery", execute: resolve });
		},
	};
	return new Proxy(storage, {
		get(target, property) {
			const owner = Object.hasOwn(methods, property) ? methods : target;
			const value: unknown = Reflect.get(owner, property, owner);
			return typeof value === "function"
				? (...args: unknown[]) =>
						Reflect.apply(value as (...args: unknown[]) => unknown, owner, args)
				: value;
		},
	});
}
