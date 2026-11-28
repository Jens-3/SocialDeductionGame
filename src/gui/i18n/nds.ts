import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const lowGermanGuiMessages = {
	"audio.title": "Audio",
	"audio.description":
		"Gentle music during day and night, with short sounds when phases change.",
	"audio.music": "Background music",
	"audio.effects": "Sound effects",
	"audio.volume": "Volume",
	"audio.musicVolume": "Music volume",
	"audio.effectsVolume": "Effects volume",
	"audio.start": "Start audio",
	"audio.unavailable": "Audio is not available on this device.",
	"common.back": "Zurück",
	"common.tutorial": "Tutorial",
	"common.cancel": "Afbreken",
	"common.close": "Schließen",
	"common.later": "Später",
	"common.import": "Importieren",
	"common.export": "Exportieren",
	"common.share": "Delen",
	"common.rename": "Ümnömen",
	"common.duplicate": "Verdubbeln",
	"common.delete": "Löschen",
	"common.deletePermanently": "Endgültig löschen",
	"common.name": "Naam",
	"common.unknown": "nich bekannt",
	"common.detailsParenthetical": "(Details)",
	"common.schemaVersion": "Schemaversion",
	"common.actionsFor": "Akschonen für",
	"common.moreActionsFor": "Mehr Akschonen für {name}",
	"common.cancelImport": "Import abbrechen",
	"common.tryRepair": "Reparatur versuchen",
	"common.keepBoth": "Beed behollen",
	"common.restored": "Wedderherstellt {index}",
	"common.ok": "OK",
	"common.next": "Wieder",
	"common.save": "Sekern",
	"common.saving": "Warrt sekert …",
	"common.select": "Auswählen …",
	"common.overwrite": "Überschreiben",
	"common.retry": "Nochmaal versöken",
	"common.yes": "Jo",
	"common.no": "Nee",

	"emoji.search": "Search emojis", // Not translated yet
	"emoji.search_label": "Emoji search", // Not translated yet
	"emoji.pick": "Select an emoji", // Not translated yet
	"emoji.no_results": "No matching emojis found.", // Not translated yet
	"emoji.clear_search": "Clear search field", // Not translated yet
	"emoji.results": {
		plural: {
			one: "{count} search result", // Not translated yet
			other: "{count} search results", // Not translated yet
		},
	},
	"emoji.category_navigation": "Emoji categories", // Not translated yet
	"emoji.reactions": "Emoji reactions", // Not translated yet
	"emoji.expand_reactions": "Show all emojis", // Not translated yet
	"emoji.loading": "Loading emoji picker …", // Not translated yet
	"emoji.loading_error": "The emoji picker could not be loaded.", // Not translated yet
	"emoji.retry_loading": "Retry loading", // Not translated yet
	"emoji.skinTone.neutral": "Skin tone: neutral", // Not translated yet
	"emoji.skinTone.light": "Skin tone: light", // Not translated yet
	"emoji.skinTone.mediumLight": "Skin tone: medium light", // Not translated yet
	"emoji.skinTone.medium": "Skin tone: medium", // Not translated yet
	"emoji.skinTone.mediumDark": "Skin tone: medium dark", // Not translated yet
	"emoji.skinTone.dark": "Skin tone: dark", // Not translated yet

	"emoji.category.smileys_people": "people & body", // Not translated yet
	"emoji.category.animals_nature": "animals & nature", // Not translated yet
	"emoji.category.food_drink": "food & drink", // Not translated yet
	"emoji.category.travel_places": "travel & places", // Not translated yet
	"emoji.category.activities": "activities", // Not translated yet
	"emoji.category.objects": "objects", // Not translated yet
	"emoji.category.symbols": "symbols", // Not translated yet
	"emoji.category.flags": "flags", // Not translated yet
	"emoji.category.suggested": "Frequently Used", // Not translated yet
	"emoji.category.custom": "Custom Emojis", // Not translated yet
	"emoji.category.suggested_recent": "Recently Used", // Not translated yet
	"emoji.category.preview_mood": "What's your mood?", // Not translated yet

	"home.eyebrow": "Spielleitung",
	"home.mainMenu": "Hauptmenü",
	"home.continueGame": "Speel wiedermaken",
	"home.latestSave": "Leste Speelstand",
	"home.noCurrentGame": "Kein aktuelles Speel dor",
	"home.newGame": "Nieg Speel",
	"home.loadGame": "Speelstand laden",
	"home.manageScenarios": "Szenarien verwalten",
	"home.settings": "Instellungen",
	"home.exitApp": "App tomaken",
	"home.exitQuestion": "App tomaken?",
	"home.exitConfirm": "Beenden",
	"home.exitAnyway": " liekers tomaken",
	"home.activeWrites": {
		plural: {
			one: "Noch {count} Speichervorgang aktiv.",
			other: "Noch {count} Speichervorgänge aktiv.",
		},
	},

	"newGame.title": "Nieg Speel",
	"newGame.startingPoint": "Startpunkt",
	"newGame.useRuleSet": "Regelwark bruken ({count})",
	"newGame.ruleSetDetail": "Spielerzahl und Namen neu festlegen",
	"newGame.useTemplate": "Vörlaag bruken ({count})",
	"newGame.templateDetail": "Vorbereiteten Spielaufbau übernehmen",
	"newGame.ruleSet": "Regelwark",
	"newGame.template": "Vörlaag",
	"newGame.noEntries": "Keine Einträge dor",
	"newGame.noRuleSets": "Es sind keen Regelwarken dor.",
	"newGame.noTemplates": "Es sind keen Vörlagen dor.",
	"newGame.playerCount": "Spielerzahl",
	"newGame.gameName": "Spielname",
	"newGame.generatedName": "Wird automatisch erzeugt",
	"newGame.prepare": "Speel vorbereiten",
	"newGame.noRuleSetSelected": "Kein Regelwark ausgewählt.",
	"newGame.noTemplateSelected": "Keine Vörlaag ausgewählt.",

	"loadGame.title": "Speelstand laden",
	"loadGame.search": "Spielstände durchsuchen",
	"loadGame.reading": "Spielstände warrt gelesen …",
	"loadGame.repairImportQuestion": "Importdatei reparieren?",
	"loadGame.alreadyExists": "Spielstand existiert bereits",
	"loadGame.existingFile": "Bisherige Datei",
	"loadGame.importedFile": "Importierte Datei",
	"loadGame.overwriteExisting": "Bisherige Datei überschreiben",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} Speler",
			other: "{count} Speler",
		},
	},
	"loadGame.loading": "Wird geladen …",
	"loadGame.noMatches": "Keine passenden Spielstände gefunden.",
	"loadGame.deleteQuestion": "„{name}“ wirklich löschen?",
	"loadGame.setup": "Vörbereiden",
	"loadGame.night": "Nacht {number}",
	"loadGame.day": "Dag {number}",
	"loadGame.readError": "Spielstand kunn nich gelesen warrt.",

	"scenarios.title": "Szenarien verwalten",
	"scenarios.filter": "Szenarien filtern",
	"scenarios.filter.all": "Alle",
	"scenarios.filter.ruleSets": "Regelwarken",
	"scenarios.filter.templates": "Vörlagen",
	"scenarios.ruleSet": "Regelwark",
	"scenarios.template": "Vörlaag",
	"scenarios.reading": "Szenarien warrt gelesen …",
	"scenarios.empty": "Keine Szenarien dor.",
	"scenarios.create": "Erstellen",
	"scenarios.newRuleSet": "Neues Regelwark",
	"scenarios.invalidRuleSet": "Ungültiges Regelwark",
	"scenarios.ruleSetVersion": "Version {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} Team",
			other: "{count} Teams",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} Rull",
			other: "{count} Rullen",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} Platz · {ruleSet}",
			other: "{count} Plätze · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Gespeichert: {date}",
	"scenarios.newWorkingCopy": "Neue Arbeitskopie",
	"scenarios.duplicated": "Dupliziert",
	"scenarios.detailsReading": "Details warrt gelesen …",
	"scenarios.loadError": "Das Szenario kunn nich geladen warrt.",
	"scenarios.exportUnsupported":
		"Der aktuelle Speicher unterstützt keen Export.",
	"scenarios.exported": "„{name}“ exportiert.",
	"scenarios.shared": "„{name}“ geteilt.",
	"scenarios.copySaved": "Neue Kopie sekert.",
	"scenarios.changesSaved": "Änderungen sekert.",
	"scenarios.justSaved": "Gerade sekert",
	"scenarios.detailExported": "Szenario exportiert.",
	"scenarios.detailShared": "Szenario geteilt.",
	"scenarios.deleted": "„{name}“ gelöscht.",
	"scenarios.renamed": "In „{name}“ umbenannt.",
	"scenarios.duplicatedMessage": "„{name}“ dupliziert.",
	"scenarios.restoredRestriction":
		"Eine wiederhergestellte Vörlaag kann nur dupliziert oder exportiert warrt.",
	"scenarios.repairImportQuestion": "Importdatei reparieren?",
	"scenarios.ruleSetExists": "Regelwark existiert bereits",
	"scenarios.templateExists": "Vörlaag existiert bereits",
	"scenarios.existingObject": "Bisheriges Objekt",
	"scenarios.importedObject": "Importiertes Objekt",
	"scenarios.overwriteExisting": "Bisheriges Objekt überschreiben",
	"scenarios.deleteQuestion": "„{name}“ wirklich löschen?",

	"settings.title": "Instellungen",
	"settings.general": "Allgemein",
	"settings.language": "Sprache",
	"settings.language.system": "Systemsprache",
	"settings.appearance": "Erscheinungsbild",
	"settings.theme.system": "System",
	"settings.theme.light": "Hell",
	"settings.theme.dark": "Dunkel",
	"settings.duringGame": "Während des Speels",
	"settings.hideExpiredStatuses": "Abgelaufene Zustände ausblenden",
	"settings.seatCircleNorthFirst": "Orient first seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Clockwise", // This value isn't accurate translated, yet.
	"settings.seatCircleCounterClockwise": "Counterclockwise", // This value isn't accurate translated, yet.
	"settings.keepScreenAwake": "Bildschirm eingeschaltet lassen",
	"settings.hapticFeedback": "Haptisches Feedback",
	"settings.autoRotate": "Automatisch drehen",
	"settings.accessibility": "Barrierefreiheit",
	"settings.textSize": "Textgröße",
	"settings.textSize.small": "Klein",
	"settings.textSize.standard": "Standard",
	"settings.textSize.large": "Groß",
	"settings.reduceMotion": "Animationen reduzieren",
	"settings.data": "Daten",
	"settings.createBackup": "Backup erstellen",
	"settings.exportLibrary": "Bibliothek exportieren",
	"settings.shareBackup": "Backup teilen",
	"settings.shareLibrary": "Bibliothek über eine andere App senden",
	"settings.backupShared": "Backup geteilt.",
	"settings.restoreLibrary": "Bibliothek wiederherstellen",
	"settings.replaceLibrary": "Bibliothek ersetzen",
	"settings.deleteAllData": "Alle Daten löschen",
	"settings.about": "Über die App",
	"settings.version": "Version",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "View license", // This value isn't accurate translated, yet.
	"settings.copyrightHolder": "Copyright holder", // This value isn't accurate translated, yet.
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Software license", // This value isn't accurate translated, yet.
	"settings.openSourceLicenses": "Open-Source-Lizenzen",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.", // This value isn't accurate translated, yet.
	"settings.backupCreated": "Bibliotheks-Backup erstellt.",
	"settings.restoreComplete": "Bibliothek vollständig wiederhergestellt.",
	"settings.restoreDiscarded": {
		plural: {
			one: "Bibliothek wiederhergestellt. {count} ungültiges Regelwark wöör verworfen.",
			other:
				"Bibliothek wiederhergestellt. {count} ungültige Regelwarken wöörn verworfen.",
		},
	},
	"settings.replaceQuestion": "Gesamte Bibliothek ersetzen?",
	"settings.replaceDescription":
		"Die aktuelle Bibliothek warrt durch „{fileName}“ ersetzt.",
	"settings.currentStorageVersion": "Bisherige storageVersion",
	"settings.importedStorageVersion": "Importierte storageVersion",
	"settings.unknown": "nich bekannt",
	"settings.validRuleSets": "Gültige Regelwarken",
	"settings.discardedRuleSets": "Zu verwerfende Regelwarken",
	"settings.invalidRuleSetsDiscarded":
		"Ungültige Regelwarken warrt verworfen: {ids}",
	"settings.importValidOnly": "Nur gültige importieren",
	"settings.tryRepair": "Reparatur versuchen",
	"settings.saveFailedTitle": "Instellungen kunnen nich sekert warrt.",
	"settings.saveFailedQuestion": "Möchtest du es erneut versuchen?",

	"error.unknown": "Unbekannter Fehler.",
	"error.technicalDetails": "Technische Details",
	"error.technicalInline": "Technische Details: {details}",
	"error.details.copy": "Details kopieren",
	"error.details.copied": "Kopiert",
	"error.details.source": "Quelle",
	"error.details.operation": "Vorgang",
	"error.details.subject": "Objektart",
	"error.details.reason": "Fehlergrund",
	"error.details.diagnostic": "Diagnose",
	"error.details.type": "Fehlertyp",
	"error.details.message": "Fehlermeldung",
	"error.details.cause": "Ursache",
	"error.details.stack": "Stacktrace",
	"error.unexpected":
		"Unerwarteter Anwendungsfehler. Bitte melden Sie diesen Fehler.",
	"error.dataNotFound": "Die gespeicherten Daten wöörn nich gefunden.",
	"error.dataUnreadable": "Die gespeicherten Daten können nich gelesen warrt.",
	"error.storageUnavailable": "Der Speicher ist momentan nich erreichbar.",
	"error.diskFull":
		"Der Speicherplatz ist voll. Bitte geben Sie Speicherplatz frei und versuchen Sie es erneut.",
	"error.writeFailed": "Die Daten kunnen nich sicher sekert warrt.",
	"error.targetExists": "Am Speicherziel existieren bereits Daten.",
	"error.invalidFileReference": "Die Dateireferenz ist ungültig.",
	"error.incompleteRecovery": "Die Wiederherstellungsdaten sind unvollständig.",
	"error.invalidJson": "Die Datei enthält keen gültiges JSON.",
	"error.invalidDocument": "Die Datei hat keen gültige Struktur.",
	"error.unsupportedVersion": "Die Dateiversion warrt nich unterstützt.",
	"error.encodingFailed":
		"Die Zeichenkodierung der Datei kunn nich gelesen warrt.",
	"error.invalidObject": "Das gespeicherte Objekt ist fachlich ungültig.",
	"error.repairFailed": "Das gespeicherte Objekt kunn nich repariert warrt.",
	"error.decisionExpired": "Die angeforderte Entscheidung ist nich mehr aktiv.",
	"error.decisionRequired":
		"Für diesen Vorgang ist zunächst eine Entscheidung erforderlich.",
	"error.invalidDecision":
		"Diese Entscheidung ist für den aktuellen Vorgang nich möglich.",
	"error.wrongObjectKind":
		"Die ausgewählte Datei enthält nich den erwarteten Objekttyp.",
	"error.invalidValue": "Eine Eingabe ist ungültig.",
	"error.preconditionNotMet":
		"Der Vorgang kann im aktuellen Zustand nich ausgeführt warrt.",
	"error.protectedObject":
		"Das aktuell verwendete Objekt kann nich geändert oder gelöscht warrt.",
	"error.entityNotFound": "Das angeforderte Objekt wöör nich gefunden.",
	"error.unsupportedMediaType":
		"Der ausgewählte Dateityp warrt nich unterstützt.",
	"error.invalidResourceSource": "Die Bildquelle ist ungültig.",
	"error.unsafeResourceSource":
		"Die Bildquelle wöör aus Sicherheitsgründen abgelehnt.",
	"error.ruleSetInvalid":
		"Das gespeicherte Regelwark hat keen gültige Struktur.",
	"error.fileNameInvalid": "Der Dateiname ist ungültig.",
	"error.savedDataUnreadable":
		"Die gespeicherten Daten kunnen nich gelesen warrt.",
	"error.savedDataInvalidJson":
		"Die gespeicherten Daten enthalten keen gültiges JSON.",
	"error.savedObjectInvalid":
		"Das gespeicherte Objekt hat keen gültige Struktur.",
	"error.savedObjectUnsupportedVersion":
		"Die Version des gespeicherten Objekts warrt nich unterstützt.",
	"error.savedObjectEncodingFailed":
		"Die Zeichenkodierung des gespeicherten Objekts kunn nich gelesen warrt.",
	"error.savedObjectProcessingFailed":
		"Das gespeicherte Objekt kunn nich verarbeitet warrt.",
	"error.objectStoreMissing": "Der Objektspeicher wöör nich gefunden.",
	"error.objectStoreUnreadable": "Der Objektspeicher kunn nich gelesen warrt.",
	"error.objectStoreInvalidJson":
		"Der Objektspeicher enthält keen gültiges JSON.",
	"error.objectStoreInvalid": "Der Objektspeicher hat keen gültige Struktur.",
	"error.objectStoreUnsupportedVersion":
		"Die Version des Objektspeichers warrt nich unterstützt.",
	"error.objectStoreEncodingFailed":
		"Die Zeichenkodierung des Objektspeichers kunn nich gelesen warrt.",
	"error.objectStoreProcessingFailed":
		"Der Objektspeicher kunn nich verarbeitet warrt.",
	"error.newFileMissing": "Die neue Datei fehlt.",
	"error.incompleteWrite": "Unvollständiger Speichervorgang.",
	"error.ruleSetStoreInvalidJson":
		"Der Regelwark-Store enthält keen gültiges JSON.",
	"error.ruleSetsUnreadable":
		"Die gespeicherten Regelwarken kunnen nich gelesen warrt.",
	"error.ruleSetStoreInvalid": "Der Regelwark-Store hat keen gültige Struktur.",
	"errorBoundary.eyebrow": "Anwendungsfehler",
	"errorBoundary.title": "Die Oberfläche kunn nich angezeigt warrt.",
	"errorBoundary.retry": "Nochmaal versöken",

	"success.imported.game": "Spielstand „{name}“ importiert.",
	"success.imported.template": "Vörlaag „{name}“ importiert.",
	"success.imported.ruleSet": "Regelwark „{name}“ importiert.",
	"success.imported.library": "Bibliothek importiert.",
	"success.recovered.game": "Spielstand „{name}“ wiederhergestellt.",
	"success.recovered.template": "Vörlaag „{name}“ wiederhergestellt.",
	"success.recovered.ruleSet": "Regelwark „{name}“ wiederhergestellt.",
	"success.recovered.library": "Bibliothek wiederhergestellt.",
	"success.restored.library": "Bibliothek aus dem Backup wiederhergestellt.",
	"success.repaired.game": "Spielstand „{name}“ repariert.",
	"success.repaired.template": "Vörlaag „{name}“ repariert.",
	"success.repaired.ruleSet": "Regelwark „{name}“ repariert.",
	"success.repaired.library": "Bibliothek repariert.",

	"repairReport.title": "Bibliothek repariert",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} Regelwark wöör übernommen.",
			other: "{count} Regelwarken wöörn übernommen.",
		},
	},
	"repairReport.removedRuleSets": "Entfernte Regelwarken",
	"repairReport.removed.notAnObject":
		"Der gespeicherte Regelwerkeintrag ist keen Objekt.",
	"repairReport.removed.repairFailed":
		"Das Regelwark kunn nich repariert warrt.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Regelwark {ruleSetLabel}: fehlende Statusdefinition „{status}“ ergänzt.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Regelwark {ruleSetLabel}: unbekannte Felder entfernt ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Team {index} in {ruleSetLabel}: unbekannte Felder entfernt ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Rull {index} in {ruleSetLabel}: unbekannte Felder entfernt ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"Zustand {index} in {ruleSetLabel}: unbekannte Felder entfernt ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Regelwark {storedId}: kollidierende ID wöör zu „{newId}“ geändert.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Fehlendes oder ungültiges ruleSetsById wöör durch einen leeren Container ersetzt.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Bibliothek: unbekannte Felder entfernt ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Ein fehlendes Anführungszeichen wöör an Position {position} ergänzt.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Eine fehlende schließende geschweifte Klammer wöör ergänzt.",
			other: "{count} fehlende schließende geschweifte Klammern wöörn ergänzt.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Eine fehlende öffnende geschweifte Klammer wöör ergänzt.",
			other: "{count} fehlende öffnende geschweifte Klammern wöörn ergänzt.",
		},
	},

	"game.menu.open": "Spielmenü öffnen",
	"game.menu.title": "Spielmenü",
	"game.menu.actions": "Spielaktionen",
	"game.menu.save": "Speel speichern",
	"game.menu.saveAs": "Speel speichern unter",
	"game.menu.saveAsTemplate": "Speel als Vörlaag speichern unter",
	"game.menu.exit": "Speel beenden",
	"game.menu.manageEntities": "Teams, Rullen, Zustände verwalten",
	"game.menu.randomizeRoles": "Rullen zufällig vergeben",
	"game.menu.shufflePlayers": "Shuffle players", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "Rullen, die gezeigt warrt",
	"game.menu.showLog": "Log anzeigen",
	"game.menu.settings": "Instellungen",
	"game.currentGame": "Aktuelles Speel",
	"game.unlockSeatOrder": "Sittordnen entsperren",
	"game.lockSeatOrder": "Sittordnen sperren",
	"game.playerOverview": "Spielerübersicht",
	"game.seatOrder": "Sittordnen",
	"game.zoomControls": "Sitzkreis-Zoom",
	"game.zoomOut": "Sitzkreis verkleinern",
	"game.zoomIn": "Sitzkreis vergrößern",
	"game.zoomLevel": "Zoomstufe: {percent} Prozent",
	"game.showSeatCircle": "Sitzkreis anzeigen",
	"game.showPlayerOverview": "Spielerübersicht anzeigen",
	"game.seatAccessible": "Sittplatz {seat}{marker}",
	"game.sourceAndTargetSuffix": ", Quelle und Ziel",
	"game.sourceSuffix": ", Quelle",
	"game.targetSuffix": ", Ziel",
	"game.deleteSeat": "Sittplatz {seat} löschen",
	"game.addPlayerAfterSeat": "Nach Sittplatz {seat} Speler hinzufügen",
	"game.flow": "Spielablauf",
	"game.showRoles": "Rullen zeigen",
	"game.nightList": "Nachtliste",
	"game.seat": "Sittplatz {seat}",
	"game.details": "Details",
	"game.actionsForSeat": "Akschonen für Sittplatz {seat}",
	"game.deleteSelectedSeat": "Ausgewählten Sittplatz {seat} löschen",
	"game.addPlayerAfterSelectedSeat":
		"Nach ausgewähltem Sittplatz {seat} Speler hinzufügen",
	"game.restoreSplitView": "Geteilte Ansicht wiederherstellen",
	"game.showDetailsFullscreen": "Detailbereich im Vollbild anzeigen",
	"game.manualSeat": "Sittplatz manuell",
	"game.selectSeat": "Sittplatz auswählen",
	"game.lifeState": "Lebensstatus",
	"game.life.alive": "Lebendig",
	"game.life.deadVoteAvailable": "Tot – Stimme verfügbar",
	"game.life.deadVoteSpent": "Tot – Stimme verbraucht",
	"game.life.doubleDeadVoteAvailable": "Doppelt tot – Stimme verfügbar",
	"game.life.doubleDeadVoteSpent": "Doppelt tot – Stimme verbraucht",
	"game.life.aliveShort": "Lebend",
	"game.life.deadVoteAvailableShort": "Tot · Stimme verfügbar",
	"game.life.deadVoteSpentShort": "Tot · Stimme verbraucht",
	"game.life.doubleDeadVoteAvailableShort": "Doppelt tot · Stimme verfügbar",
	"game.life.doubleDeadVoteSpentShort": "Doppelt tot · Stimme verbraucht",
	"game.noRole": "Keine Rull",
	"game.team": "Team",
	"game.rolesWithoutTeam": "Ohne Team",
	"game.role.actual": "Tatsächliche Rull",
	"game.role.shown": "Gezeigte Rull",
	"game.role.night": "Nachtrolle",
	"game.role.claimed": "Behauptete Rull",
	"game.statuses": "Zustände",
	"game.status": "Zustand",
	"game.statusDuration": "Nacht {from}–{until}",
	"game.openEnded": "offen",
	"game.newStatus": "Neuer Zustand",
	"game.deletePlayer": "Speler löschen",
	"game.player": "Speler",
	"game.selectPlayer": "Speler auswählen …",
	"game.addPlayer": "+ Speler",
	"game.deleteEmptySeat": "Leeren Sittplatz löschen",
	"game.emptySeat": "Dieser Sittplatz ist leer.",
	"game.selectSeatPrompt": "Sittplatz auswählen.",
	"game.playerWithName": "Speler: {name}",
	"game.deleteQuestion": "löschen?",
	"game.newSeatAfter": "neuen Sittplatz nach",
	"game.addQuestion": "ergänzen?",
	"game.seatActionCancel": "Abbruch",
	"game.unsavedTitle": "Speel noch nich sekert.",
	"game.saveAndExit": "Speel speichern & beenden",
	"game.exitWithoutSaving": "Speel ohne speichern beenden",
	"game.saveFailedTitle": "Datei kunn nich sekert warrt.",
	"game.targetExists": "Unter diesem Namen existiert bereits eine Datei.",
	"game.saveRecoveryQuestion":
		"Was möchten Sie mit dem fehlgeschlagenen Speichervorgang tun?",
	"game.storageCommandInactive": "Der Speicherbefehl ist nich mehr aktiv.",
	"game.decideLater": "Später entscheiden",
	"game.setup": "Setup",
	"game.nightNumber": "Nacht {number}",
	"game.dayNumber": "Dag {number}",
	"game.backToGame": "Zurück zum Speel",
	"game.log.title": "Log",
	"game.log.empty": "Noch keen Logeinträge.",
	"game.log.timeAdvanced": "Tiet weitergeschaltet: {oldTime} → {newTime}.",
	"game.log.timeRewound": "Tiet zurückgeschaltet: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Lebensstatus von {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "Zustand {status} auf {player} angewendet.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} Rull zufällig verteilt.",
			other: "{count} Rullen zufällig verteilt.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} ausgewählte Rull zufällig verteilt.",
			other: "{count} ausgewählte Rullen zufällig verteilt.",
		},
	},
	"game.log.seatMoved":
		"Speler {playerName} von Sitz {fromSeat} auf Sitz {toSeat} verschoben.",
	"game.log.seatsSwapped": "Sitz {seatA} und Sitz {seatB} getauscht.",
	"game.log.playerAppended": "Speler {playerName} an Sitz {toSeat} gesetzt.",
	"game.log.playerInserted": "Speler {playerName} an Sitz {toSeat} eingefügt.",
	"game.log.playerRemoved": "Speler {playerName} von Sitz {fromSeat} entfernt.",
	"game.log.seatOrderChanged": "Sittordnen geändert.",
	"game.roleReveal.navigation": "Rollendarstellung",
	"game.roleReveal.prompt":
		"Zeige {player} (Platz {seat}) seine Rull. Tippen zum Zeigen.",
	"game.overview.seat": "Sitz",
	"game.overview.role": "Rull",
	"game.sourceAndTarget": "Quelle/Ziel",
	"game.source": "Quelle",
	"game.target": "Ziel",
	"game.overview.playerAccessible": "{name}, Sittplatz {seat}{marker}",
	"game.overview.shownRole": "Gezeigt: {role}",
	"game.overview.nightRole": "Nacht: {role}",
	"game.night.noActiveRoles": "Keine nachtaktiven Rullen für diese Nacht.",
	"game.night.actionFor": "Aktion für {player}",
	"game.night.action": "Aktion",
	"game.night.on": "auf",
	"game.night.targetPlayer": "Zielspieler",
	"game.night.noEffect": "Die Aktion hatte keen Wirkung.",
	"game.night.execute": "Ausführen",
	"game.night.kill": "Tötet",
	"game.night.resurrect": "Belebt wieder",
	"game.action.kill": "Töten",
	"game.action.resurrect": "Wiederbeleben",
	"game.action.applyStatus": "Zustand anwenden",
	"game.action.unknown": "unbekannte Aktion (interner Code: {action})",
	"game.life.dead": "Tot",
	"game.warning.playerNotFound": "Speler „{playerId}“ existiert nich.",
	"game.warning.statusNotFound": "Zustand „{statusId}“ existiert nich.",
	"game.warning.actorNotFound": "Speler „{playerId}“ existiert nich.",
	"game.warning.targetNotFound": "Zielspieler „{playerId}“ existiert nich.",
	"game.warning.actualRoleNotFound":
		"Für Speler „{playerId}“ wöör keen tatsächliche Rull gefunden.",
	"game.warning.abilityAmbiguous":
		"Die Fähigkeit von Rull „{roleName}“ ist nich eindeutig.",
	"game.warning.statusAmbiguous":
		"Der anzuwendende Zustand ist nich eindeutig.",
	"game.warning.voteAlreadySpent": "Die Geisterstimme wöör bereits ausgegeben.",
	"game.warning.abilityNotAllowed":
		"Rull „{roleName}“ erlaubt die Aktion „{action}“ nich.",
	"game.warning.statusNotAllowed":
		"Rull „{roleName}“ darf Zustand „{statusId}“ nich anwenden.",
	"game.statusEditor.title": "Zustand bearbeiten",
	"game.statusEditor.status": "Zustand",
	"game.statusEditor.fromNight": "Von Nacht",
	"game.statusEditor.untilNight": "Bis Nacht",
	"game.statusEditor.note": "Notiz",
	"game.playerName": "Spielername",
	"recovery.kind.game": "Spielstand",
	"recovery.kind.template": "Vörlaag",
	"recovery.kind.ruleSet": "Regelwark",
	"recovery.backupFile": "Backup-Datei",
	"recovery.temporaryFile": "temporäre Wiederherstellungsdatei",
	"recovery.incompleteSave": "Unvollständiger Speichervorgang",
	"recovery.openCount": " ({count} offen)",
	"recovery.orphanedFile":
		"Eine {recoveryFile} wöör gefunden, aber die zugehörige Datei für {kind} fehlt.",
	"recovery.twoFiles":
		"Für {kind} „{id}“ wöörn eine alte und möglicherweise eine neue Datei gefunden.",
	"recovery.keepOld": "Alte Datei behalten",
	"recovery.keepNew": "Neue Datei behalten",
	"recovery.keepBothFiles": "Beide Dateien behalten",
	"recovery.exportBrokenFile": "Fehlerhafte Datei exportieren",
	"recovery.decideLater": "Später entscheiden",
	"recovery.invalidObjectTitle": "Fehlerhaftes gespeichertes Objekt erkannt",
	"recovery.affectedObject": "Betroffenes Objekt ({kind}): „{reference}“",
	"recovery.file": "Datei",
	"recovery.suggestedFileName": "Vorgeschlagener Dateiname",
	"recovery.repairObject": "Objekt reparieren",
	"recovery.repairFileName": "Dateinamen reparieren",
	"recovery.exportObject": "Objekt exportieren",
	"recovery.deleteObject": "Objekt löschen",
	"recovery.reason.invalidRuleSet":
		"Das gespeicherte Regelwark hat keen gültige Struktur.",
	"recovery.reason.invalidFileName":
		"Die JSON-Datei entspricht nich den Namenskonventionen.",
	"recovery.reason.decodeFailed": "Die Datei kunn nich dekodiert warrt.",
	"recovery.reason.invalidJson": "Die Datei enthält keen gültiges JSON.",
	"recovery.reason.invalidTemplate": "Das JSON ist keen gültige Vörlaag.",
	"recovery.reason.invalidGame": "Das JSON ist keen gültige Spieldatei.",
	"recovery.rememberDecision":
		"Entscheidung merken und für alle Fehlermeldungen des gleichen Typs anwenden",
	"recovery.library.missing": "Die Bibliothek wöör nich gefunden.",
	"recovery.library.orphanedTemporary":
		"Eine temporäre Wiederherstellungsdatei wöör gefunden, aber die zugehörige Bibliothek fehlt.",
	"recovery.library.orphanedBackup":
		"Eine Backup-Datei wöör gefunden, aber die zugehörige Bibliothek fehlt.",
	"recovery.library.decodeFailed":
		"Die Bibliotheksdatei kunn nich dekodiert warrt.",
	"recovery.library.invalidJson":
		"Die Bibliotheksdatei enthält keen gültiges JSON.",
	"recovery.library.invalidRuleSet":
		"Die Bibliothek enthält ein ungültiges Regelwark.",
	"recovery.library.invalidDocument": "Das JSON ist keen gültige Bibliothek.",
	"recovery.library.title": "Bibliothek kann nich gelesen warrt",
	"recovery.library.restoreBackup": "Backup wiederherstellen",
	"recovery.library.repair": "Library reparieren",
	"recovery.library.createEmpty": "Leere Library neu erstellen",
	"recovery.library.export": "Library exportieren",
	"rolesForShowing.title": "Rullen, die gezeigt warrt",
	"rolesForShowing.closePreview": "Anzeige schließen",
	"rolesForShowing.freeText": "Freitext",
	"rolesForShowing.roles": "Rullen",
	"rolesForShowing.removeRole": "{name} entfernen",
	"rolesForShowing.empty": "Noch keen Rullen ausgewählt.",
	"rolesForShowing.addRole": "＋ Rull",
	"rolesForShowing.showSymbol": "Rollensymbol anzeigen",
	"rolesForShowing.preview": "Anzeigen",
	"rolesForShowing.addRoleTitle": "Rull hinzufügen",
	"roleDistribution.title": "Rullen zufällig vergeben",
	"roleDistribution.teamDistribution": "Teamverteilung",
	"roleDistribution.roleSelection": "Rollenauswahl",
	"roleDistribution.type": "Art der Rollenverteilung",
	"roleDistribution.random.title": "Zufällige Rullen zufällig verteilen",
	"roleDistribution.random.detail": "Teamgrößen festlegen und Rullen ziehen",
	"roleDistribution.selected.title": "Ausgewählte Rullen zufällig verteilen",
	"roleDistribution.selected.detail":
		"Konkrete Rullen auswählen und zufällig zuweisen",
	"roleDistribution.manual.title": "Rullen manuell verteilen",
	"roleDistribution.manual.detail":
		"Rullen anschließend im Spielbildschirm festlegen",
	"roleDistribution.overwriteRunning":
		"Das Speel läuft bereits. Vorhandene tatsächliche, gezeigte und Nachtrollen warrt überschrieben.",
	"roleDistribution.overwriteAssigned":
		"Bereits vergebene Rullen warrt überschrieben.",
	"roleDistribution.redistribute": "Rullen neu verteilen",
	"roleDistribution.uniqueRoleMultiple":
		"Einzigartige Rull mehrfach ausgewählt",
	"roleDistribution.decrease": "{name} verringern",
	"roleDistribution.count": "Tall {name}",
	"roleDistribution.increase": "{name} erhöhen",
	"roleDistribution.freePlayers": "Freie Speler",
	"roleDistribution.distribute": "Rullen verteilen",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: "Role distribution failed: {count} player was requested for team “{teamName}”, but the team has no roles.",
			other:
				"Role distribution failed: {count} players were requested for team “{teamName}”, but the team has no roles.",
		},
	}, // This value isn't accurate translated, yet.
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: "Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there is only {count} distinct role and no repeatable role.",
			other:
				"Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there are only {count} distinct roles and no repeatable role.",
		},
	}, // This value isn't accurate translated, yet.
	"scenarioEditor.objectType": "Objektart",
	"scenarioEditor.teams": "Teams",
	"scenarioEditor.roles": "Rullen",
	"scenarioEditor.players": "Speler",
	"scenarioEditor.statuses": "Zustände",
	"scenarioEditor.readingDetails": "Details warrt gelesen …",
	"scenarioEditor.create": "＋ Erstellen",
	"scenarioEditor.new.teams": "Neues Team",
	"scenarioEditor.new.roles": "Neue Rull",
	"scenarioEditor.new.players": "Nieg Speler",
	"scenarioEditor.new.statuses": "Neuer Zustand",
	"scenarioEditor.saveChange": "Änderung speichern",
	"scenarioEditor.saveAsNewRuleSet": "Änderung im neuen Regelwark speichern",
	"scenarioEditor.saveAsNewTemplate": "Änderung in neuer Vörlaag speichern",
	"scenarioEditor.newGameWithRuleSet": "Nieg Speel mit diesem Regelwark",
	"scenarioEditor.newGameFromTemplate": "Nieg Speel aus dieser Vörlaag",
	"scenarioEditor.saveCopy": "Als Kopie speichern",
	"scenarioEditor.unsavedChanges": "Änderungen noch nich sekert.",
	"scenarioEditor.unsavedRuleSet": "Regelwark noch nich gesichert.",
	"scenarioEditor.unsavedTemplate": "Vörlaag noch nich gesichert.",
	"scenarioEditor.saveAndContinue": "Save & continue", // This value isn't accurate translated, yet.
	"scenarioEditor.continueWithoutSaving": "Continue without saving", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "Sekern & Beenden",
	"scenarioEditor.exitWithoutSaving": "Beenden ohne Sekern",
	"scenarioEditor.editDetails": "Details bearbeiten",
	"scenarioEditor.closeDetails": "Detailansicht schließen",
	"scenarioEditor.displayName": "DisplayName ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "Team-Reihenfolge",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration": "Standarddauer in Nächten (0 = unendlich)",
	"scenarioEditor.team": "Team",
	"scenarioEditor.firstNightOrder": "Reihenfolge in 1. Nacht",
	"scenarioEditor.otherNightOrder": "Reihenfolge ab 2. Nacht",
	"scenarioEditor.unique": "Einzigartig?",
	"scenarioEditor.activeAbilities": "Aktive Fähigkeiten",
	"scenarioEditor.canKill": "Kann töten",
	"scenarioEditor.canResurrect": "Kann wiederbeleben",
	"scenarioEditor.canApplyStatuses": "Kann Zustände verteilen",
	"scenarioEditor.noStatuses": "Es sind noch keen Zustände definiert.",
	"scenarioEditor.unicodeSymbol": "Unicode-Symbol",
	"scenarioEditor.unicodePreview": "Unicode-Vorschau",
	"scenarioEditor.useColor": "Farbe bruken",
	"scenarioEditor.editColor": "Farbe bearbeiten",
	"scenarioEditor.colorPickerTitle": "Farbe auswählen",
	"scenarioEditor.colorCode": "RGB-Hexcode",
	"scenarioEditor.colorPreview": "Farbdarstellung",
	"scenarioEditor.apply": "Übernehmen",
	"scenarioEditor.deleteQuestion": "„{name}“ wirklich löschen?",
	"scenarioEditor.workingCopy": "Arbeitskopie",
	"app.closeError": "Fehlermeldung schließen",
	"app.exited": "App wöör beendet.",
	"app.restart": "App neu starten",
	"appError.checkFiles": "Dateien kunnen nich geprüft warrt.",
	"appError.settingsUpdate": "Instellungen kunnen nich geändert warrt.",
	"appError.settingsOpen": "Instellungen kunnen nich geöffnet warrt.",
	"appError.continueLastGame": "Das letzte Speel kunn nich fortgesetzt warrt.",
	"appError.continueGame": "Das Speel kunn nich fortgesetzt warrt.",
	"appError.openPreparedGame":
		"Das vorbereitete Speel kunn nich geöffnet warrt.",
	"appError.restoreOldFile":
		"Die alte Datei kann nich wiederhergestellt warrt.",
	"appError.retryStorageCommand":
		"Der Speicherbefehl kann nich wiederholt warrt.",
	"appError.finishStorageCommand":
		"Der Speicherbefehl kann nich abgeschlossen warrt.",
	"appError.continueStorageCommand":
		"Der Speicherbefehl kann nich fortgesetzt warrt.",
	"appError.saveGamesUnavailable": "Spielstände können nich sekert warrt.",
	"appError.saveTemplatesUnavailable": "Vörlagen können nich sekert warrt.",
	"appError.changeSeatOrder": "Die Sittordnen kunn nich geändert warrt.",
	"appError.savePlayer": "Der Speler kunn nich sekert warrt.",
	"appError.deleteEmptySeat": "Der leere Sittplatz kunn nich gelöscht warrt.",
	"appError.deletePlayer": "Der Speler kunn nich gelöscht warrt.",
	"appError.advanceTime": "Die Spielzeit kunn nich vorgestellt warrt.",
	"appError.rewindTime": "Die Spielzeit kunn nich zurückgestellt warrt.",
	"appError.applyGameChanges":
		"Die Spieländerungen können nich übernommen warrt.",
	"appError.distributeRoles": "Die Rullen können nich verteilt warrt.",
	"startup.initializeFiles": "App-Dateien kunnen nich initialisiert warrt.",
	"startup.repairFileNames": "Interne Dateinamen kunnen nich repariert warrt.",
	"startup.loadSettings":
		"Instellungen kunnen nich geladen warrt. Die Standardwerte warrt verwendet.",
	"startup.rootMissing": "Das HTML-Element mit der ID „root“ fehlt.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
