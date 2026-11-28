// Inherit shared translations; keep only regional differences here.
import type { GuiTranslationKey } from "./de";
import { englishGuiMessages } from "./en";
import type { GuiTranslationMessage } from "./messages";

export const americanEnglishGuiMessages = {
	...englishGuiMessages,
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
