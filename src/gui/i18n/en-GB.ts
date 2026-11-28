// Inherit shared translations; keep only regional differences here.
import type { GuiTranslationKey } from "./de";
import { englishGuiMessages } from "./en";
import type { GuiTranslationMessage } from "./messages";

export const britishEnglishGuiMessages = {
	...englishGuiMessages,

	"settings.openSourceLicenses": "Third-party licences",
	"settings.thirdPartyLicensesDescription": "Licences of the libraries used",
	"scenarioEditor.useColor": "Use colour",
	"scenarioEditor.editColor": "Edit colour",
	"scenarioEditor.colorPickerTitle": "Choose colour",
	"scenarioEditor.colorPreview": "Colour preview",
	"startup.initializeFiles": "App files could not be initialised.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
