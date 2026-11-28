import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AppearanceService } from "../application/appearanceService";
import type { AppSettings } from "../application/appSettings";
import type { HapticFeedbackPort } from "../application/ports/hapticFeedbackPort";
import type { SettingsService } from "../application/settingsService";
import { guiErrorText } from "./applicationFailurePresentation";
import type { AppScreen, RunAppAction } from "./appTypes";
import type { GuiTranslator } from "./i18n/translate";
export function useAppSettings({
	screen,
	setScreen,
	settings,
	setSettings,
	settingsService,
	appearanceService,
	hapticFeedback,
	t,
	runDomainAction,
}: {
	screen: AppScreen;
	setScreen: Dispatch<SetStateAction<AppScreen>>;
	settings: AppSettings;
	setSettings: Dispatch<SetStateAction<AppSettings>>;
	settingsService?: SettingsService;
	appearanceService: AppearanceService;
	hapticFeedback?: HapticFeedbackPort;
	t: GuiTranslator;
	runDomainAction: RunAppAction;
}) {
	const [settingsReturnScreen, setSettingsReturnScreen] = useState<
		"home" | "game"
	>("home");
	const [isSavingSettings, setIsSavingSettings] = useState(false);
	const activeSettingsOperationsRef = useRef(0);
	const initialHomeSynchronizationStartedRef = useRef(false);
	const [settingsSaveError, setSettingsSaveError] = useState<string>();
	const [isSettingsSaveDialogOpen, setIsSettingsSaveDialogOpen] =
		useState(false);

	const updateSettings = (nextSettings: AppSettings) => {
		const updatedSettings = runDomainAction(
			t("appError.settingsUpdate"),
			() => {
				const updated = settingsService
					? settingsService.updateEditing(nextSettings)
					: nextSettings;
				if (!settingsService)
					appearanceService.setThemePreference(updated.theme);
				return updated;
			},
		);
		if (updatedSettings) {
			setSettings(updatedSettings);
			if (
				!settings.hapticFeedback &&
				updatedSettings.hapticFeedback &&
				hapticFeedback
			)
				void hapticFeedback.trigger("selection").catch(() => undefined);
		}
	};
	const openSettings = (returnTo: "home" | "game" = "home") => {
		runDomainAction(t("appError.settingsOpen"), () => {
			if (settingsService) setSettings(settingsService.beginEditing());
			setSettingsSaveError(undefined);
			setIsSettingsSaveDialogOpen(false);
			setSettingsReturnScreen(returnTo);
			setScreen("settings");
		});
	};
	const closeSettings = () => {
		setSettingsSaveError(undefined);
		if (settingsService) setSettings(settingsService.finishEditing());
		setScreen(settingsReturnScreen);
		if (settingsReturnScreen === "home") {
			initialHomeSynchronizationStartedRef.current = true;
			void synchronizeSettingsOnHome();
		}
	};
	const synchronizeSettingsOnHome = useCallback(async () => {
		if (!settingsService) return;
		activeSettingsOperationsRef.current++;
		setIsSavingSettings(true);
		setSettingsSaveError(undefined);
		try {
			setSettings(await settingsService.synchronizeOnHome());
			setIsSettingsSaveDialogOpen(false);
		} catch (error) {
			setSettingsSaveError(guiErrorText(error, t));
			setIsSettingsSaveDialogOpen(true);
		} finally {
			activeSettingsOperationsRef.current--;
			if (activeSettingsOperationsRef.current === 0) setIsSavingSettings(false);
		}
	}, [settingsService, t, setSettings]);
	useEffect(() => {
		if (screen !== "home" || initialHomeSynchronizationStartedRef.current)
			return;
		const timeout = window.setTimeout(() => {
			initialHomeSynchronizationStartedRef.current = true;
			void synchronizeSettingsOnHome();
		}, 0);
		return () => window.clearTimeout(timeout);
	}, [screen, synchronizeSettingsOnHome]);
	const goHome = () => {
		initialHomeSynchronizationStartedRef.current = true;
		setScreen("home");
		void synchronizeSettingsOnHome();
	};
	const retrySavingSettings = async () => {
		if (activeSettingsOperationsRef.current > 0 || !settingsService) return;
		activeSettingsOperationsRef.current++;
		setIsSavingSettings(true);
		setSettingsSaveError(undefined);
		try {
			setSettings(await settingsService.retrySaving());
			setIsSettingsSaveDialogOpen(false);
		} catch (error) {
			setSettingsSaveError(guiErrorText(error, t));
		} finally {
			activeSettingsOperationsRef.current--;
			if (activeSettingsOperationsRef.current === 0) setIsSavingSettings(false);
		}
	};
	const cancelSavingSettings = () => {
		if (activeSettingsOperationsRef.current > 0) return;
		if (settingsService) setSettings(settingsService.cancelSaving());
		setIsSettingsSaveDialogOpen(false);
		setSettingsSaveError(undefined);
	};

	return {
		settingsReturnScreen,
		isSavingSettings,
		settingsSaveError,
		isSettingsSaveDialogOpen,
		updateSettings,
		openSettings,
		closeSettings,
		goHome,
		retrySavingSettings,
		cancelSavingSettings,
	};
}
export type AppSettingsWorkflow = ReturnType<typeof useAppSettings>;
