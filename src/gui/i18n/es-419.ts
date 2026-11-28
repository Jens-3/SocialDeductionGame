// Inherit shared translations; keep only regional differences here.
import type { GuiTranslationKey } from "./de";
import { spanishGuiMessages } from "./es";
import type { GuiTranslationMessage } from "./messages";

export const latinAmericanSpanishGuiMessages = {
	...spanishGuiMessages,

	"emoji.no_results": "No se encontraron emojis que coincidan.",
	"emoji.loading_error": "No se pudo cargar el selector de emojis.",
	"emoji.skinTone.neutral": "Tono de piel: neutral",

	"home.manageScenarios": "Administrar escenarios",
	"home.settings": "Configuración",
	"scenarios.title": "Administrar escenarios",
	"settings.title": "Configuración",
	"settings.hideExpiredStatuses": "Ocultar estados vencidos",
	"settings.replaceLibrary": "Reemplazar biblioteca",
	"settings.replaceQuestion": "¿Reemplazar toda la biblioteca?",
	"settings.replaceDescription":
		"La biblioteca actual se reemplazará por “{fileName}”.",
	"settings.saveFailedTitle": "No se ha podido guardar la configuración.",
	"settings.saveFailedQuestion": "¿Deseas intentarlo de nuevo?",
	"error.details.stack": "Rastreo de pila",
	"error.unexpected": "Error inesperado de la aplicación. Reporta este error.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Conjunto de reglas {ruleSetLabel}: se ha agregado la definición de estado que faltaba “{status}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Se ha reemplazado ruleSetsById, que faltaba o no era válido, por un contenedor vacío.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Se ha agregado una llave de cierre que faltaba.",
			many: "Se agregaron {count} llaves de cierre faltantes.",
			other: "Se han agregado {count} llaves de cierre que faltaban.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Se ha agregado una llave de apertura que faltaba.",
			many: "Se agregaron {count} llaves de apertura faltantes.",
			other: "Se han agregado {count} llaves de apertura que faltaban.",
		},
	},
	"game.menu.manageEntities": "Administrar equipos, roles y estados",
	"game.menu.settings": "Configuración",
	"game.addPlayerAfterSeat": "Agregar jugador después del asiento {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Agregar jugador después del asiento seleccionado {seat}",
	"game.addQuestion": "¿agregar?",
	"game.saveRecoveryQuestion":
		"¿Qué deseas hacer con la operación de guardado fallida?",
	"rolesForShowing.addRoleTitle": "Agregar rol",
	"appError.checkFiles": "No se han podido verificar los archivos.",
	"appError.settingsUpdate": "No se ha podido cambiar la configuración.",
	"appError.settingsOpen": "No se ha podido abrir la configuración.",
	"startup.loadSettings":
		"No se ha podido cargar la configuración. Se usarán los valores predeterminados.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
