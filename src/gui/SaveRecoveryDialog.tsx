import type { GuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";

export type SaveRecoveryReason = "targetExists" | "diskFull" | "writeFailure";
export type SaveRecoveryDecision =
	| "overwrite"
	| "keepBoth"
	| "cancel"
	| "retry"
	| "finishLater";

export function SaveRecoveryDialog({
	t,
	reason,
	error,
	busy,
	allowOverwrite = true,
	retryOrCancelOnly = false,
	keepBothLabel,
	onClose,
	onDecision,
}: {
	t: GuiTranslator;
	reason: SaveRecoveryReason;
	error?: string;
	busy: boolean;
	allowOverwrite?: boolean;
	retryOrCancelOnly?: boolean;
	keepBothLabel?: string;
	onClose: () => void;
	onDecision: (decision: SaveRecoveryDecision) => void;
}) {
	const collision = reason === "targetExists" && !retryOrCancelOnly;
	return (
		<ModalDialog
			open
			onClose={onClose}
			className="action-sheet"
			role="alertdialog"
			labelledBy="save-recovery-title"
		>
			<h2 id="save-recovery-title">{t("game.saveFailedTitle")}</h2>
			<p>
				{reason === "targetExists"
					? t("game.targetExists")
					: reason === "diskFull"
						? t("error.diskFull")
						: t("game.saveRecoveryQuestion")}
			</p>
			<div className="exit-dialog-actions">
				{!collision || allowOverwrite ? (
					<button
						type="button"
						data-modal-initial-focus
						disabled={busy}
						onClick={() => onDecision(collision ? "overwrite" : "retry")}
					>
						{t(collision ? "common.overwrite" : "common.retry")}
					</button>
				) : null}
				<button
					type="button"
					disabled={busy}
					onClick={() => onDecision("cancel")}
				>
					{t("common.cancel")}
				</button>
				{!retryOrCancelOnly ? (
					<button
						type="button"
						data-modal-initial-focus={
							collision && !allowOverwrite ? true : undefined
						}
						disabled={busy}
						onClick={() => onDecision(collision ? "keepBoth" : "finishLater")}
					>
						{collision
							? (keepBothLabel ?? t("common.keepBoth"))
							: t("game.decideLater")}
					</button>
				) : null}
			</div>
			{error ? (
				<p className="load-error" role="alert">
					{error}
				</p>
			) : null}
		</ModalDialog>
	);
}
