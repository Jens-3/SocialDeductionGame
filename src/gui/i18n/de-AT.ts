// Inherit shared translations; keep only regional differences here.
import { type GuiTranslationKey, germanGuiMessages } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const austrianGermanGuiMessages = {
	...germanGuiMessages,
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
