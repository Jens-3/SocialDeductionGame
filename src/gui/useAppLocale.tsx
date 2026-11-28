import type { Dispatch, SetStateAction } from "react";
import { useEffect, useMemo, useState } from "react";
import {
	type AppSettings,
	defaultAppSettings,
	systemLanguagePreference,
} from "../application/appSettings";
import type { SettingsService } from "../application/settingsService";
import {
	createGuiErrorPresentation,
	type GuiErrorPresentation,
} from "./applicationFailurePresentation";
import { retainPickerLanguage } from "./emojiPicker/settings";
import {
	createGuiTranslator,
	getGuiDirection,
	isGuiLanguageAvailable,
	loadGuiLanguage,
	resolveGuiLocale,
} from "./i18n/translate";
export function useAppLocale({
	language,
	settingsService,
	setApplicationError,
}: {
	language: AppSettings["language"];
	settingsService?: SettingsService;
	setApplicationError: Dispatch<
		SetStateAction<GuiErrorPresentation | undefined>
	>;
}) {
	const desiredContentLocale = useMemo(
		() =>
			settingsService?.getEffectiveLocale(language) ??
			resolveGuiLocale(
				language === systemLanguagePreference
					? defaultAppSettings.language
					: language,
			),
		[language, settingsService],
	);
	const [contentLocale, setContentLocale] = useState(() =>
		isGuiLanguageAvailable(desiredContentLocale.languageTag)
			? desiredContentLocale
			: resolveGuiLocale(defaultAppSettings.language),
	);
	const contentLanguage = contentLocale.languageTag;
	const t = useMemo(
		() => createGuiTranslator(contentLanguage),
		[contentLanguage],
	);
	useEffect(() => {
		document.documentElement.lang = contentLocale.languageTag;
		document.documentElement.dir = getGuiDirection(contentLocale.languageTag);
		retainPickerLanguage(contentLocale.languageTag);
	}, [contentLocale.languageTag]);
	useEffect(() => {
		let active = true;
		void loadGuiLanguage(desiredContentLocale.languageTag)
			.then(() => {
				if (active) setContentLocale(desiredContentLocale);
			})
			.catch((error: unknown) => {
				if (active) setApplicationError(createGuiErrorPresentation(error, t));
			});
		return () => {
			active = false;
		};
	}, [desiredContentLocale, t, setApplicationError]);

	return { contentLanguage, t };
}
