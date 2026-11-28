import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const norwegianNynorskGuiMessages = {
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
	"common.back": "Tilbake",
	"common.tutorial": "Tutorial",
	"common.cancel": "Avbryt",
	"common.close": "Lukk",
	"common.later": "Senere",
	"common.import": "Importer",
	"common.export": "Eksporter",
	"common.share": "Del",
	"common.rename": "Gi nytt namn",
	"common.duplicate": "Dupliser",
	"common.delete": "Slett",
	"common.deletePermanently": "Slett permanent",
	"common.name": "Namn",
	"common.unknown": "ukjend",
	"common.detailsParenthetical": "(Detaljer)",
	"common.schemaVersion": "Skjemaversjon",
	"common.actionsFor": "Handlinger for",
	"common.moreActionsFor": "Fleire handlingar for {name}",
	"common.cancelImport": "Avbryt import",
	"common.tryRepair": "Prøv å reparera",
	"common.keepBoth": "Behold begge",
	"common.restored": "Gjenopprettet {index}",
	"common.ok": "OK",
	"common.next": "Neste",
	"common.save": "Lagre",
	"common.saving": "Lagrer …",
	"common.select": "Vel …",
	"common.overwrite": "Overskriv",
	"common.retry": "Prøv igjen",
	"common.yes": "Ja",
	"common.no": "Nei",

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

	"home.eyebrow": "Spelleiar",
	"home.mainMenu": "Hovedmeny",
	"home.continueGame": "Fortsett spelet",
	"home.latestSave": "Sist lagra spel",
	"home.noCurrentGame": "Ingen gjeldande spel er tilgjengeleg",
	"home.newGame": "Nytt spel",
	"home.loadGame": "Last inn spel",
	"home.manageScenarios": "Administrer scenario",
	"home.settings": "Innstillinger",
	"home.exitApp": "Avslutt app",
	"home.exitQuestion": "Avslutt appen?",
	"home.exitConfirm": "Avslutt",
	"home.exitAnyway": "Avslutt likevel",
	"home.activeWrites": {
		plural: {
			one: "{count} lagringsoperasjon er framleis aktiv.",
			other: "{count} lagringsoperasjonar er framleis aktive.",
		},
	},

	"newGame.title": "Nytt spel",
	"newGame.startingPoint": "Utgangspunkt",
	"newGame.useRuleSet": "Bruk regelsett ({count})",
	"newGame.ruleSetDetail": "Vel eit nytt tal spelarar og eit namn",
	"newGame.useTemplate": "Bruk mal ({count})",
	"newGame.templateDetail": "Bruk eit førebudd speloppsett",
	"newGame.ruleSet": "Regelsett",
	"newGame.template": "Mal",
	"newGame.noEntries": "Ingen oppføringar tilgjengeleg",
	"newGame.noRuleSets": "Ingen regelsett er tilgjengelege.",
	"newGame.noTemplates": "Ingen malar er tilgjengelege.",
	"newGame.playerCount": "Talet på spelarar",
	"newGame.gameName": "Spelnamn",
	"newGame.generatedName": "Genereres automatisk",
	"newGame.prepare": "Forbered spelet",
	"newGame.noRuleSetSelected": "Ingen regelsett valt.",
	"newGame.noTemplateSelected": "Ingen mal vald.",

	"loadGame.title": "Last inn spel",
	"loadGame.search": "Søk i lagra spel",
	"loadGame.reading": "Leser lagra spel …",
	"loadGame.repairImportQuestion": "Reparer importfila?",
	"loadGame.alreadyExists": "Det lagra spelet finst allereie",
	"loadGame.existingFile": "Eksisterende fil",
	"loadGame.importedFile": "Importert fil",
	"loadGame.overwriteExisting": "Overskriv eksisterande fil",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} speler",
			other: "{count} spelarar",
		},
	},
	"loadGame.loading": "Laster inn …",
	"loadGame.noMatches": "Ingen samsvarande lagra spel funne.",
	"loadGame.deleteQuestion": "Vil du verkeleg slette “{name}”?",
	"loadGame.setup": "Oppsett",
	"loadGame.night": "Natt {number}",
	"loadGame.day": "Dag {number}",
	"loadGame.readError": "Det lagra spelet kunne ikkje lesast.",

	"scenarios.title": "Administrer scenario",
	"scenarios.filter": "Filtrer scenario",
	"scenarios.filter.all": "Alle",
	"scenarios.filter.ruleSets": "Regelsett",
	"scenarios.filter.templates": "Maler",
	"scenarios.ruleSet": "Regelsett",
	"scenarios.template": "Mal",
	"scenarios.reading": "Leser scenario …",
	"scenarios.empty": "Ingen scenario tilgjengelege.",
	"scenarios.create": "Opprett",
	"scenarios.newRuleSet": "Nytt regelsett",
	"scenarios.invalidRuleSet": "Ugyldig regelsett",
	"scenarios.ruleSetVersion": "Versjon {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} lag",
			other: "{count} lag",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} rolle",
			other: "{count} roller",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} plass · {ruleSet}",
			other: "{count} plassar · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Lagret: {date}",
	"scenarios.newWorkingCopy": "Ny arbeidskopi",
	"scenarios.duplicated": "Duplisert",
	"scenarios.detailsReading": "Leser detaljar …",
	"scenarios.loadError": "Scenarioet kunne ikkje lastast inn.",
	"scenarios.exportUnsupported": "Det gjeldande lageret støttar ikkje eksport.",
	"scenarios.exported": "“{name}” eksportert.",
	"scenarios.shared": "“{name}” delt.",
	"scenarios.copySaved": "Ny kopi lagra.",
	"scenarios.changesSaved": "Endringar lagra.",
	"scenarios.justSaved": "Nettopp lagra",
	"scenarios.detailExported": "Scenario eksportert.",
	"scenarios.detailShared": "Scenario delt.",
	"scenarios.deleted": "“{name}” sletta.",
	"scenarios.renamed": "Endret namn til “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” duplisert.",
	"scenarios.restoredRestriction":
		"Ein gjenoppretta mal kan berre *duplikeres eller eksporterast.",
	"scenarios.repairImportQuestion": "Reparer importfila?",
	"scenarios.ruleSetExists": "Regelsettet finst allereie",
	"scenarios.templateExists": "Malen finst allereie",
	"scenarios.existingObject": "Eksisterende objekt",
	"scenarios.importedObject": "Importert objekt",
	"scenarios.overwriteExisting": "Overskriv eksisterande objekt",
	"scenarios.deleteQuestion": "Vil du verkeleg slette “{name}”?",

	"settings.title": "Innstillinger",
	"settings.general": "Generelt",
	"settings.language": "Språk",
	"settings.language.system": "Systemspråk",
	"settings.appearance": "Utseende",
	"settings.theme.system": "System",
	"settings.theme.light": "Lys",
	"settings.theme.dark": "Mørk",
	"settings.duringGame": "Under spelet",
	"settings.hideExpiredStatuses": "Skjul utgåtte statusar",
	"settings.seatCircleNorthFirst": "Orient first seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Clockwise", // This value isn't accurate translated, yet.
	"settings.seatCircleCounterClockwise": "Counterclockwise", // This value isn't accurate translated, yet.
	"settings.keepScreenAwake": "Hold skjermen på",
	"settings.hapticFeedback": "*Haptisk tilbakemelding",
	"settings.autoRotate": "Automatisk rotasjon",
	"settings.accessibility": "Tilgjengelighet",
	"settings.textSize": "Tekststørrelse",
	"settings.textSize.small": "Liten",
	"settings.textSize.standard": "Standard",
	"settings.textSize.large": "Stor",
	"settings.reduceMotion": "Reduser rørsle",
	"settings.data": "Data",
	"settings.createBackup": "Opprett tryggleikskopi",
	"settings.exportLibrary": "Eksporter bibliotek",
	"settings.shareBackup": "Del tryggleikskopi",
	"settings.shareLibrary": "Send biblioteket med ein annan app",
	"settings.backupShared": "Sikkerhetskopi delt.",
	"settings.restoreLibrary": "Gjenopprett bibliotek",
	"settings.replaceLibrary": "Erstatt bibliotek",
	"settings.deleteAllData": "Slett alle data",
	"settings.about": "Om",
	"settings.version": "Versjon",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "View license", // This value isn't accurate translated, yet.
	"settings.copyrightHolder": "Copyright holder", // This value isn't accurate translated, yet.
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Software license", // This value isn't accurate translated, yet.
	"settings.openSourceLicenses": "Tredjepartslisensar",
	"settings.thirdPartyLicensesDescription":
		"Lisensar for biblioteka som blir brukte",
	"settings.licenseNotice":
		"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.", // This value isn't accurate translated, yet.
	"settings.backupCreated": "Sikkerhetskopi av biblioteket oppretta.",
	"settings.restoreComplete": "Biblioteket er fullstendig gjenoppretta.",
	"settings.restoreDiscarded": {
		plural: {
			one: "Biblioteket er gjenoppretta. {count} ugyldig regelsett vart forkasta.",
			other:
				"Biblioteket er gjenoppretta. {count} ugyldige regelsett vart forkasta.",
		},
	},
	"settings.replaceQuestion": "Erstatt heile biblioteket?",
	"settings.replaceDescription":
		"Det gjeldande biblioteket blir erstatta av “{fileName}”.",
	"settings.currentStorageVersion": "Gjeldende *storageVersion",
	"settings.importedStorageVersion": "Importert *storageVersion",
	"settings.unknown": "ukjend",
	"settings.validRuleSets": "Gyldige regelsett",
	"settings.discardedRuleSets": "Regelsett som skal forkastast",
	"settings.invalidRuleSetsDiscarded":
		"Ugyldige regelsett blir forkasta: {ids}",
	"settings.importValidOnly": "Importer berre gyldige",
	"settings.tryRepair": "Prøv å reparera",
	"settings.saveFailedTitle": "Innstillingene kunne ikkje lagrast.",
	"settings.saveFailedQuestion": "Vil du prøva igjen?",

	"error.unknown": "Ukjent feil.",
	"error.technicalDetails": "Tekniske detaljar",
	"error.technicalInline": "Tekniske detaljar: {details}",
	"error.details.copy": "Kopier detaljar",
	"error.details.copied": "Kopiert",
	"error.details.source": "Kilde",
	"error.details.operation": "Operasjon",
	"error.details.subject": "Emne",
	"error.details.reason": "Ã…rsak",
	"error.details.diagnostic": "Diagnose",
	"error.details.type": "Feiltype",
	"error.details.message": "Feilmelding",
	"error.details.cause": "Ã…rsak",
	"error.details.stack": "Stakkspor",
	"error.unexpected": "Uventet programfeil. Rapporter denne feilen.",
	"error.dataNotFound": "Dei lagra dataa kunne ikkje finnast.",
	"error.dataUnreadable": "Dei lagra dataa kan ikkje lesast.",
	"error.storageUnavailable": "Lageret er ikkje tilgjengeleg akkurat no.",
	"error.diskFull": "Lageret er fullt. Frigjer plass, og prøv igjen.",
	"error.writeFailed": "Dataene kunne ikkje lagrast på ein sikker måte.",
	"error.targetExists": "Det finst allereie data på lagringsmålet.",
	"error.invalidFileReference": "Filreferansen er ugyldig.",
	"error.incompleteRecovery": "Gjenopprettingsdataene er ufullstendige.",
	"error.invalidJson": "Filen inneheld ikkje gyldig JSON.",
	"error.invalidDocument": "Filen har ikkje ein gyldig struktur.",
	"error.unsupportedVersion": "Filversjonen blir ikkje støtta.",
	"error.encodingFailed": "Filens koding kunne ikkje lesast.",
	"error.invalidObject": "Det lagra objektet er ugyldig.",
	"error.repairFailed": "Det lagra objektet kunne ikkje reparerast.",
	"error.decisionExpired": "Den spurde avgjerda er ikkje lenger aktiv.",
	"error.decisionRequired":
		"Det trengst ei avgjerd før denne operasjonen kan halda fram.",
	"error.invalidDecision":
		"Denne avgjerda er ikkje tilgjengeleg for den gjeldande operasjonen.",
	"error.wrongObjectKind":
		"Den valde fila inneheld ikkje den forventa objekttypen.",
	"error.invalidValue": "Ein inndataverdi er ugyldig.",
	"error.preconditionNotMet":
		"Operasjonen kan ikkje utførast i gjeldande tilstand.",
	"error.protectedObject":
		"Objektet som er i bruk, kan ikkje endrast eller slettast.",
	"error.entityNotFound": "Det spurde objektet kunne ikkje finnast.",
	"error.unsupportedMediaType": "Den valde filtypen blir ikkje støtta.",
	"error.invalidResourceSource": "Bildekilden er ugyldig.",
	"error.unsafeResourceSource": "Bildekilden vart avvist av tryggingsgrunnar.",
	"error.ruleSetInvalid":
		"Det lagra regelsettet har ikkje ein gyldig struktur.",
	"error.fileNameInvalid": "Filnavnet er ugyldig.",
	"error.savedDataUnreadable": "Dei lagra dataa kunne ikkje lesast.",
	"error.savedDataInvalidJson": "Dei lagra dataa inneheld ikkje gyldig JSON.",
	"error.savedObjectInvalid":
		"Det lagra objektet har ikkje ein gyldig struktur.",
	"error.savedObjectUnsupportedVersion":
		"Versjonen av det lagra objektet blir ikkje støtta.",
	"error.savedObjectEncodingFailed":
		"Kodingen av det lagra objektet kunne ikkje lesast.",
	"error.savedObjectProcessingFailed":
		"Det lagra objektet kunne ikkje behandlast.",
	"error.objectStoreMissing": "Objektlageret kunne ikkje finnast.",
	"error.objectStoreUnreadable": "Objektlageret kunne ikkje lesast.",
	"error.objectStoreInvalidJson": "Objektlageret inneheld ikkje gyldig JSON.",
	"error.objectStoreInvalid": "Objektlageret har ikkje ein gyldig struktur.",
	"error.objectStoreUnsupportedVersion":
		"Objektlagerets versjon blir ikkje støtta.",
	"error.objectStoreEncodingFailed":
		"Objektlagerets koding kunne ikkje lesast.",
	"error.objectStoreProcessingFailed": "Objektlageret kunne ikkje behandlast.",
	"error.newFileMissing": "Den nye fila manglar.",
	"error.incompleteWrite": "Ufullstendig lagringsoperasjon.",
	"error.ruleSetStoreInvalidJson":
		"Regelsettlageret inneheld ikkje gyldig JSON.",
	"error.ruleSetsUnreadable": "Dei lagra regelsetta kunne ikkje lesast.",
	"error.ruleSetStoreInvalid":
		"Regelsettlageret har ikkje ein gyldig struktur.",
	"errorBoundary.eyebrow": "Programfeil",
	"errorBoundary.title": "Grensesnittet kunne ikkje visast.",
	"errorBoundary.retry": "Prøv igjen",

	"success.imported.game": "Det lagra spelet “{name}” vart importert.",
	"success.imported.template": "Malen “{name}” vart importert.",
	"success.imported.ruleSet": "Regelsettet “{name}” vart importert.",
	"success.imported.library": "Biblioteket vart importert.",
	"success.recovered.game": "Det lagra spelet “{name}” vart gjenoppretta.",
	"success.recovered.template": "Malen “{name}” vart gjenoppretta.",
	"success.recovered.ruleSet": "Regelsettet “{name}” vart gjenoppretta.",
	"success.recovered.library": "Biblioteket vart gjenoppretta.",
	"success.restored.library":
		"Biblioteket vart gjenoppretta frå tryggleikskopien.",
	"success.repaired.game": "Det lagra spelet “{name}” vart reparert.",
	"success.repaired.template": "Malen “{name}” vart reparert.",
	"success.repaired.ruleSet": "Regelsettet “{name}” vart reparert.",
	"success.repaired.library": "Biblioteket vart reparert.",

	"repairReport.title": "Bibliotek reparert",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} regelsett vart godkjent.",
			other: "{count} regelsett vart godkjent.",
		},
	},
	"repairReport.removedRuleSets": "Fjernede regelsett",
	"repairReport.removed.notAnObject":
		"Den lagra regelsettoppføringa er ikkje eit objekt.",
	"repairReport.removed.repairFailed": "Regelsettet kunne ikkje reparerast.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Regelsett {ruleSetLabel}: la til manglande statusdefinisjon “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Regelsett {ruleSetLabel}: fjerna ukjende felt ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Lag {index} i {ruleSetLabel}: fjerna ukjende felt ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Rolle {index} i {ruleSetLabel}: fjerna ukjende felt ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"Status {index} i {ruleSetLabel}: fjerna ukjende felt ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Regelsett {storedId}: endra den kolliderande ID-en til “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Erstattet manglande eller ugyldig *ruleSetsById med ein tom behaldar.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Bibliotek: fjerna ukjende felt ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Sette inn eit manglande hermeteikn ved posisjon {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "La til éin manglande avsluttande krøllparentes.",
			other: "La til {count} manglande avsluttande krøllparentesar.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "La til éin manglande innleiande krøllparentes.",
			other: "La til {count} manglande innleiande krøllparentesar.",
		},
	},

	"game.menu.open": "Ã…pne spelmenyen",
	"game.menu.title": "Spillmeny",
	"game.menu.actions": "Spillhandlinger",
	"game.menu.save": "Lagre spelet",
	"game.menu.saveAs": "Lagre spelet som",
	"game.menu.saveAsTemplate": "Lagre spelet som mal",
	"game.menu.exit": "Avslutt spelet",
	"game.menu.manageEntities": "Administrer lag, roller og statusar",
	"game.menu.randomizeRoles": "Tildel roller tilfeldig",
	"game.menu.shufflePlayers": "Bland spelarane",
	"game.menu.rolesForShowing": "Roller som skal visast",
	"game.menu.showLog": "Vis logg",
	"game.menu.settings": "Innstillinger",
	"game.currentGame": "Gjeldende spel",
	"game.unlockSeatOrder": "Lås opp plassrekkjefølgja",
	"game.lockSeatOrder": "Lås plassrekkjefølgja",
	"game.playerOverview": "Spelaroversikt",
	"game.seatOrder": "Plassrekkefølge",
	"game.zoomControls": "Zoom for plassirkel",
	"game.zoomOut": "Zoom ut frå plassirkelen",
	"game.zoomIn": "Zoom inn på plassirkelen",
	"game.zoomLevel": "Zoomnivå: {percent} prosent",
	"game.showSeatCircle": "Vis plassirkel",
	"game.showPlayerOverview": "Vis spelaroversikt",
	"game.seatAccessible": "Plass {seat}{marker}",
	"game.sourceAndTargetSuffix": ", kjelde og mål",
	"game.sourceSuffix": ", kjelde",
	"game.targetSuffix": ", mål",
	"game.deleteSeat": "Slett plass {seat}",
	"game.addPlayerAfterSeat": "Legg til speler etter plass {seat}",
	"game.flow": "Spillforløp",
	"game.showRoles": "Vis roller",
	"game.nightList": "Nattliste",
	"game.seat": "Plass {seat}",
	"game.details": "Detaljer",
	"game.actionsForSeat": "Handlinger for plass {seat}",
	"game.deleteSelectedSeat": "Slett vald plass {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Legg til spelar etter den valde plassen {seat}",
	"game.restoreSplitView": "Gjenopprett delt visning",
	"game.showDetailsFullscreen": "Vis detaljar i fullskjerm",
	"game.manualSeat": "Plassnummer",
	"game.selectSeat": "Vel plass",
	"game.lifeState": "Livsstatus",
	"game.life.alive": "I live",
	"game.life.deadVoteAvailable": "Død – stemma tilgjengeleg",
	"game.life.deadVoteSpent": "Død – stemme brukt",
	"game.life.doubleDeadVoteAvailable": "Dobbelt død – stemma tilgjengeleg",
	"game.life.doubleDeadVoteSpent": "Dobbelt død – stemme brukt",
	"game.life.aliveShort": "I live",
	"game.life.deadVoteAvailableShort": "Død · stemme tilgjengeleg",
	"game.life.deadVoteSpentShort": "Død · stemme brukt",
	"game.life.doubleDeadVoteAvailableShort": "Dobbelt død · stemme tilgjengeleg",
	"game.life.doubleDeadVoteSpentShort": "Dobbelt død · stemme brukt",
	"game.noRole": "Ingen rolle",
	"game.team": "Lag",
	"game.rolesWithoutTeam": "Uten lag",
	"game.role.actual": "Faktisk rolle",
	"game.role.shown": "Vist rolle",
	"game.role.night": "Natterolle",
	"game.role.claimed": "Påstått rolle",
	"game.statuses": "Statuser",
	"game.status": "Status",
	"game.statusDuration": "Natt {from}–{until}",
	"game.openEnded": "open",
	"game.newStatus": "Ny status",
	"game.deletePlayer": "Slett speler",
	"game.player": "Spiller",
	"game.selectPlayer": "Vel spelar …",
	"game.addPlayer": "+ Spiller",
	"game.deleteEmptySeat": "Slett tom plass",
	"game.emptySeat": "Denne plassen er tom.",
	"game.selectSeatPrompt": "Vel ein plass.",
	"game.playerWithName": "Spiller: {name}",
	"game.deleteQuestion": "slette?",
	"game.newSeatAfter": "ny plass etter",
	"game.addQuestion": "leggja til?",
	"game.seatActionCancel": "Avbryt",
	"game.unsavedTitle": "Spillet er ikkje lagra enno.",
	"game.saveAndExit": "Lagre og avslutt spelet",
	"game.exitWithoutSaving": "Avslutt spelet utan å lagra",
	"game.saveFailedTitle": "Filen kunne ikkje lagrast.",
	"game.targetExists": "Det finst allereie ei fil med dette namnet.",
	"game.saveRecoveryQuestion":
		"Kva vil du gjera med den mislykka lagringsoperasjonen?",
	"game.storageCommandInactive": "Lagringskommandoen er ikkje lenger aktiv.",
	"game.decideLater": "Bestem seinare",
	"game.setup": "Oppsett",
	"game.nightNumber": "Natt {number}",
	"game.dayNumber": "Dag {number}",
	"game.backToGame": "Tilbake til spelet",
	"game.log.title": "Logg",
	"game.log.empty": "Ingen loggoppføringar enno.",
	"game.log.timeAdvanced": "Tiden gjekk fram: {oldTime} → {newTime}.",
	"game.log.timeRewound": "Tiden gjekk tilbake: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Livsstatus for {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "Status {status} vart brukt på {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} rolle vart fordelt tilfeldig.",
			other: "{count} roller vart fordelte tilfeldig.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} vald rolle vart fordelt tilfeldig.",
			other: "{count} valde roller vart fordelte tilfeldig.",
		},
	},
	"game.log.seatMoved":
		"Flyttet speler {playerName} frå plass {fromSeat} til plass {toSeat}.",
	"game.log.seatsSwapped": "Byttet plass {seatA} og plass {seatB}.",
	"game.log.playerAppended": "Plasserte speler {playerName} på plass {toSeat}.",
	"game.log.playerInserted": "Sette inn speler {playerName} på plass {toSeat}.",
	"game.log.playerRemoved": "Fjerna speler {playerName} frå plass {fromSeat}.",
	"game.log.seatOrderChanged": "Plassrekkefølgen vart endra.",
	"game.roleReveal.navigation": "Rolleavsløring",
	"game.roleReveal.prompt":
		"Vis {player} (plass {seat}) rolla deira. Trykk for å visa.",
	"game.overview.seat": "Plass",
	"game.overview.role": "Rolle",
	"game.sourceAndTarget": "Kilde/mål",
	"game.source": "Kilde",
	"game.target": "MÃ¥l",
	"game.overview.playerAccessible": "{name}, plass {seat}{marker}",
	"game.overview.shownRole": "Vist: {role}",
	"game.overview.nightRole": "Natt: {role}",
	"game.night.noActiveRoles": "Ingen nattaktive roller denne natta.",
	"game.night.actionFor": "Handling for {player}",
	"game.night.action": "Handling",
	"game.night.on": "på",
	"game.night.targetPlayer": "MÃ¥lspiller",
	"game.night.noEffect": "Operasjonen hadde ingen effekt.",
	"game.night.execute": "Utfør",
	"game.night.kill": "Dreper",
	"game.night.resurrect": "Gjenoppliver",
	"game.action.kill": "drep",
	"game.action.resurrect": "gjenoppliv",
	"game.action.applyStatus": "påfør status",
	"game.action.unknown": "ukjend handling (intern kode: {action})",
	"game.life.dead": "Død",
	"game.warning.playerNotFound": "Spilleren “{playerId}” finst ikkje.",
	"game.warning.statusNotFound": "Statussen “{statusId}” finst ikkje.",
	"game.warning.actorNotFound": "Spilleren “{playerId}” finst ikkje.",
	"game.warning.targetNotFound": "Målspilleren “{playerId}” finst ikkje.",
	"game.warning.actualRoleNotFound":
		"Det vart ikkje funnen noka faktisk rolle for spelaren “{playerId}”.",
	"game.warning.abilityAmbiguous": "Evnen til rolla “{roleName}” er tvitydig.",
	"game.warning.statusAmbiguous": "Statusen som skal brukast, er tvitydig.",
	"game.warning.voteAlreadySpent": "Spøkelsesstemmen er allereie brukt.",
	"game.warning.abilityNotAllowed":
		"Rollen “{roleName}” tillèt ikkje handlinga “{action}”.",
	"game.warning.statusNotAllowed":
		"Rollen “{roleName}” kan ikkje påføra statusen “{statusId}”.",
	"game.statusEditor.title": "Rediger status",
	"game.statusEditor.status": "Status",
	"game.statusEditor.fromNight": "Frå natt",
	"game.statusEditor.untilNight": "Til og med natt",
	"game.statusEditor.note": "Merknad",
	"game.playerName": "Spelarnamn",

	"recovery.kind.game": "lagra spel",
	"recovery.kind.template": "mal",
	"recovery.kind.ruleSet": "regelsett",
	"recovery.backupFile": "tryggleikskopifil",
	"recovery.temporaryFile": "mellombels gjenopprettingsfil",
	"recovery.incompleteSave": "Ufullstendig lagringsoperasjon",
	"recovery.openCount": "({count} opne)",
	"recovery.orphanedFile":
		"Det vart funne ein {recoveryFile}, men den tilhøyrande fila for {kind} manglar.",
	"recovery.twoFiles":
		"Det vart funne ein gammal og ei kanskje ny fil for {kind} “{id}”.",
	"recovery.keepOld": "Behold gammal fil",
	"recovery.keepNew": "Behold ny fil",
	"recovery.keepBothFiles": "Behold begge filer",
	"recovery.exportBrokenFile": "Eksporter skadd fil",
	"recovery.decideLater": "Bestem seinare",
	"recovery.invalidObjectTitle": "Ugyldig lagra objekt oppdaga",
	"recovery.affectedObject": "Berørt objekt ({kind}): “{reference}”",
	"recovery.file": "Fil",
	"recovery.suggestedFileName": "Foreslått filnamn",
	"recovery.repairObject": "Reparer objekt",
	"recovery.repairFileName": "Reparer filnamn",
	"recovery.exportObject": "Eksporter objekt",
	"recovery.deleteObject": "Slett objekt",
	"recovery.reason.invalidRuleSet":
		"Det lagra regelsettet har ikkje ein gyldig struktur.",
	"recovery.reason.invalidFileName":
		"JSON-fila følgjer ikkje namnekonvensjonane.",
	"recovery.reason.decodeFailed": "Filen kunne ikkje dekodast.",
	"recovery.reason.invalidJson": "Filen inneheld ikkje gyldig JSON.",
	"recovery.reason.invalidTemplate": "JSON-dataa er ikkje ein gyldig mal.",
	"recovery.reason.invalidGame": "JSON-dataa er ikkje eit gyldig lagra spel.",
	"recovery.rememberDecision":
		"Husk denne avgjerda og bruk den på alle feil av same type",
	"recovery.library.missing": "Biblioteket kunne ikkje finnast.",
	"recovery.library.orphanedTemporary":
		"Det vart funne ei mellombels gjenopprettingsfil, men det tilhøyrande biblioteket manglar.",
	"recovery.library.orphanedBackup":
		"Det vart funne ei tryggleikskopifil, men det tilhøyrande biblioteket manglar.",
	"recovery.library.decodeFailed": "Bibliotekfilen kunne ikkje dekodast.",
	"recovery.library.invalidJson": "Bibliotekfilen inneheld ikkje gyldig JSON.",
	"recovery.library.invalidRuleSet":
		"Biblioteket inneheld eit ugyldig regelsett.",
	"recovery.library.invalidDocument":
		"JSON-dataa er ikkje eit gyldig bibliotek.",
	"recovery.library.title": "Biblioteket kan ikkje lesast",
	"recovery.library.restoreBackup": "Gjenopprett tryggleikskopi",
	"recovery.library.repair": "Reparer bibliotek",
	"recovery.library.createEmpty": "Opprett nytt tomt bibliotek",
	"recovery.library.export": "Eksporter bibliotek",

	"rolesForShowing.title": "Roller som skal visast",
	"rolesForShowing.closePreview": "Lukk førehandsvisning",
	"rolesForShowing.freeText": "Fritekst",
	"rolesForShowing.roles": "Roller",
	"rolesForShowing.removeRole": "Fjern {name}",
	"rolesForShowing.empty": "Ingen roller valde enno.",
	"rolesForShowing.addRole": "＋ Rolle",
	"rolesForShowing.showSymbol": "Vis rollesymbol",
	"rolesForShowing.preview": "Forhåndsvisning",
	"rolesForShowing.addRoleTitle": "Legg til rolle",

	"roleDistribution.title": "Tildel roller tilfeldig",
	"roleDistribution.teamDistribution": "Lagfordeling",
	"roleDistribution.roleSelection": "Rollevalg",
	"roleDistribution.type": "Metode for rollefordeling",
	"roleDistribution.random.title": "Fordel tilfeldige roller tilfeldig",
	"roleDistribution.random.detail": "Angi lagstorleikar, og trekk roller",
	"roleDistribution.selected.title": "Fordel valde roller tilfeldig",
	"roleDistribution.selected.detail":
		"Vel visse roller, og tildel dei tilfeldig",
	"roleDistribution.manual.title": "Tildel roller \nmanuelt",
	"roleDistribution.manual.detail": "Tildel roller seinare på spelskjermen",
	"roleDistribution.overwriteRunning":
		"Spillet er allereie i gang. Eksisterande faktiske, viste og nattroller blir overskrivne.",
	"roleDistribution.overwriteAssigned":
		"Roller som allereie er tildelt, blir overskriven.",
	"roleDistribution.redistribute": "Fordel roller på \nnytt",
	"roleDistribution.uniqueRoleMultiple": "Unik rolle valt meir enn éin gong",
	"roleDistribution.decrease": "Reduser {name}",
	"roleDistribution.count": "Talet på for {name}",
	"roleDistribution.increase": "Øyker {name}",
	"roleDistribution.freePlayers": "Ikkje-tildelte spelarar",
	"roleDistribution.distribute": "Fordel roller",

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
	"scenarioEditor.objectType": "Objekttype",
	"scenarioEditor.teams": "Lag",
	"scenarioEditor.roles": "Roller",
	"scenarioEditor.players": "Spillere",
	"scenarioEditor.statuses": "Statuser",
	"scenarioEditor.readingDetails": "Leser detaljar …",
	"scenarioEditor.create": "＋ Opprett",
	"scenarioEditor.new.teams": "Nytt lag",
	"scenarioEditor.new.roles": "Ny rolle",
	"scenarioEditor.new.players": "Ny spelar",
	"scenarioEditor.new.statuses": "Ny status",
	"scenarioEditor.saveChange": "Lagre endring",
	"scenarioEditor.saveAsNewRuleSet": "Lagre endring som eit nytt regelsett",
	"scenarioEditor.saveAsNewTemplate": "Lagre endring som ein ny mal",
	"scenarioEditor.newGameWithRuleSet": "Nytt spel med dette regelsettet",
	"scenarioEditor.newGameFromTemplate": "Nytt spel frå denne malen",
	"scenarioEditor.saveCopy": "Lagre som kopi",
	"scenarioEditor.unsavedChanges": "Endringane er ikkje lagra enno.",
	"scenarioEditor.unsavedRuleSet": "Regelsettet er ikkje lagra enno.",
	"scenarioEditor.unsavedTemplate": "Malen er ikkje lagra enno.",
	"scenarioEditor.saveAndContinue": "Save & continue", // This value isn't accurate translated, yet.
	"scenarioEditor.continueWithoutSaving": "Continue without saving", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "Lagre og avslutt",
	"scenarioEditor.exitWithoutSaving": "Avslutt utan å lagra",
	"scenarioEditor.editDetails": "Rediger detaljar",
	"scenarioEditor.closeDetails": "Lukk *detaljevisning",
	"scenarioEditor.displayName": "Visningsnamn ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "Lagrekkefølge",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration": "Standardvarighet i netter (0 = uendeleg)",
	"scenarioEditor.team": "Lag",
	"scenarioEditor.firstNightOrder": "Rekkefølge den første natta",
	"scenarioEditor.otherNightOrder": "Rekkefølge frå andre natt",
	"scenarioEditor.unique": "Unik?",
	"scenarioEditor.activeAbilities": "Aktive evnar",
	"scenarioEditor.canKill": "Kan drepa",
	"scenarioEditor.canResurrect": "Kan gjenoppliva",
	"scenarioEditor.canApplyStatuses": "Kan påføra statusar",
	"scenarioEditor.noStatuses": "Det er enno ikkje definert nokon statusar.",
	"scenarioEditor.unicodeSymbol": "Unicode-symbol",
	"scenarioEditor.unicodePreview": "Unicode-førehandsvisning",
	"scenarioEditor.useColor": "Bruk farge",
	"scenarioEditor.editColor": "Rediger farge",
	"scenarioEditor.colorPickerTitle": "Vel farga",
	"scenarioEditor.colorCode": "*RGB-hekskode",
	"scenarioEditor.colorPreview": "Fargeforhåndsvisning",
	"scenarioEditor.apply": "Bruk",
	"scenarioEditor.deleteQuestion": "Vil du verkeleg slette “{name}”?",
	"scenarioEditor.workingCopy": "Arbeidskopi",

	"app.closeError": "Lukk feilmelding",
	"app.exited": "Appen er avslutta.",
	"app.restart": "Start appen på \nnytt",
	"appError.checkFiles": "Filene kunne ikkje kontrollerast.",
	"appError.settingsUpdate": "Innstillingene kunne ikkje endrast.",
	"appError.settingsOpen": "Innstillingene kunne ikkje opnast.",
	"appError.continueLastGame": "Det siste spelet kunne ikkje haldast fram.",
	"appError.continueGame": "Spillet kunne ikkje haldast fram.",
	"appError.openPreparedGame": "Det førebudde spelet kunne ikkje opnast.",
	"appError.restoreOldFile": "Den gamle fila kunne ikkje gjenopprettast.",
	"appError.retryStorageCommand":
		"Lagringskommandoen kan ikkje prøvast på nytt.",
	"appError.finishStorageCommand": "Lagringskommandoen kan ikkje fullførast.",
	"appError.continueStorageCommand":
		"Lagringskommandoen kan ikkje haldast fram.",
	"appError.saveGamesUnavailable": "Lagrede spel kan ikkje lagrast.",
	"appError.saveTemplatesUnavailable": "Maler kan ikkje lagrast.",
	"appError.changeSeatOrder": "Plassrekkefølgen kunne ikkje endrast.",
	"appError.savePlayer": "Spilleren kunne ikkje lagrast.",
	"appError.deleteEmptySeat": "Den tomme plassen kunne ikkje slettast.",
	"appError.deletePlayer": "Spilleren kunne ikkje slettast.",
	"appError.advanceTime": "Speltida kunne ikkje flyttast fram.",
	"appError.rewindTime": "Speltida kunne ikkje spolast tilbake.",
	"appError.applyGameChanges": "Spelendringane kunne ikkje brukast.",
	"appError.distributeRoles": "Rollene kunne ikkje fordelast.",
	"startup.initializeFiles": "Appfilene kunne ikkje initialiserast.",
	"startup.repairFileNames": "Interne filnamn kunne ikkje reparerast.",
	"startup.loadSettings":
		"Innstillingene kunne ikkje lastast inn. Standardverdiane blir brukte.",
	"startup.rootMissing": "HTML-elementet med ID-en “*root” manglar.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
