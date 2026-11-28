import type { GuiTranslator } from "./i18n/translate";
import {
	LibraryLoadProblemDialog,
	LibraryRepairReportDialog,
	ObjectReadProblemDialog,
	WriteRecoveryDialog,
} from "./LoadProblemDialogs";
import { SaveRecoveryDialog } from "./SaveRecoveryDialog";
import type { AppLoadProblems } from "./useAppLoadProblems";
export function AppLoadProblemDialogs({
	recovery,
	t,
}: {
	recovery: AppLoadProblems;
	t: GuiTranslator;
}) {
	const {
		libraryRepairReport,
		setLibraryRepairReport,
		activeLoadProblem,
		activeProblemIdentity,
		queuedLoadProblems,
		activeProblemGroupSize,
		resolveWriteRecovery,
		exportFailedWrite,
		deferWriteRecovery,
		isResolvingObjectReadProblem,
		objectReadProblemError,
		resolveObjectReadProblem,
		isResolvingLibraryProblem,
		libraryProblemError,
		resolveLibraryProblem,
	} = recovery;
	return (
		<>
			{libraryRepairReport ? (
				<LibraryRepairReportDialog
					report={libraryRepairReport}
					t={t}
					onClose={() => setLibraryRepairReport(undefined)}
				/>
			) : activeLoadProblem?.queueType === "write" &&
				activeLoadProblem.value.pendingSaveReason ? (
				<SaveRecoveryDialog
					t={t}
					reason={activeLoadProblem.value.pendingSaveReason}
					busy={false}
					retryOrCancelOnly
					onClose={() =>
						resolveWriteRecovery(activeLoadProblem.value, "keepOld")
					}
					onDecision={(decision) =>
						resolveWriteRecovery(
							activeLoadProblem.value,
							decision === "retry" ? "keepNew" : "keepOld",
						)
					}
				/>
			) : activeLoadProblem?.queueType === "write" ? (
				<WriteRecoveryDialog
					key={activeProblemIdentity}
					t={t}
					recovery={activeLoadProblem.value}
					remainingCount={queuedLoadProblems.length}
					matchingCount={activeProblemGroupSize}
					onResolve={(resolution, remember) =>
						void resolveWriteRecovery(
							activeLoadProblem.value,
							resolution,
							remember,
						)
					}
					onExport={() => void exportFailedWrite(activeLoadProblem.value)}
					onLater={(remember) =>
						void deferWriteRecovery(activeLoadProblem.value, remember)
					}
				/>
			) : activeLoadProblem?.queueType === "object" ? (
				<ObjectReadProblemDialog
					key={activeProblemIdentity}
					t={t}
					problem={activeLoadProblem.value}
					busy={isResolvingObjectReadProblem}
					error={objectReadProblemError}
					remainingCount={queuedLoadProblems.length}
					matchingCount={activeProblemGroupSize}
					onResolve={(action, remember) =>
						void resolveObjectReadProblem(
							activeLoadProblem.value,
							action,
							remember,
						)
					}
				/>
			) : activeLoadProblem?.queueType === "library" ? (
				<LibraryLoadProblemDialog
					key={activeProblemIdentity}
					t={t}
					problem={activeLoadProblem.value}
					busy={isResolvingLibraryProblem}
					error={libraryProblemError}
					remainingCount={queuedLoadProblems.length}
					matchingCount={activeProblemGroupSize}
					onResolve={(action, remember) =>
						void resolveLibraryProblem(action, remember)
					}
					onExport={() => void resolveLibraryProblem("export")}
				/>
			) : null}
		</>
	);
}
