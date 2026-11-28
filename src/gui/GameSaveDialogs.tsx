import { sanitizeText } from "../shared/textSanitizer";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { SaveRecoveryDialog } from "./SaveRecoveryDialog";
import type { GameSaveWorkflow } from "./useGameSaveWorkflow";

export function GameSaveDialogs({
	workflow,
	restored,
	onExit,
	onSaveAndExit,
	language,
}: {
	workflow: GameSaveWorkflow;
	restored?: boolean;
	onExit: () => void;
	onSaveAndExit?: () => void;
	language: string;
}) {
	const t = createGuiTranslator(language);
	const {
		isExitDialogOpen,
		setIsExitDialogOpen,
		saveAsMode,
		setSaveAsMode,
		saveAsName,
		setSaveAsName,
		isSavingAs,
		isSaving,
		saveError,
		isSaveRecoveryOpen,
		saveRecoveryReason,
		isResolvingRecovery,
		saveGame,
		saveGameAs,
		resolveStorageCollision,
		finishSaveRecoveryLater,
	} = workflow;
	const saveInProgress = isSaving || isSavingAs;
	const saveAndExit =
		onSaveAndExit ?? (() => void saveGame().then((saved) => saved && onExit()));
	return (
		<>
			{saveAsMode ? (
				<ModalDialog
					open
					onClose={() => setSaveAsMode(undefined)}
					className="action-sheet"
					labelledBy="game-save-as-title"
				>
					<header>
						<h2 id="game-save-as-title">
							{t(
								saveAsMode === "game"
									? "game.menu.saveAs"
									: "game.menu.saveAsTemplate",
							)}
						</h2>
						<button
							type="button"
							className="sheet-close-button"
							aria-label={t("common.close")}
							onClick={() => setSaveAsMode(undefined)}
						>
							×
						</button>
					</header>
					<form
						className="scenario-card-action-form"
						onSubmit={(event) => {
							event.preventDefault();
							void saveGameAs();
						}}
					>
						<label>
							{t("common.name")}
							<input
								dir="auto"
								data-modal-initial-focus
								required
								value={saveAsName}
								disabled={isSavingAs}
								onChange={(event) =>
									setSaveAsName(sanitizeText(event.target.value))
								}
							/>
						</label>
						{saveError ? <p className="load-error">{saveError}</p> : null}
						<div>
							<button type="button" onClick={() => setSaveAsMode(undefined)}>
								{t(isSavingAs ? "common.close" : "common.cancel")}
							</button>
							<button type="submit" disabled={isSavingAs}>
								{t(isSavingAs ? "common.saving" : "common.save")}
							</button>
						</div>
					</form>
				</ModalDialog>
			) : null}
			{isExitDialogOpen ? (
				<ModalDialog
					open
					onClose={() => setIsExitDialogOpen(false)}
					onBack={() => {
						if (saveInProgress) return;
						if (restored) setIsExitDialogOpen(false);
						else saveAndExit();
					}}
					className="action-sheet"
					role="alertdialog"
					labelledBy="unsaved-title"
				>
					<h2 id="unsaved-title">{t("game.unsavedTitle")}</h2>
					<div className="exit-dialog-actions">
						<button
							type="button"
							className={
								restored || saveInProgress ? "button-disabled" : undefined
							}
							disabled={restored || saveInProgress}
							onClick={saveAndExit}
						>
							{t("game.saveAndExit")}
						</button>
						<button
							type="button"
							className="danger-action"
							onClick={onExit}
							disabled={saveInProgress}
						>
							{t("game.exitWithoutSaving")}
						</button>
						<button
							type="button"
							data-modal-initial-focus
							onClick={() => setIsExitDialogOpen(false)}
						>
							{t("common.cancel")}
						</button>
					</div>
					{saveError ? <p className="load-error">{saveError}</p> : null}
				</ModalDialog>
			) : null}
			{isSaveRecoveryOpen ? (
				<SaveRecoveryDialog
					t={t}
					reason={saveRecoveryReason}
					error={saveError}
					busy={isResolvingRecovery}
					onClose={() => void finishSaveRecoveryLater()}
					onDecision={(decision) => void resolveStorageCollision(decision)}
				/>
			) : null}
		</>
	);
}
