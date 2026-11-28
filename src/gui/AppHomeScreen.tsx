import type { CSSProperties } from "react";
import { guiErrorText } from "./applicationFailurePresentation";
import type { GuiTranslationKey } from "./i18n/de";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import type { AppExitWorkflow } from "./useAppExit";
import type { useSaveGameOnExit } from "./useSaveGameOnExit";

const menuItems = [
	{ key: "home.newGame", screen: "newGame" },
	{ key: "home.loadGame", screen: "loadGame" },
	{ key: "home.manageScenarios", screen: "scenarios" },
	{ key: "home.settings", screen: "settings" },
] as const satisfies ReadonlyArray<{
	key: GuiTranslationKey;
	screen: "newGame" | "loadGame" | "scenarios" | "settings";
}>;

export function AppHomeScreen({
	homeBackgroundSource,
	hasCurrentGame,
	effectiveCurrentGameName,
	continueGame,
	contentLanguage,
	activeWriteCount,
	exitWorkflow,
	saveOnExit,
	savedOnExit,
	onSelectScreen,
}: {
	homeBackgroundSource?: string;
	hasCurrentGame: boolean;
	effectiveCurrentGameName?: string;
	continueGame: () => Promise<void>;
	contentLanguage: string;
	activeWriteCount: number;
	exitWorkflow: AppExitWorkflow;
	saveOnExit: ReturnType<typeof useSaveGameOnExit>;
	savedOnExit: boolean;
	onSelectScreen: (
		screen: "newGame" | "loadGame" | "scenarios" | "settings",
	) => void;
}) {
	const t = createGuiTranslator(contentLanguage);
	const {
		isAppExitDialogOpen,
		setIsAppExitDialogOpen,
		canExitApplication,
		isExitGracePeriodExpired,
		attemptExitApplication,
		openAppExitDialog,
	} = exitWorkflow;
	const failure = saveOnExit.failure;
	const saveStatus = saveOnExit.busy
		? t("common.saving")
		: savedOnExit
			? t("scenarios.changesSaved")
			: "";
	return (
		<main
			className={`app-shell${homeBackgroundSource ? " home-shell--with-background" : ""}`}
			style={
				homeBackgroundSource
					? ({
							"--home-background-image": `url("${homeBackgroundSource.replaceAll('"', "%22")}")`,
						} as CSSProperties)
					: undefined
			}
		>
			<section className="home-screen" aria-labelledby="app-title">
				<header className="app-header">
					<p className="eyebrow">{t("home.eyebrow")}</p>
					<h1 id="app-title" tabIndex={-1}>
						Social Deduction
					</h1>
				</header>

				<nav className="main-menu" aria-label={t("home.mainMenu")}>
					<button
						id="home-continue"
						data-testid="home-continue"
						type="button"
						className={`menu-button interactive-surface menu-button--continue${
							!hasCurrentGame || saveOnExit.active ? " button-disabled" : ""
						}`}
						disabled={!hasCurrentGame || saveOnExit.active}
						onClick={() => void continueGame()}
					>
						<span>{t("home.continueGame")}</span>
						<small>{effectiveCurrentGameName ?? t("home.noCurrentGame")}</small>
					</button>

					{menuItems.map((item) => (
						<button
							id={`home-${item.screen}`}
							type="button"
							data-testid={`home-${item.screen}`}
							className={`menu-button interactive-surface${
								item.screen === "newGame" && !hasCurrentGame
									? " menu-button--primary"
									: ""
							}`}
							key={item.key}
							disabled={saveOnExit.active}
							onClick={() => onSelectScreen(item.screen)}
						>
							{t(item.key)}
						</button>
					))}
					<button
						type="button"
						className="text-button main-menu__exit"
						onClick={openAppExitDialog}
						disabled={saveOnExit.active}
					>
						{t("home.exitApp")}
					</button>
				</nav>
				<p className={saveStatus ? undefined : "visually-hidden"} role="status">
					{saveStatus}
				</p>
			</section>
			{failure ? (
				<ModalDialog
					open
					onClose={saveOnExit.returnToGame}
					role="alertdialog"
					labelledBy="game-exit-save-failed-title"
					className="action-sheet"
				>
					<h2 id="game-exit-save-failed-title">{t("game.saveFailedTitle")}</h2>
					<p className="load-error">{guiErrorText(failure.error, t)}</p>
					<div className="exit-dialog-actions">
						{failure.targetExists && failure.commandId ? (
							<>
								<button
									type="button"
									data-modal-initial-focus
									onClick={() => saveOnExit.retry("keepBoth")}
								>
									{t("common.keepBoth")}
								</button>
								<button
									type="button"
									onClick={() => saveOnExit.retry("overwrite")}
								>
									{t("common.overwrite")}
								</button>
							</>
						) : (
							<button
								type="button"
								data-modal-initial-focus
								onClick={() => saveOnExit.retry()}
							>
								{t("common.retry")}
							</button>
						)}
						<button type="button" onClick={saveOnExit.returnToGame}>
							{t("game.backToGame")}
						</button>
						<button
							type="button"
							className="danger-action game-exit-discard"
							onClick={saveOnExit.discard}
						>
							{t("game.exitWithoutSaving")}
						</button>
					</div>
				</ModalDialog>
			) : null}
			{isAppExitDialogOpen ? (
				<ModalDialog
					open
					onClose={() => setIsAppExitDialogOpen(false)}
					onBack={attemptExitApplication}
					role="alertdialog"
					labelledBy="app-exit-title"
					className="app-exit-dialog"
				>
					<h2 id="app-exit-title">{t("home.exitQuestion")}</h2>
					{activeWriteCount > 0 ? (
						<p>{t("home.activeWrites", { count: activeWriteCount })}</p>
					) : null}
					<div className="exit-dialog-actions">
						<button
							type="button"
							disabled={!canExitApplication}
							className={!canExitApplication ? "button-disabled" : undefined}
							onClick={attemptExitApplication}
						>
							{t(
								activeWriteCount > 0 && isExitGracePeriodExpired
									? "home.exitAnyway"
									: "home.exitConfirm",
							)}
						</button>
						<button
							type="button"
							data-modal-initial-focus
							onClick={() => setIsAppExitDialogOpen(false)}
						>
							{t("common.cancel")}
						</button>
					</div>
				</ModalDialog>
			) : null}
		</main>
	);
}
