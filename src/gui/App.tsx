import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AppFeedback } from "./AppFeedback";
import { AppGameSession } from "./AppGameSession";
import { AppHomeScreen } from "./AppHomeScreen";
import type { AppProps, AppScreen } from "./appTypes";
import { useAppEnvironment } from "./useAppEnvironment";
import { useAppExit } from "./useAppExit";
import { useAppLoadProblems } from "./useAppLoadProblems";
import { useAppLocale } from "./useAppLocale";
import { useAppSettings } from "./useAppSettings";
import { useSaveGameOnExit } from "./useSaveGameOnExit";

import "./app.css";
import { AppearanceService } from "../application/appearanceService";
import { defaultAppSettings } from "../application/appSettings";
import type {
	LoadedGameDocument,
	StoredGameReference,
} from "../application/gameUseCases";
import { MotionPreferenceService } from "../application/motionPreferenceService";
import {
	createGuiErrorPresentation,
	type GuiErrorPresentation,
} from "./applicationFailurePresentation";
import { useBackHandler } from "./backNavigation";
import { LoadGameScreen } from "./LoadGameScreen";
import { NewGameScreen } from "./NewGameScreen";
import { ScenarioLibrary } from "./ScenarioLibrary";
import { SettingsScreen } from "./SettingsScreen";

export type { AppProps } from "./appTypes";

const homeMenuDestinations: Partial<
	Record<AppScreen, { targetId: string; buttonId: string }>
> = {
	newGame: { targetId: "new-game-title", buttonId: "home-newGame" },
	loadGame: { targetId: "load-game-title", buttonId: "home-loadGame" },
	scenarios: { targetId: "library-title", buttonId: "home-scenarios" },
	settings: { targetId: "settings-title", buttonId: "home-settings" },
	game: { targetId: "current-game-screen", buttonId: "home-continue" },
};

export function App({
	currentGameName,
	currentGameId,
	onContinueGame,
	initialSettings = defaultAppSettings,
	initialError,
	settingsService,
	gameUseCases,
	libraryUseCases,
	ruleSetExportService,
	imageResourceService,
	appearanceService: providedAppearanceService,
	motionPreferenceService: providedMotionPreferenceService,
	applicationLifecycle,
	persistenceActivity,
	hapticFeedback,
	screenOrientation,
	screenWakeLock,
}: AppProps) {
	const libraryBrowseService = libraryUseCases?.browse;
	const gamePreparationService = gameUseCases?.preparation;
	const gameSessionService = gameUseCases?.session;
	const gamePersistenceService = gameUseCases?.persistence;
	const scenarioEditorFactory = gameUseCases?.editor ?? libraryUseCases?.editor;
	const waitForAccessibilityWindow = useMemo(
		() =>
			applicationLifecycle?.waitForAccessibilityWindow?.bind(
				applicationLifecycle,
			),
		[applicationLifecycle],
	);
	const [localAppearanceService] = useState(
		() => new AppearanceService(undefined, initialSettings.theme),
	);
	const appearanceService = providedAppearanceService ?? localAppearanceService;
	const [localMotionPreferenceService] = useState(
		() => new MotionPreferenceService(undefined, initialSettings.reduceMotion),
	);
	const motionPreferenceService =
		providedMotionPreferenceService ?? localMotionPreferenceService;
	const [screen, setScreen] = useState<AppScreen>("home");
	const previousScreenRef = useRef<AppScreen>(screen);
	const homeMenuButtonIdRef = useRef<string>(undefined);
	useEffect(() => {
		if (screen !== "loadGame") return;
		return () => gamePersistenceService?.releaseGameLoadCache();
	}, [screen, gamePersistenceService]);
	const [settings, setSettings] = useState(initialSettings);
	const [applicationError, setApplicationError] = useState<
		GuiErrorPresentation | undefined
	>(initialError ? { message: initialError } : undefined);
	const { contentLanguage, t } = useAppLocale({
		language: settings.language,
		settingsService,
		setApplicationError,
	});
	const [loadedGame, setLoadedGame] = useState<LoadedGameDocument>();
	const [latestStoredGame, setLatestStoredGame] =
		useState<StoredGameReference>();
	const [savedOnExit, setSavedOnExit] = useState(false);
	const [newGameSelection, setNewGameSelection] = useState<{
		type: "ruleSet" | "template";
		id: string;
	}>();
	const [newGameOrigin, setNewGameOrigin] = useState<"home" | "scenarios">(
		"home",
	);
	const isBrowseScreen =
		screen === "newGame" || screen === "loadGame" || screen === "scenarios";
	const wasBrowseScreenRef = useRef(isBrowseScreen);
	const effectiveCurrentGameName =
		loadedGame?.displayName ??
		currentGameName ??
		(latestStoredGame ? t("home.latestSave") : undefined);
	const continueGameId =
		loadedGame?.storageKey ??
		loadedGame?.id ??
		currentGameId ??
		latestStoredGame?.storageKey;
	const hasCurrentGame = effectiveCurrentGameName !== undefined;
	const reportApplicationError = (context: string, error: unknown) => {
		const presentation = createGuiErrorPresentation(error, t);
		setApplicationError({
			...presentation,
			message: `${context} ${presentation.message}`,
		});
	};
	const runDomainAction = <Result,>(
		context: string,
		action: () => Result,
	): Result | undefined => {
		try {
			setApplicationError(undefined);
			return action();
		} catch (error) {
			reportApplicationError(context, error);
			return undefined;
		}
	};
	const settingsWorkflow = useAppSettings({
		screen,
		setScreen,
		settings,
		setSettings,
		settingsService,
		appearanceService,
		hapticFeedback,
		t,
		runDomainAction,
	});
	const {
		settingsReturnScreen,
		updateSettings,
		openSettings,
		closeSettings,
		goHome,
	} = settingsWorkflow;
	const saveOnExit = useSaveGameOnExit({
		persistence: gamePersistenceService,
		goHome,
		returnToGame: () => setScreen("game"),
		releaseGame: async () => {
			const lastSavedGame = await gamePersistenceService
				?.findLatestStoredGame()
				.catch(() => undefined);
			setLatestStoredGame(lastSavedGame);
			gameSessionService?.clearLoadedGame();
			setLoadedGame(undefined);
		},
		acceptSavedGame: (saved) => {
			if (gameSessionService?.isLoadedGameDirty()) {
				setLoadedGame(saved);
				return false;
			}
			setLatestStoredGame(
				saved.storageKey === null
					? undefined
					: { id: saved.id, storageKey: saved.storageKey },
			);
			gameSessionService?.clearLoadedGame();
			setLoadedGame(undefined);
			setSavedOnExit(true);
			return true;
		},
	});
	useEffect(() => {
		const previousScreen = previousScreenRef.current;
		previousScreenRef.current = screen;

		if (previousScreen === "home" && screen !== "home") {
			setSavedOnExit(false);
			const destination = homeMenuDestinations[screen];
			if (destination) {
				homeMenuButtonIdRef.current = destination.buttonId;
				document.getElementById(destination.targetId)?.focus();
			}
		}
		if (previousScreen !== screen) {
			if (screen === "game") {
				if (previousScreen === "loadGame" || previousScreen === "newGame")
					document.getElementById("current-game-screen")?.focus();
				else if (
					previousScreen === "gameEditor" ||
					previousScreen === "settings" ||
					previousScreen === "roleDistribution" ||
					previousScreen === "rolesForShowing"
				)
					document.getElementById("game-menu-open")?.focus();
			} else if (previousScreen === "game" && screen === "settings") {
				document.getElementById("settings-title")?.focus();
			} else if (previousScreen === "scenarios" && screen === "newGame") {
				document.getElementById("new-game-title")?.focus();
			}
		}

		const buttonId = savedOnExit
			? "home-continue"
			: homeMenuButtonIdRef.current;
		if (screen !== "home" || (!buttonId && !saveOnExit.active)) return;
		const focusHomeEntry = () => {
			const title = document.getElementById("app-title");
			if (
				document.activeElement !== document.body &&
				document.activeElement !== title
			)
				return;
			const button = buttonId ? document.getElementById(buttonId) : null;
			if (button instanceof HTMLButtonElement && !button.disabled)
				button.focus();
			else title?.focus();
		};
		// Keep the return target until the home menu becomes available again.
		if (!saveOnExit.active) homeMenuButtonIdRef.current = undefined;
		if (savedOnExit) {
			// Let the enabled button reach the accessibility tree before focusing it.
			const frame = requestAnimationFrame(focusHomeEntry);
			return () => cancelAnimationFrame(frame);
		}
		focusHomeEntry();
	}, [screen, saveOnExit.active, savedOnExit]);
	const environment = useAppEnvironment({
		screen,
		loadedGame,
		settingsReturnScreen,
		settings,
		appearanceService,
		motionPreferenceService,
		imageResourceService,
		applicationLifecycle,
		persistenceActivity,
		hapticFeedback,
		screenOrientation,
		screenWakeLock,
	});
	const {
		foreground,
		audio,
		resolvedTheme,
		reduceMotion,
		activeWriteCount,
		homeBackgroundSource,
		gameBoardBackgroundSource,
		triggerHapticFeedback,
	} = environment;
	const loadProblems = useAppLoadProblems({
		screen,
		persistenceActivity,
		gameUseCases,
		libraryUseCases,
		t,
		reportApplicationError,
		setApplicationError,
	});
	const renderWithApplicationError = (content: ReactNode) => (
		<AppFeedback
			applicationError={applicationError}
			setApplicationError={setApplicationError}
			contentLanguage={contentLanguage}
			settingsWorkflow={settingsWorkflow}
			loadProblems={loadProblems}
		>
			{content}
		</AppFeedback>
	);

	useEffect(() => {
		let active = true;
		if (
			screen !== "home" ||
			currentGameId ||
			!gamePersistenceService ||
			saveOnExit.active
		)
			return;
		void gamePersistenceService
			.findLatestStoredGame()
			.then((game) => {
				if (active) setLatestStoredGame(game);
			})
			.catch(() => {
				if (active) setLatestStoredGame(undefined);
			});
		return () => {
			active = false;
		};
	}, [screen, currentGameId, gamePersistenceService, saveOnExit.active]);

	useEffect(() => {
		if (wasBrowseScreenRef.current && !isBrowseScreen) {
			gamePersistenceService?.clearBrowseCache();
		}
		wasBrowseScreenRef.current = isBrowseScreen;
	}, [gamePersistenceService, isBrowseScreen]);

	const exitWorkflow = useAppExit({ applicationLifecycle, activeWriteCount });
	const {
		isBrowserExited,
		setIsBrowserExited,
		isAppExitDialogOpen,
		openAppExitDialog,
		attemptExitApplication,
	} = exitWorkflow;
	useBackHandler(
		() => {
			if (saveOnExit.active) return;
			if (isAppExitDialogOpen) {
				attemptExitApplication();
				return;
			}
			if (screen === "home") openAppExitDialog();
			else if (screen === "settings") closeSettings();
			else if (
				screen === "gameEditor" ||
				screen === "roleDistribution" ||
				screen === "rolesForShowing"
			)
				setScreen("game");
			else goHome();
		},
		true,
		0,
	);

	if (isBrowserExited) {
		return (
			<main className="app-shell form-shell">
				<section className="form-screen empty-state">
					<h1>{t("app.exited")}</h1>
					<button type="button" onClick={() => setIsBrowserExited(false)}>
						{t("app.restart")}
					</button>
				</section>
			</main>
		);
	}
	const loadGame = async (gameId: string): Promise<void> => {
		if (!gamePersistenceService) return;
		const game = await gamePersistenceService.loadGame(gameId);
		setLoadedGame(game);
		setScreen("game");
	};
	const continueGame = async (): Promise<void> => {
		if (saveOnExit.active) return;
		setApplicationError(undefined);
		if (loadedGame) {
			setScreen("game");
			return;
		}
		if (continueGameId && gamePersistenceService) {
			try {
				await loadGame(continueGameId);
			} catch (error) {
				reportApplicationError(t("appError.continueLastGame"), error);
			}
			return;
		}
		runDomainAction(t("appError.continueGame"), () => onContinueGame?.());
	};
	const settingsScreen = (
		<SettingsScreen
			settings={settings}
			translationLanguage={contentLanguage}
			onSettingsChange={updateSettings}
			onBack={closeSettings}
			libraryBackupService={libraryUseCases?.backup}
			canShare={applicationLifecycle?.isNativePlatform() ?? false}
		/>
	);
	const newGameScreen =
		screen === "newGame" ? (
			<NewGameScreen
				language={contentLanguage}
				onBack={() => {
					if (newGameOrigin === "scenarios") setScreen("scenarios");
					else goHome();
				}}
				gamePreparationService={gamePreparationService}
				gamePersistenceService={gamePersistenceService}
				libraryBrowseService={libraryBrowseService}
				initialSelection={newGameSelection}
				initialSelectionIsExplicit={newGameOrigin === "scenarios"}
				onSelectionChange={setNewGameSelection}
				onGamePrepared={(game) => {
					const prepared = runDomainAction(
						t("appError.openPreparedGame"),
						() =>
							gameSessionService
								? gameSessionService.setPreparedGame(game)
								: {
										storageKey: null,
										id: game.id,
										name: game.name,
										displayName: game.name,
										document: game,
									},
					);
					if (!prepared) return;
					setLoadedGame(prepared);
					setNewGameOrigin("home");
					setScreen("game");
				}}
			/>
		) : null;
	if (screen === "newGame" && newGameOrigin === "home")
		return renderWithApplicationError(newGameScreen);
	if (
		loadedGame &&
		(screen === "game" ||
			screen === "gameEditor" ||
			screen === "roleDistribution" ||
			(screen === "rolesForShowing" && Boolean(gameSessionService)) ||
			(screen === "settings" && settingsReturnScreen === "game"))
	) {
		return renderWithApplicationError(
			<AppGameSession
				setScreen={setScreen}
				screen={screen}
				loadedGame={loadedGame}
				setLoadedGame={setLoadedGame}
				settings={settings}
				settingsScreen={settingsScreen}
				foreground={foreground}
				audio={audio}
				contentLanguage={contentLanguage}
				resolvedTheme={resolvedTheme}
				reduceMotion={reduceMotion}
				gameBoardBackgroundSource={gameBoardBackgroundSource}
				goHome={goHome}
				onSaveAndExit={gamePersistenceService ? saveOnExit.start : undefined}
				gameSessionService={gameSessionService}
				gamePersistenceService={gamePersistenceService}
				runDomainAction={runDomainAction}
				scenarioEditorFactory={scenarioEditorFactory}
				openSettings={openSettings}
				triggerHapticFeedback={triggerHapticFeedback}
			/>,
		);
	}
	if (screen === "loadGame") {
		return renderWithApplicationError(
			<LoadGameScreen
				language={contentLanguage}
				gamePersistenceService={gamePersistenceService}
				gameSessionService={gameSessionService}
				onLoadGame={loadGame}
				onBack={goHome}
				currentGameStorageKey={loadedGame?.storageKey ?? undefined}
				onLoadedGameChanged={setLoadedGame}
				canShare={applicationLifecycle?.isNativePlatform() ?? false}
				waitForAccessibilityWindow={waitForAccessibilityWindow}
			/>,
		);
	}
	if (
		screen === "scenarios" ||
		(screen === "newGame" && newGameOrigin === "scenarios")
	) {
		const isScenarioLibraryActive = screen === "scenarios";
		return renderWithApplicationError(
			<>
				<div
					hidden={!isScenarioLibraryActive}
					inert={!isScenarioLibraryActive}
					aria-hidden={isScenarioLibraryActive ? undefined : true}
				>
					<ScenarioLibrary
						active={isScenarioLibraryActive}
						editorFactory={scenarioEditorFactory}
						language={contentLanguage}
						onBack={goHome}
						libraryBrowseService={libraryBrowseService}
						scenarioImportService={libraryUseCases?.import}
						scenarioManagementService={libraryUseCases?.management}
						ruleSetExportService={ruleSetExportService}
						gamePersistenceService={gamePersistenceService}
						onStartScenario={(type, sourceKey) => {
							setNewGameSelection({ type, id: sourceKey });
							setNewGameOrigin("scenarios");
							setScreen("newGame");
						}}
						canShare={applicationLifecycle?.isNativePlatform() ?? false}
						waitForAccessibilityWindow={waitForAccessibilityWindow}
					/>
				</div>
				{newGameScreen}
			</>,
		);
	}
	if (screen === "settings") {
		return renderWithApplicationError(settingsScreen);
	}

	return renderWithApplicationError(
		<AppHomeScreen
			homeBackgroundSource={homeBackgroundSource}
			hasCurrentGame={hasCurrentGame}
			effectiveCurrentGameName={effectiveCurrentGameName}
			continueGame={continueGame}
			contentLanguage={contentLanguage}
			activeWriteCount={activeWriteCount}
			exitWorkflow={exitWorkflow}
			saveOnExit={saveOnExit}
			savedOnExit={savedOnExit}
			onSelectScreen={(selectedScreen) => {
				if (saveOnExit.active) return;
				if (selectedScreen === "newGame") {
					setNewGameOrigin("home");
					setScreen("newGame");
				}
				if (selectedScreen === "loadGame") setScreen("loadGame");
				if (selectedScreen === "scenarios") setScreen("scenarios");
				if (selectedScreen === "settings") openSettings("home");
			}}
		/>,
	);
}
