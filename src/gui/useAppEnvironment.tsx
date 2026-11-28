import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { AppearanceService } from "../application/appearanceService";
import type { AppSettings } from "../application/appSettings";
import { createGameTimePresentation } from "../application/gameScreenPresentation";
import type { LoadedGameDocument } from "../application/gameUseCases";
import type { MotionPreferenceService } from "../application/motionPreferenceService";
import type { HapticFeedbackKind } from "../application/ports/hapticFeedbackPort";
import type { AppProps, AppScreen } from "./appTypes";
import { useGameAudio } from "./useGameAudio";

export function useAppEnvironment({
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
}: Pick<
	AppProps,
	| "imageResourceService"
	| "applicationLifecycle"
	| "persistenceActivity"
	| "hapticFeedback"
	| "screenOrientation"
	| "screenWakeLock"
> & {
	screen: AppScreen;
	loadedGame?: LoadedGameDocument;
	settingsReturnScreen: "home" | "game";
	settings: AppSettings;
	appearanceService: AppearanceService;
	motionPreferenceService: MotionPreferenceService;
}) {
	const [foreground, setForeground] = useState(true);
	const audio = useGameAudio({
		gameId: screen === "game" && loadedGame ? loadedGame.id : "app-ui",
		phase:
			screen === "game" && loadedGame
				? createGameTimePresentation(loadedGame.document).phase
				: "setup",
		active: foreground,
		musicEnabled: settings.musicEnabled && screen === "game",
		effectsEnabled: settings.effectsEnabled,
		musicVolume: settings.musicVolume,
		effectsVolume: settings.effectsVolume,
	});
	useEffect(() => {
		let disposed = false;
		let remove: (() => void) | undefined;
		void applicationLifecycle
			?.addAppStateListener?.(setForeground)
			.then((unsubscribe) => {
				if (disposed) unsubscribe();
				else remove = unsubscribe;
			})
			.catch(() => {});
		return () => {
			disposed = true;
			remove?.();
		};
	}, [applicationLifecycle]);

	const [homeBackgroundSource, setHomeBackgroundSource] = useState<string>();
	const [gameBoardBackgroundSource, setGameBoardBackgroundSource] =
		useState<string>();
	const subscribeTheme = useCallback(
		(listener: () => void) =>
			appearanceService.subscribeResolvedTheme(listener),
		[appearanceService],
	);
	const getThemeSnapshot = useCallback(
		() => appearanceService.getResolvedTheme(),
		[appearanceService],
	);
	const resolvedTheme = useSyncExternalStore(
		subscribeTheme,
		getThemeSnapshot,
		getThemeSnapshot,
	);
	const subscribeMotionPreference = useCallback(
		(listener: () => void) =>
			motionPreferenceService.subscribeShouldReduceMotion(listener),
		[motionPreferenceService],
	);
	const getMotionPreferenceSnapshot = useCallback(
		() => motionPreferenceService.getShouldReduceMotion(),
		[motionPreferenceService],
	);
	const reduceMotion = useSyncExternalStore(
		subscribeMotionPreference,
		getMotionPreferenceSnapshot,
		getMotionPreferenceSnapshot,
	);
	const subscribePersistenceActivity = useCallback(
		(listener: () => void) =>
			persistenceActivity?.subscribe(listener) ?? (() => {}),
		[persistenceActivity],
	);
	const getPersistenceActivitySnapshot = useCallback(
		() => persistenceActivity?.getActiveWriteCount() ?? 0,
		[persistenceActivity],
	);
	const activeWriteCount = useSyncExternalStore(
		subscribePersistenceActivity,
		getPersistenceActivitySnapshot,
		getPersistenceActivitySnapshot,
	);

	useEffect(() => {
		let isActive = true;
		const themeAtRequest = resolvedTheme;
		if (!imageResourceService) return;
		void imageResourceService
			.getBackground("mainMenu")
			.then((image) => {
				if (isActive && themeAtRequest === appearanceService.getResolvedTheme())
					setHomeBackgroundSource(image?.source);
			})
			.catch(() => {
				if (isActive && themeAtRequest === appearanceService.getResolvedTheme())
					setHomeBackgroundSource(undefined);
			});
		return () => {
			isActive = false;
		};
	}, [appearanceService, imageResourceService, resolvedTheme]);

	useEffect(() => {
		let isActive = true;
		const themeAtRequest = resolvedTheme;
		if (!imageResourceService) return;
		void imageResourceService
			.getBackground("gameBoard")
			.then((image) => {
				if (isActive && themeAtRequest === appearanceService.getResolvedTheme())
					setGameBoardBackgroundSource(image?.source);
			})
			.catch(() => {
				if (isActive && themeAtRequest === appearanceService.getResolvedTheme())
					setGameBoardBackgroundSource(undefined);
			});
		return () => {
			isActive = false;
		};
	}, [appearanceService, imageResourceService, resolvedTheme]);

	useEffect(() => {
		document.documentElement.dataset.theme = resolvedTheme;
	}, [resolvedTheme]);

	useEffect(() => {
		document.documentElement.dataset.textSize = settings.textSize;
		document.documentElement.dataset.reduceMotion = String(reduceMotion);
	}, [settings.textSize, reduceMotion]);

	useEffect(() => {
		motionPreferenceService.setAppReduceMotion(settings.reduceMotion);
	}, [motionPreferenceService, settings.reduceMotion]);

	const isGameSessionScreen =
		loadedGame !== undefined &&
		(screen === "game" ||
			screen === "gameEditor" ||
			screen === "roleDistribution" ||
			screen === "rolesForShowing" ||
			(screen === "settings" && settingsReturnScreen === "game"));

	useEffect(() => {
		if (!screenWakeLock) return;
		void screenWakeLock
			.setKeepAwake(settings.keepScreenAwake && isGameSessionScreen)
			.catch(() => undefined);
	}, [isGameSessionScreen, screenWakeLock, settings.keepScreenAwake]);

	useEffect(() => {
		if (!screenOrientation) return;
		void screenOrientation
			.setAutoRotate(settings.autoRotate)
			.catch(() => undefined);
	}, [screenOrientation, settings.autoRotate]);

	useEffect(
		() => () => {
			if (screenWakeLock)
				void screenWakeLock.setKeepAwake(false).catch(() => undefined);
		},
		[screenWakeLock],
	);

	const triggerHapticFeedback = (kind: HapticFeedbackKind): void => {
		if (!settings.hapticFeedback || !hapticFeedback) return;
		void hapticFeedback.trigger(kind).catch(() => undefined);
	};
	return {
		foreground,
		audio,
		resolvedTheme,
		reduceMotion,
		activeWriteCount,
		homeBackgroundSource,
		gameBoardBackgroundSource,
		triggerHapticFeedback,
	};
}
