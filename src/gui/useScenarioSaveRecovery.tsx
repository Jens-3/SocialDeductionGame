import { useRef, useState } from "react";
import { ApplicationOperationError } from "../application/applicationError";
import type { ScenarioManagementService } from "../application/libraryUseCases";
import { isObjectSaveInterruptedError } from "../application/storageRecovery";
import { guiErrorText } from "./applicationFailurePresentation";
import type { GuiTranslator } from "./i18n/translate";
import {
	SaveRecoveryDialog,
	type SaveRecoveryReason,
} from "./SaveRecoveryDialog";

export function useScenarioSaveRecovery(
	service: ScenarioManagementService | undefined,
	t: GuiTranslator,
) {
	const [pending, setPending] = useState<{
		commandId: string;
		reason: SaveRecoveryReason;
		complete: (saved: boolean) => void;
		fail: (error: unknown) => void;
	}>();
	const [error, setError] = useState<string>();
	const [busy, setBusy] = useState(false);
	const [saving, setSaving] = useState(false);
	const activeSaveRef = useRef(false);
	const resolvingRef = useRef(false);

	const save = async (write: () => Promise<void>): Promise<boolean> => {
		if (!service || activeSaveRef.current) return false;
		activeSaveRef.current = true;
		setSaving(true);
		setError(undefined);
		try {
			await write();
			return true;
		} catch (cause) {
			if (!isObjectSaveInterruptedError(cause) || !cause.commandId) throw cause;
			const { commandId, reason } = cause;
			return await new Promise<boolean>((complete, fail) => {
				setPending({ commandId, reason, complete, fail });
			});
		} finally {
			activeSaveRef.current = false;
			setSaving(false);
		}
	};

	const resolve = async (decision: "retry" | "cancel") => {
		if (!pending || !service || resolvingRef.current) return;
		resolvingRef.current = true;
		setBusy(true);
		setError(undefined);
		try {
			const result = await service.continueScenarioSave(
				pending.commandId,
				decision,
			);
			setPending(undefined);
			pending.complete(result.status === "saved");
		} catch (cause) {
			if (
				cause instanceof ApplicationOperationError &&
				cause.reason === "decisionExpired"
			) {
				setPending(undefined);
				pending.fail(cause);
				return;
			}
			if (isObjectSaveInterruptedError(cause) && cause.commandId)
				setPending({
					...pending,
					commandId: cause.commandId,
					reason: cause.reason,
				});
			setError(guiErrorText(cause, t));
		} finally {
			resolvingRef.current = false;
			setBusy(false);
		}
	};

	return {
		save,
		saving,
		dialog: pending ? (
			<SaveRecoveryDialog
				t={t}
				reason={pending.reason}
				error={error}
				busy={busy}
				retryOrCancelOnly
				onClose={() => void resolve("cancel")}
				onDecision={(decision) => {
					if (decision === "retry" || decision === "cancel")
						void resolve(decision);
				}}
			/>
		) : null,
	};
}
