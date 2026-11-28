import type { Dispatch, ReactNode, SetStateAction } from "react";
import { AppLoadProblemDialogs } from "./AppLoadProblemDialogs";
import type { GuiErrorPresentation } from "./applicationFailurePresentation";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { TechnicalErrorDetails } from "./TechnicalErrorDetails";
import type { AppLoadProblems } from "./useAppLoadProblems";
import type { AppSettingsWorkflow } from "./useAppSettings";
export function AppFeedback({
	children,
	applicationError,
	setApplicationError,
	contentLanguage,
	settingsWorkflow,
	loadProblems,
}: {
	children: ReactNode;
	applicationError?: GuiErrorPresentation;
	setApplicationError: Dispatch<
		SetStateAction<GuiErrorPresentation | undefined>
	>;
	contentLanguage: string;
	settingsWorkflow: AppSettingsWorkflow;
	loadProblems: AppLoadProblems;
}) {
	const t = createGuiTranslator(contentLanguage);
	const {
		isSettingsSaveDialogOpen,
		settingsSaveError,
		isSavingSettings,
		retrySavingSettings,
		cancelSavingSettings,
	} = settingsWorkflow;
	return (
		<>
			{applicationError ? (
				<div className="application-error-banner" role="alert">
					<div>
						<span>{applicationError.message}</span>
						{applicationError.technicalDetails ? (
							<TechnicalErrorDetails
								details={applicationError.technicalDetails}
								language={contentLanguage}
							/>
						) : null}
					</div>
					<button
						type="button"
						aria-label={t("app.closeError")}
						onClick={() => setApplicationError(undefined)}
					>
						×
					</button>
				</div>
			) : null}
			{children}
			{isSettingsSaveDialogOpen ? (
				<ModalDialog
					open
					onClose={cancelSavingSettings}
					onBack={cancelSavingSettings}
					role="alertdialog"
					labelledBy="settings-save-failed-title"
					className="app-exit-dialog"
				>
					<h2 id="settings-save-failed-title">
						{t("settings.saveFailedTitle")}
					</h2>
					<p>{t("settings.saveFailedQuestion")}</p>
					{settingsSaveError ? (
						<p className="load-error" role="alert">
							{settingsSaveError}
						</p>
					) : null}
					<div className="exit-dialog-actions">
						<button
							type="button"
							disabled={isSavingSettings}
							className={isSavingSettings ? "button-disabled" : undefined}
							onClick={() => void retrySavingSettings()}
						>
							{isSavingSettings ? t("common.saving") : t("common.retry")}
						</button>
						<button
							type="button"
							data-modal-initial-focus
							disabled={isSavingSettings}
							onClick={cancelSavingSettings}
						>
							{t("common.cancel")}
						</button>
					</div>
				</ModalDialog>
			) : null}
			<AppLoadProblemDialogs recovery={loadProblems} t={t} />
		</>
	);
}
