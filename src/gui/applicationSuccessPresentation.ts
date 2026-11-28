import type { ApplicationObjectSuccess } from "../application/objectSuccess";
import { type GuiTranslator, resolveGuiLocale } from "./i18n/translate";

const downloadRequestedMessages = {
	de: {
		ruleSet: "Download für Regelwerk angefordert.",
		template: "Download für Vorlage angefordert.",
		game: "Download für Spielstand angefordert.",
		library: "Download für Bibliotheks-Backup angefordert.",
	},
	en: {
		ruleSet: "Rule set download requested.",
		template: "Template download requested.",
		game: "Saved game download requested.",
		library: "Library backup download requested.",
	},
};

export function downloadRequestedText(
	kind: keyof typeof downloadRequestedMessages.en,
	language: string,
): string {
	const locale = resolveGuiLocale(language).languageCode === "de" ? "de" : "en";
	return downloadRequestedMessages[locale][kind];
}

export function applicationObjectSuccessText(
	success: ApplicationObjectSuccess,
	t: GuiTranslator,
): string {
	if (success.kind === "library") return t(`success.${success.status}.library`);
	return t(`success.${success.status}.${success.kind}`, {
		name: success.name ?? success.id,
	});
}
