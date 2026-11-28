// Inherit shared translations; keep only regional differences here.
import { type GuiTranslationKey, germanGuiMessages } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const swissGermanGuiMessages = {
	...germanGuiMessages,

	"common.close": "Schliessen",
	"loadGame.deleteQuestion": "«{name}» wirklich löschen?",
	"scenarios.exported": "«{name}» exportiert.",
	"scenarios.shared": "«{name}» geteilt.",
	"scenarios.deleted": "«{name}» gelöscht.",
	"scenarios.renamed": "In «{name}» umbenannt.",
	"scenarios.duplicatedMessage": "«{name}» dupliziert.",
	"scenarios.deleteQuestion": "«{name}» wirklich löschen?",
	"settings.textSize": "Textgrösse",
	"settings.textSize.large": "Gross",
	"settings.replaceDescription":
		"Die aktuelle Bibliothek wird durch «{fileName}» ersetzt.",
	"success.imported.game": "Spielstand «{name}» importiert.",
	"success.imported.template": "Vorlage «{name}» importiert.",
	"success.imported.ruleSet": "Regelwerk «{name}» importiert.",
	"success.recovered.game": "Spielstand «{name}» wiederhergestellt.",
	"success.recovered.template": "Vorlage «{name}» wiederhergestellt.",
	"success.recovered.ruleSet": "Regelwerk «{name}» wiederhergestellt.",
	"success.repaired.game": "Spielstand «{name}» repariert.",
	"success.repaired.template": "Vorlage «{name}» repariert.",
	"success.repaired.ruleSet": "Regelwerk «{name}» repariert.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Regelwerk {ruleSetLabel}: fehlende Statusdefinition «{status}» ergänzt.",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Regelwerk {storedId}: kollidierende ID wurde zu «{newId}» geändert.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Eine fehlende schliessende geschweifte Klammer wurde ergänzt.",
			other:
				"{count} fehlende schliessende geschweifte Klammern wurden ergänzt.",
		},
	},
	"game.zoomIn": "Sitzkreis vergrössern",
	"game.warning.playerNotFound": "Spieler «{playerId}» existiert nicht.",
	"game.warning.statusNotFound": "Zustand «{statusId}» existiert nicht.",
	"game.warning.actorNotFound": "Spieler «{playerId}» existiert nicht.",
	"game.warning.targetNotFound": "Zielspieler «{playerId}» existiert nicht.",
	"game.warning.actualRoleNotFound":
		"Für Spieler «{playerId}» wurde keine tatsächliche Rolle gefunden.",
	"game.warning.abilityAmbiguous":
		"Die Fähigkeit von Rolle «{roleName}» ist nicht eindeutig.",
	"game.warning.abilityNotAllowed":
		"Rolle «{roleName}» erlaubt die Aktion «{action}» nicht.",
	"game.warning.statusNotAllowed":
		"Rolle «{roleName}» darf Zustand «{statusId}» nicht anwenden.",
	"recovery.twoFiles":
		"Für {kind} «{id}» wurden eine alte und möglicherweise eine neue Datei gefunden.",
	"recovery.affectedObject": "Betroffenes Objekt ({kind}): «{reference}»",
	"rolesForShowing.closePreview": "Anzeige schliessen",
	"roleDistribution.random.detail": "Teamgrössen festlegen und Rollen ziehen",
	"roleDistribution.manual.detail":
		"Rollen anschliessend im Spielbildschirm festlegen",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: "Rollenverteilung fehlgeschlagen: Für Team «{teamName}» wurde {count} Spieler angefordert, aber das Team hat keine Rollen.",
			other:
				"Rollenverteilung fehlgeschlagen: Für Team «{teamName}» wurden {count} Spieler angefordert, aber das Team hat keine Rollen.",
		},
	},
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: "Rollenverteilung fehlgeschlagen: Für Team «{teamName}» wurden {requestedCount} Spieler angefordert, aber es gibt nur {count} verschiedene Rolle und keine mehrfach erlaubte Rolle.",
			other:
				"Rollenverteilung fehlgeschlagen: Für Team «{teamName}» wurden {requestedCount} Spieler angefordert, aber es gibt nur {count} verschiedene Rollen und keine mehrfach erlaubte Rolle.",
		},
	},
	"scenarioEditor.closeDetails": "Detailansicht schliessen",
	"scenarioEditor.deleteQuestion": "«{name}» wirklich löschen?",
	"app.closeError": "Fehlermeldung schliessen",
	"startup.rootMissing": "Das HTML-Element mit der ID «root» fehlt.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
