import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const fijianGuiMessages = {
	"audio.title": "Audio",
	"audio.description":
		"Ivakatagi malumu ena siga kei na bogi, kei na rorogo lekaleka ni veisau na veiwasewase.",
	"audio.music": "Ivakatagi ni taudaku",
	"audio.effects": "Sound effects",
	"audio.volume": "Volume",
	"audio.musicVolume": "Music volume",
	"audio.effectsVolume": "Effects volume",
	"audio.start": "Tekivu na rorogo",
	"audio.unavailable": "Audio is not available on this device.",
	"common.back": "Lesu tale",
	"common.tutorial": "Tutorial",
	"common.cancel": "Biuta laivi",
	"common.close": "Voleka",
	"common.later": "Muri",
	"common.import": "Ivoli",
	"common.export": "Volitaki",
	"common.share": "Ivotavota",
	"common.rename": "Vakayacana tale",
	"common.duplicate": "Vakaruataki",
	"common.delete": "Bokoca",
	"common.deletePermanently": "Bokoca vakadua",
	"common.name": "Yaca",
	"common.unknown": "sega ni kilai",
	"common.detailsParenthetical": "(Itukutuku matailalai)",
	"common.schemaVersion": "Vakadewa ni ituvatuva",
	"common.actionsFor": "Cakacaka me baleta na",
	"common.moreActionsFor": "E levu tale na ka me baleta na {name}",
	"common.cancelImport": "Bokoca na vakacuru ilavo",
	"common.tryRepair": "Tovolea mo vakavinakataka",
	"common.keepBoth": "Maroroya ruarua",
	"common.restored": "Vakalesui mai {index}",
	"common.ok": "VINAKA",
	"common.next": "Tarava",
	"common.save": "Maroroi",
	"common.saving": "Vakabula ...",
	"common.select": "Digia …",
	"common.overwrite": "Vola tale",
	"common.retry": "Tovolea tale",
	"common.yes": "Io",
	"common.no": "Sega",

	"emoji.search": "Search emojis", // Not translated yet
	"emoji.search_label": "Vakasaqara na Emoji",
	"emoji.pick": "Select an emoji", // Not translated yet
	"emoji.no_results": "No matching emojis found.", // Not translated yet
	"emoji.clear_search": "Clear search field", // Not translated yet
	"emoji.results": {
		plural: {
			one: "{count} search result", // Not translated yet
			two: "{count} search results", // Not translated yet
			few: "{count} search results", // Not translated yet
			other: "{count} search results", // Not translated yet
		},
	},
	"emoji.category_navigation": "Emoji categories", // Not translated yet
	"emoji.reactions": "Emoji reactions", // Not translated yet
	"emoji.expand_reactions": "Vakaraitaka na emoji kece",
	"emoji.loading": "Loading emoji picker …", // Not translated yet
	"emoji.loading_error":
		"E sega ni rawa ni vakavodoki na dau digitaka na emoji.",
	"emoji.retry_loading": "Retry loading", // Not translated yet
	"emoji.skinTone.neutral": "Skin tone: neutral", // Not translated yet
	"emoji.skinTone.light": "Tono de la piel: ligera",
	"emoji.skinTone.mediumLight": "Tono de la piel: luz mediana",
	"emoji.skinTone.medium": "Tono de piel: medio",
	"emoji.skinTone.mediumDark": "Tono de piel: medio oscuro",
	"emoji.skinTone.dark": "Tono de piel: oscuro",

	"emoji.category.smileys_people": "tamata & yago",
	"emoji.category.animals_nature": "animals & nature", // Not translated yet
	"emoji.category.food_drink": "kakana kei na gunu",
	"emoji.category.travel_places": "travel & places", // Not translated yet
	"emoji.category.activities": "ka e vakayacori",
	"emoji.category.objects": "objects", // Not translated yet
	"emoji.category.symbols": "symbols", // Not translated yet
	"emoji.category.flags": "flags", // Not translated yet
	"emoji.category.suggested": "Frequently Used", // Not translated yet
	"emoji.category.custom": "Emoji vakaitaukei",
	"emoji.category.suggested_recent": "Recently Used", // Not translated yet
	"emoji.category.preview_mood": "What's your mood?", // Not translated yet

	"home.eyebrow": "Dauniveiliutaki ni qito",
	"home.mainMenu": "Menu levu",
	"home.continueGame": "Tomana tikoga na qito",
	"home.latestSave": "Qito vakabulai vou duadua",
	"home.noCurrentGame": "Sega ni dua na qito ena gauna oqo",
	"home.newGame": "Qito vou",
	"home.loadGame": "Vakavodoki qito",
	"home.manageScenarios": "Lewa na ituvaki",
	"home.settings": "Tuvatuva",
	"home.exitApp": "Biuta na app",
	"home.exitQuestion": "Biuta na app?",
	"home.exitConfirm": "Curu i tuba",
	"home.exitAnyway": "Biuta vakadua",
	"home.activeWrites": {
		plural: {
			one: "{count} na cakacaka ni vakabula itukutuku e se cakacaka tikoga.",
			two: "{count} na cakacaka ni vakabulai ni itukutuku e se cakacaka tikoga.",
			few: "{count} na cakacaka ni vakabulai ni itukutuku e se cakacaka tikoga.",
			other: "{count} na cakacaka ni vakabula itukutuku e se cakacaka tikoga.",
		},
	},

	"newGame.title": "Qito vou",
	"newGame.startingPoint": "Vanua ni tekivu",
	"newGame.useRuleSet": "Vakayagataka na lawa ({count})",
	"newGame.ruleSetDetail":
		"Digitaka e dua na wiliwili vou ni dauqito kei na yaca .",
	"newGame.useTemplate": "Vakayagataka na ivakaraitaki ({count})",
	"newGame.templateDetail":
		"Vakayagataka e dua na ituvatuva ni qito vakarautaki .",
	"newGame.ruleSet": "Lawa vakarautaki",
	"newGame.template": "ivakaraitaki",
	"newGame.noEntries": "E sega ni dua na icurucuru",
	"newGame.noRuleSets": "E sega ni dua na lawa e vakarautaki.",
	"newGame.noTemplates": "E sega ni dua na ivakaraitaki e tiko.",
	"newGame.playerCount": "Wiliwili ni dauqito",
	"newGame.gameName": "Yaca ni qito",
	"newGame.generatedName": "E buli vakataki koya",
	"newGame.prepare": "Vakarautaka na qito",
	"newGame.noRuleSetSelected": "E sega ni dua na lawa e digitaki.",
	"newGame.noTemplateSelected": "Sega ni digitaki na ivakaraitaki.",

	"loadGame.title": "Vakavodoki qito",
	"loadGame.search": "Vakasaqara na qito maroroi",
	"loadGame.reading": "Wilika na qito vakabulai ...",
	"loadGame.repairImportQuestion": "Vakavinakataka na faile ni vakacuru ilavo?",
	"loadGame.alreadyExists": "Sa tu na qito vakabulai",
	"loadGame.existingFile": "Faile sa tu rawa",
	"loadGame.importedFile": "Faile vakacurumi",
	"loadGame.overwriteExisting": "Vola tale na faile sa tu rawa",
	"loadGame.renameToAvailableName":
		"Veisautaka na yaca me dua na yaca e sega ni vakayagataki",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} na dauqito",
			two: "{count} na dauqito",
			few: "{count} na dauqito",
			other: "{count} na dauqito",
		},
	},
	"loadGame.loading": "Vakavodoki ...",
	"loadGame.noMatches": "E sega ni kune e dua na qito vakabulai veiganiti.",
	"loadGame.deleteQuestion": "Mo bokoca dina “ .{name}”?",
	"loadGame.setup": "Tauyavutaki",
	"loadGame.night": "Bogi {number}",
	"loadGame.day": "Siga {number}",
	"loadGame.readError": "E sega ni rawa ni wiliki na qito vakabulai.",

	"scenarios.title": "Lewa na ituvaki",
	"scenarios.filter": "Vakasavasavataka na ituvaki",
	"scenarios.filter.all": "Kece",
	"scenarios.filter.ruleSets": "Seti ni lawa",
	"scenarios.filter.templates": "ivakaraitaki",
	"scenarios.ruleSet": "Lawa vakarautaki",
	"scenarios.template": "ivakaraitaki",
	"scenarios.reading": "Wilika na itukutuku ...",
	"scenarios.empty": "E sega ni dua na ituvaki e rawa.",
	"scenarios.create": "Bulia",
	"scenarios.newRuleSet": "Lawa vou e vakarautaki",
	"scenarios.invalidRuleSet": "Lawa sega ni dodonu",
	"scenarios.ruleSetVersion": "Itabataba {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} timi",
			two: "{count} timi",
			few: "{count} timi",
			other: "{count} timi",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} itavi",
			two: "{count} itavi",
			few: "{count} itavi",
			other: "{count} itavi",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} idabedabe · {ruleSet}",
			two: "{count} idabedabe · {ruleSet}",
			few: "{count} idabedabe · {ruleSet}",
			other: "{count} idabedabe · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Vakabulai: {date}",
	"scenarios.newWorkingCopy": "Kopi vou ni cakacaka",
	"scenarios.duplicated": "Vakaruataki",
	"scenarios.detailsReading": "Wilika na itukutuku matailalai ...",
	"scenarios.loadError": "E sega ni rawa ni vakavodoki na itukutuku.",
	"scenarios.exportUnsupported":
		"Na maroroi ni gauna oqo e sega ni tokona na vakau.",
	"scenarios.exported": "“ .{name}” e vakau yani.",
	"scenarios.shared": "“ .{name}” wasei.",
	"scenarios.copySaved": "Kopi vou e maroroi.",
	"scenarios.changesSaved": "Veisau e vakabulai.",
	"scenarios.justSaved": "Sa vakabulai",
	"scenarios.detailExported": "Vakauta yani na itukutuku.",
	"scenarios.detailShared": "Wasei na ituvaki.",
	"scenarios.deleted": "“ .{name}” sa bokoci.",
	"scenarios.renamed": "Vakayacana tale me “ .{name}”.",
	"scenarios.duplicatedMessage": "“ .{name}” e vakaruataki.",
	"scenarios.restoredRestriction":
		"Na ivakaraitaki vakalesui mai e rawa walega me vakaruataki se vakau yani.",
	"scenarios.repairImportQuestion":
		"Vakavinakataka na faile ni vakacuru ilavo?",
	"scenarios.ruleSetExists": "Sa tu rawa na lawa",
	"scenarios.templateExists": "Sa tiko na ivakaraitaki",
	"scenarios.existingObject": "Na ka sa tu rawa",
	"scenarios.importedObject": "Na ka e kau mai",
	"scenarios.overwriteExisting": "Vola tale na ka sa tu rawa",
	"scenarios.deleteQuestion": "Mo bokoca dina “ .{name}”?",

	"settings.title": "Tuvatuva",
	"settings.general": "Raraba",
	"settings.language": "Vosa",
	"settings.language.system": "Vosa ni ivakarau",
	"settings.appearance": "Irairai",
	"settings.theme.system": "Ivakarau",
	"settings.theme.light": "Rarama",
	"settings.theme.dark": "Butobuto",
	"settings.duringGame": "Ena gauna ni qito .",
	"settings.hideExpiredStatuses": "Vunitaka na ituvaki sa oti na kena gauna",
	"settings.seatCircleNorthFirst":
		"Biuta na imatai ni idabedabe ena dela ni ituvatuva ni idabedabe vakavolivolita.",
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Vakadodonu ki na kaloko",
	"settings.seatCircleCounterClockwise": "Veisaqasaqa kei na kaloko",
	"settings.keepScreenAwake": "Me yadra tiko na sikirini",
	"settings.hapticFeedback": "Vakasama ni Haptic",
	"settings.autoRotate": "Veisau vakataki koya",
	"settings.accessibility": "Rawa ni curu",
	"settings.textSize": "Levu ni ivola",
	"settings.textSize.small": "Lailai",
	"settings.textSize.standard": "Ivakatagedegede",
	"settings.textSize.large": "Levu",
	"settings.reduceMotion": "Vakalailaitaka na toso",
	"settings.data": "Itukutuku",
	"settings.createBackup": "Cakava na veivakadeitaki",
	"settings.exportLibrary": "Vale ni volavola",
	"settings.shareBackup": "Wasea na itukutuku",
	"settings.shareLibrary":
		"Vakauta na valenivola ena kena vakayagataki e dua tale na app .",
	"settings.backupShared": "Sa wasei na veivakabulabulataki.",
	"settings.restoreLibrary": "Vakalesui mai na valenivolavola",
	"settings.replaceLibrary": "Sosomitaka na valenivolavola",
	"settings.deleteAllData": "Bokoca na itukutuku kece",
	"settings.about": "Rauta ni",
	"settings.version": "Itabataba",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "Raica na laiseni",
	"settings.copyrightHolder": "Taukena na dodonu ni taukeni",
	"settings.feedback": "Itukutuku vakalesui",
	"settings.softwareLicense": "Laiseni ni parokaramu ni komipiuta",
	"settings.openSourceLicenses": "Laiseni ni ivurevure dolavi",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"E sega ni vakarautaki na warranty. E rawa ni o vakayagataka, veisautaka, ka veisoliyaka tale na parokaramu ni komipiuta oqo ena ruku ni veivakadonui ni AGPL-3.0-only.",
	"settings.backupCreated": "Sa buli na veivakabulabulataki ni valenivolavola.",
	"settings.restoreComplete": "Vakalesui mai vakaoti na valenivolavola.",
	"settings.restoreDiscarded": {
		plural: {
			one: "Vakalesui mai na valenivolavola. {count} na lawa sega ni dodonu e biu laivi.",
			two: "Vakalesui mai na valenivolavola. {count} na lawa sega ni dodonu era sa biu laivi.",
			few: "Vakalesui mai na valenivolavola. {count} na lawa sega ni dodonu era sa biu laivi.",
			other:
				"Vakalesui mai na valenivolavola. {count} na lawa sega ni dodonu era sa biu laivi.",
		},
	},
	"settings.replaceQuestion": "Vakaisosomitaka na valenivolavola taucoko?",
	"settings.replaceDescription":
		"Na valenivolavola e tiko ena gauna oqo ena sosomitaki ena “ .{fileName}”.",
	"settings.currentStorageVersion": "Na maroroi ni gauna oqo",
	"settings.importedStorageVersion": "Vakavotukanataki ni maroroi",
	"settings.unknown": "sega ni kilai",
	"settings.validRuleSets": "Lawa dodonu",
	"settings.discardedRuleSets": "Lawa e vakarautaki me biu laivi",
	"settings.invalidRuleSetsDiscarded":
		"Ena biu laivi na lawa sega ni dodonu: {ids}",
	"settings.importValidOnly": "Vakacurumi mai e dodonu ga",
	"settings.tryRepair": "Tovolea mo vakavinakataka",
	"settings.saveFailedTitle": "E sega ni rawa ni maroroi na ituvatuva.",
	"settings.saveFailedQuestion": "O na via tovolea tale?",

	"error.unknown": "Cala sega ni kilai.",
	"error.technicalDetails": "Na itukutuku matailalai",
	"error.technicalInline": "Na itukutuku matailalai: {details}",
	"error.details.copy": "Kopitaka na itukutuku matailalai",
	"error.details.copied": "Kopitaki",
	"error.details.source": "Ivurevure",
	"error.details.operation": "Kena caka",
	"error.details.subject": "Ulutaga",
	"error.details.reason": "Vuna",
	"error.details.diagnostic": "Vakadidike",
	"error.details.type": "Mataqali cala",
	"error.details.message": "Itukutuku cala",
	"error.details.cause": "Vuna",
	"error.details.stack": "Vakamuria na itutu",
	"error.unexpected":
		"Cala ni kerekere sega ni namaki. Kerekere mo ripotetaka na cala oqo.",
	"error.dataNotFound": "E sega ni kunei rawa na itukutuku maroroi.",
	"error.dataUnreadable": "Na itukutuku maroroi e sega ni rawa ni wiliki.",
	"error.storageUnavailable": "E sega ni rawa ni maroroi ena gauna oqo.",
	"error.diskFull":
		"Sa sinai tu na maroroi. Vakagalalataka eso na vanua ka tovolea tale.",
	"error.writeFailed": "E sega ni rawa ni vakabulai vakavinaka na itukutuku.",
	"error.targetExists": "Na itukutuku sa tiko ena takete ni maroroi.",
	"error.invalidFileReference": "E sega ni dodonu na itukutuku ni faile.",
	"error.incompleteRecovery":
		"Na itukutuku ni vakabulabulataki e sega ni taucoko.",
	"error.invalidJson": "Na faile e sega ni tiko kina na JSON dodonu.",
	"error.invalidDocument": "Na faile e sega ni dua na kena ituvatuva dodonu.",
	"error.unsupportedVersion": "Na faile ni vakadewa e sega ni tokoni.",
	"error.encodingFailed":
		"E sega ni rawa ni wiliki na faile ni veivakadeitaki.",
	"error.invalidObject": "Na ka e vakabulai e sega ni dodonu.",
	"error.repairFailed": "E sega ni rawa ni vakavinakataki na ka e vakabulai.",
	"error.decisionExpired": "Na vakatulewa e kerei e sa sega ni cakacaka.",
	"error.decisionRequired":
		"E gadrevi e dua na vakatulewa ni bera ni tomani na veiqaravi oqo.",
	"error.invalidDecision":
		"Na vakatulewa oqo e sega ni rawa me baleta na cakacaka ena gauna oqo.",
	"error.wrongObjectKind":
		"Na faile digitaki e sega ni tiko kina na mataqali ka e namaki.",
	"error.invalidValue": "E sega ni dodonu e dua na isau ni vakacuru ilavo.",
	"error.preconditionNotMet":
		"Na cakacaka e sega ni rawa ni vakayacori ena ituvaki ni gauna oqo.",
	"error.protectedObject":
		"Na ka e vakayagataki tiko ena gauna oqo e sega ni rawa ni veisautaki se bokoci.",
	"error.entityNotFound": "E sega ni kunei rawa na ka e kerei.",
	"error.unsupportedMediaType": "Na mataqali faile digitaki e sega ni tokoni.",
	"error.invalidResourceSource": "E sega ni dodonu na ivurevure ni iyaloyalo.",
	"error.unsafeResourceSource":
		"Na ivurevure ni iyaloyalo e a vakasukai ena vuku ni veitaqomaki.",
	"error.ruleSetInvalid":
		"Na lawa vakabulai e sega ni dua na kena ituvatuva dodonu.",
	"error.fileNameInvalid": "E sega ni dodonu na yaca ni faile.",
	"error.savedDataUnreadable": "E sega ni rawa ni wiliki na itukutuku maroroi.",
	"error.savedDataInvalidJson":
		"Na itukutuku maroroi e sega ni tiko kina na JSON dodonu.",
	"error.savedObjectInvalid":
		"Na ka e vakabulai e sega ni dua na kena ituvatuva dodonu.",
	"error.savedObjectUnsupportedVersion":
		"Na itukutuku ni ka vakabulai e sega ni tokoni.",
	"error.savedObjectEncodingFailed":
		"E sega ni rawa ni wiliki na encoding ni ka e vakabulai.",
	"error.savedObjectProcessingFailed":
		"Na ka e vakabulai e sega ni rawa ni vakayagataki.",
	"error.objectStoreMissing": "E sega ni kunei rawa na sitoa ni iyaya.",
	"error.objectStoreUnreadable": "E sega ni rawa ni wiliki na sitoa ni iyaya.",
	"error.objectStoreInvalidJson":
		"Na sitoa ni veika e sega ni tiko kina na JSON dodonu.",
	"error.objectStoreInvalid":
		"Na sitoa ni iyaya e sega ni dua na kena ituvatuva dodonu.",
	"error.objectStoreUnsupportedVersion":
		"Na itukutuku ni sitoa ni ka e sega ni tokoni.",
	"error.objectStoreEncodingFailed":
		"E sega ni rawa ni wiliki na encoding ni sitoa ni ka.",
	"error.objectStoreProcessingFailed":
		"E sega ni rawa ni vakayagataki na sitoa ni iyaya.",
	"error.newFileMissing": "Sa yali na faile vou.",
	"error.incompleteWrite": "Sega ni taucoko na cakacaka ni vakabulai.",
	"error.ruleSetStoreInvalidJson":
		"Na sitoa ni lawa e sega ni tiko kina na JSON dodonu.",
	"error.ruleSetsUnreadable": "Na lawa vakabulai e sega ni rawa ni wiliki.",
	"error.ruleSetStoreInvalid":
		"Na sitoa ni lawa e sega ni dua na kena ituvatuva dodonu.",
	"errorBoundary.eyebrow": "Cala ni kerekere",
	"errorBoundary.title": "E sega ni rawa ni vakaraitaki na veitaratara.",
	"errorBoundary.retry": "Tovolea tale",

	"success.imported.game": "Qito vakabulai “ .{name}” e vakacurumi.",
	"success.imported.template": "iVakaraitaki “{name}” e vakacurumi.",
	"success.imported.ruleSet": "Lawa e vakarautaki “ .{name}” e vakacurumi.",
	"success.imported.library": "Vale ni volavola e vakacurumi.",
	"success.recovered.game": "Qito vakabulai “ .{name}” vakabulai.",
	"success.recovered.template": "iVakaraitaki “{name}” vakabulai.",
	"success.recovered.ruleSet": "Lawa e vakarautaki “ .{name}” vakabulai.",
	"success.recovered.library": "Laivola vakabulai.",
	"success.restored.library":
		"Vakalesui mai na valenivolavola mai na veivakadeitaki.",
	"success.repaired.game": "Qito vakabulai “ .{name}” vakavinakataki.",
	"success.repaired.template": "iVakaraitaki “{name}” vakavinakataki.",
	"success.repaired.ruleSet": "Lawa e vakarautaki “ .{name}” vakavinakataki.",
	"success.repaired.library": "Vakavinakataki na valenivolavola.",

	"repairReport.title": "Vakavinakataki na valenivolavola",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} na lawa e ciqomi.",
			two: "{count} na lawa e ciqomi.",
			few: "{count} na lawa e ciqomi.",
			other: "{count} na lawa e ciqomi.",
		},
	},
	"repairReport.removedRuleSets": "Sa kau laivi na lawa",
	"repairReport.removed.notAnObject":
		"Na lawa maroroi ni seti ni curu e sega ni dua na ka.",
	"repairReport.removed.repairFailed":
		"E sega ni rawa ni vakavinakataki na lawa e vakaturi.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Lawa vakarautaki {ruleSetLabel}: vakaikuritaka na ivakamacala ni ituvaki yali “ .{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Lawa vakarautaki {ruleSetLabel}: vakaotia na vanua e sega ni kilai ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Timi {index} ena {ruleSetLabel}: vakaotia na vanua e sega ni kilai ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Itavi {index} ena {ruleSetLabel}: vakaotia na vanua e sega ni kilai ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"ITuvatuva {index} ena {ruleSetLabel}: vakaotia na vanua e sega ni kilai ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Lawa vakarautaki {storedId}: veisautaki na ID ni veicoqacoqa ki na “ .{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Vakaisosomitaka na yali se sega ni dodonu na lawaSetsById ena dua na koniteina lala.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Valenivolavola: kau tani na vanua e sega ni kilai ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Vakacuruma e dua na ivakatakilakila ni vosa e yali ena itutu {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Vakacurumi e dua na veivakadeitaki ni sogo e yali.",
			two: "Vakacurumi {count} na veivakadeitaki ni sogo yali.",
			few: "Vakacurumi {count} na veivakadeitaki ni sogo yali.",
			other: "Vakacurumi {count} na veivakadeitaki ni sogo yali.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Vakacurumi e dua na brace ni dolavi e yali.",
			two: "Vakacurumi {count} na veivakadeitaki ni dolavi yali.",
			few: "Vakacurumi {count} na veivakadeitaki ni dolavi yali.",
			other: "Vakacurumi {count} na veivakadeitaki ni dolavi yali.",
		},
	},

	"game.menu.open": "Dolava na menu ni qito",
	"game.menu.title": "Menu ni qito",
	"game.menu.actions": "Cakacaka ni qito",
	"game.menu.save": "Maroroya na qito",
	"game.menu.saveAs": "Maroroya na qito me vaka",
	"game.menu.saveAsTemplate": "Maroroya na qito me vaka na ivakaraitaki",
	"game.menu.exit": "Biuta na qito",
	"game.menu.manageEntities": "Vakatulewataka na timi, itavi kei na ituvaki",
	"game.menu.randomizeRoles": "Lesia vakaveitalia na itavi",
	"game.menu.shufflePlayers":
		"Randomly tuvanaka tale na dauqito ena maliwa ni idabedabe taukeni", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "Na itavi me vakaraitaki",
	"game.menu.showLog": "Vakaraitaka na itukutuku",
	"game.menu.settings": "Tuvatuva",
	"game.currentGame": "Qito ena gauna oqo",
	"game.unlockSeatOrder": "Dolava na ota ni dabedabe",
	"game.lockSeatOrder": "Lokataka na ota ni dabedabe",
	"game.playerOverview": "Railesuvi ni dauqito",
	"game.seatOrder": "Ota ni dabedabe",
	"game.zoomControls": "Zoom wavoki ni dabedabe",
	"game.zoomOut": "Zoom mai na maliwa lala ni dabedabe",
	"game.zoomIn": "Vakarabailevutaka ki na maliwa lala ni dabedabe",
	"game.zoomLevel": "Na ivakatagedegede ni Zoom: {percent} na pasede",
	"game.showSeatCircle": "Vakaraitaka na maliwa lala ni dabedabe",
	"game.showPlayerOverview": "Vakaraitaka na dauqito",
	"game.seatAccessible": "Idabedabe {seat}{marker}",
	"game.sourceAndTargetSuffix": ", ivurevure kei na takete .",
	"game.sourceSuffix": ", ivurevure",
	"game.targetSuffix": ", inaki",
	"game.deleteSeat": "Bokoca na idabedabe {seat}",
	"game.addPlayerAfterSeat": "Vakacuruma na dauqito ni oti na idabedabe {seat}",
	"game.flow": "Toso ni qito",
	"game.showRoles": "Vakaraitaka na itavi",
	"game.nightList": "Lisi ni bogi",
	"game.seat": "Idabedabe {seat}",
	"game.details": "Itukutuku matailalai",
	"game.actionsForSeat": "Cakacaka me baleta na idabedabe {seat}",
	"game.deleteSelectedSeat": "Bokoca na idabedabe digitaki {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Vakacuruma na dauqito ni oti na idabedabe digitaki {seat}",
	"game.restoreSplitView": "Vakalesuya mai na rai wasei",
	"game.showDetailsFullscreen":
		"Vakaraitaka na itukutuku matailalai ena sikirini taucoko",
	"game.manualSeat": "Naba ni idabedabe",
	"game.selectSeat": "Digitaka na idabedabe",
	"game.lifeState": "Tuvaki ni bula",
	"game.life.alive": "Bula tiko",
	"game.life.deadVoteAvailable": "Mate – votai rawa .",
	"game.life.deadVoteSpent": "Mate – vota vakayagataki .",
	"game.life.doubleDeadVoteAvailable": "Mate vakarua – sa rawa ni digitaki",
	"game.life.doubleDeadVoteSpent": "Mate vakarua – vakayagataki na vota",
	"game.life.aliveShort": "Bula tiko",
	"game.life.deadVoteAvailableShort": "Mate · vota rawa",
	"game.life.deadVoteSpentShort": "Mate · vota vakayagataki",
	"game.life.doubleDeadVoteAvailableShort": "Mate vakarua · vota rawa",
	"game.life.doubleDeadVoteSpentShort": "Mate vakarua · vota vakayagataki",
	"game.noRole": "Sega na itavi",
	"game.team": "Timi",
	"game.rolesWithoutTeam": "Sega na timi",
	"game.role.actual": "Na itavi dina",
	"game.role.shown": "Vakaraitaka na itavi",
	"game.role.night": "Na itavi ni bogi",
	"game.role.claimed": "Na itavi e kerei",
	"game.statuses": "iTuvaki",
	"game.status": "ITuvatuva",
	"game.statusDuration": "Bogi {from}–{until}",
	"game.openEnded": "dola",
	"game.newStatus": "Tuvaki vou",
	"game.deletePlayer": "Bokoca na dauqito",
	"game.player": "Dauqito",
	"game.selectPlayer": "Digitaka na dauqito ...",
	"game.addPlayer": "+ Dauqito",
	"game.deleteEmptySeat": "Bokoca na idabedabe lala",
	"game.emptySeat": "E lala tu na idabedabe oqo.",
	"game.selectSeatPrompt": "Digitaka e dua na idabedabe.",
	"game.playerWithName": "Dauqito: {name}",
	"game.deleteQuestion": "bokoca?",
	"game.newSeatAfter": "idabedabe vou ni oti na",
	"game.addQuestion": "vakuria?",
	"game.seatActionCancel": "Biuta laivi",
	"game.unsavedTitle": "Game se bera ni vakabulai.",
	"game.saveAndExit": "Maroroya ka biuta na qito",
	"game.exitWithoutSaving": "Biuta na qito ka sega ni vakabulai",
	"game.saveFailedTitle": "E sega ni rawa ni vakabulai na faile.",
	"game.targetExists": "Sa tiko e dua na faile kei na yaca oqo.",
	"game.saveRecoveryQuestion":
		"Na cava o vinakata mo cakava ena cakacaka ni vakabulai sega ni rawa?",
	"game.storageCommandInactive":
		"Na ivakaro ni maroroi sa sega ni vakayagataki.",
	"game.decideLater": "Vakatulewa e muri .",
	"game.setup": "Tauyavutaki",
	"game.nightNumber": "Bogi {number}",
	"game.dayNumber": "Siga {number}",
	"game.backToGame": "Lesu tale ki na qito",
	"game.log.title": "Log",
	"game.log.empty": "Se bera ni dua na icurucuru ni log.",
	"game.log.timeAdvanced": "Gauna ni toso: {oldTime} → {newTime}.",
	"game.log.timeRewound": "Gauna ni veisau: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Tuvaki ni bula ni {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "Tuvaki vakayagataki {status} me {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} itavi veisoliyaki vakaveitalia.",
			two: "{count} na itavi e veisoliyaki vakaveitalia.",
			few: "{count} na itavi e veisoliyaki vakaveitalia.",
			other: "{count} na itavi e veisoliyaki vakaveitalia.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} itavi digitaki e veisoliyaki vakaveitalia.",
			two: "{count} na itavi digitaki e veisoliyaki vakaveitalia.",
			few: "{count} na itavi digitaki e veisoliyaki vakaveitalia.",
			other: "{count} na itavi digitaki e veisoliyaki vakaveitalia.",
		},
	},
	"game.log.seatMoved":
		"Toso na dauqito {playerName} mai na idabedabe {fromSeat} me dabe {toSeat}.",
	"game.log.seatsSwapped": "Veisau na idabedabe {seatA} na idabedabe {seatB}.",
	"game.log.playerAppended": "Dauqito biu {playerName} ena idabedabe {toSeat}.",
	"game.log.playerInserted":
		"Vakacurumi na dauqito {playerName} ena idabedabe {toSeat}.",
	"game.log.playerRemoved":
		"Sa kau tani na dauqito {playerName} mai na idabedabe {fromSeat}.",
	"game.log.seatOrderChanged": "Sa veisau na ituvatuva ni dabedabe.",
	"game.roleReveal.navigation": "Vakaraitaka na itavi",
	"game.roleReveal.prompt":
		"Vakaraitaki {player} (idabedabe {seat}) na nodra itavi. Tap me vakaraitaka.",
	"game.overview.seat": "Idabedabe",
	"game.overview.role": "Itavi",
	"game.sourceAndTarget": "ivurevure/takete",
	"game.source": "Ivurevure",
	"game.target": "Inaki",
	"game.overview.playerAccessible": "{name}, idabedabe {seat}{marker}",
	"game.overview.shownRole": "Vakaraitaka: {role}",
	"game.overview.nightRole": "Bogi: {role}",
	"game.night.noActiveRoles":
		"Sega na itavi ni bogi-cakacaka me baleta na bogi oqo.",
	"game.night.actionFor": "Cakacaka me baleta {player}",
	"game.night.action": "Itavi",
	"game.night.on": "ena",
	"game.night.targetPlayer": "Dauqito takete",
	"game.night.noEffect": "E sega ni dua na kena revurevu na ka e caka.",
	"game.night.execute": "Cakava",
	"game.night.kill": "Vakamatea",
	"game.night.resurrect": "Tucaketale",
	"game.action.kill": "vakamatei",
	"game.action.resurrect": "tucaketale",
	"game.action.applyStatus": "vakayagataka na ituvaki",
	"game.action.unknown": "cakacaka sega ni kilai (kode ni loma: {action})",
	"game.life.dead": "Mate",
	"game.warning.playerNotFound": "Dauqito “ .{playerId}” e sega ni tiko.",
	"game.warning.statusNotFound": 'ITuvatuva "{statusId}” e sega ni tiko.',
	"game.warning.actorNotFound": "Dauqito “ .{playerId}” e sega ni tiko.",
	"game.warning.targetNotFound":
		"Takete ni qito “ .{playerId}” e sega ni tiko.",
	"game.warning.actualRoleNotFound":
		"E sega ni kune e dua na itavi dina me baleta na dauqito “ .{playerId}”.",
	"game.warning.abilityAmbiguous":
		"Na rawa ni itavi “ .{roleName}” e sega ni matata.",
	"game.warning.statusAmbiguous":
		"Na ituvaki me vakayagataki e sega ni matata.",
	"game.warning.voteAlreadySpent": "Sa vakayagataki oti na vote ni yalo.",
	"game.warning.abilityNotAllowed":
		'Itavi "{roleName}” e sega ni vakatara na cakacaka “ .{action}”.',
	"game.warning.statusNotAllowed":
		'Itavi "{roleName}” e rawa ni sega ni vakayagataki na ituvaki “ .{statusId}”.',
	"game.statusEditor.title": "Edita na ituvaki",
	"game.statusEditor.status": "ITuvatuva",
	"game.statusEditor.fromNight": "Mai na bogi .",
	"game.statusEditor.untilNight": "Me yacova na bogi .",
	"game.statusEditor.note": "Ivakamacala",
	"game.playerName": "Yaca ni dauqito",
	"recovery.kind.game": "qito vakabulai",
	"recovery.kind.template": "ivakaraitaki",
	"recovery.kind.ruleSet": "lawa vakarautaki",
	"recovery.backupFile": "faile ni veivakabulabulataki",
	"recovery.temporaryFile": "faile ni vakabulabulataki vakalekaleka",
	"recovery.incompleteSave": "Sega ni taucoko na cakacaka ni maroroi",
	"recovery.openCount": " ({count} dola)",
	"recovery.orphanedFile":
		"KEI {recoveryFile} a kunei, ia na faile veiganiti me baleta na . {kind} sa yali tiko.",
	"recovery.twoFiles":
		"E dua na faile makawa kei na dua na faile vou e rawa ni kunei me baleta na . {kind} “ .{id}”.",
	"recovery.keepOld": "Maroroya na faile makawa",
	"recovery.keepNew": "Maroroya na faile vou",
	"recovery.keepBothFiles": "Maroroya na faile ruarua",
	"recovery.exportBrokenFile": "Vakauta mai na faile vakacacani",
	"recovery.decideLater": "Vakatulewa e muri .",
	"recovery.invalidObjectTitle": "Sa kunei na ka maroroi sega ni dodonu",
	"recovery.affectedObject": "Na ka e vakaleqai ({kind}): “{reference}”",
	"recovery.file": "Itukutuku",
	"recovery.suggestedFileName": "Yaca ni faile vakatututaki",
	"recovery.repairObject": "Vakavinakataka na ka",
	"recovery.repairFileName": "Vakavinakataka na yaca ni faile",
	"recovery.exportObject": "Kauta tani na ka",
	"recovery.deleteObject": "Bokoca na ka",
	"recovery.reason.invalidRuleSet":
		"Na lawa vakabulai e sega ni dua na kena ituvatuva dodonu.",
	"recovery.reason.invalidFileName":
		"Na faile ni JSON e sega ni muria na veivakadonui ni vakayacani.",
	"recovery.reason.decodeFailed": "E sega ni rawa ni vakadewataki na faile.",
	"recovery.reason.invalidJson": "Na faile e sega ni tiko kina na JSON dodonu.",
	"recovery.reason.invalidTemplate":
		"Na JSON e sega ni dua na ivakaraitaki dodonu.",
	"recovery.reason.invalidGame":
		"Na JSON e sega ni dua na qito vakabulai dodonu.",
	"recovery.rememberDecision":
		"Nanuma tiko na vakatulewa oqo ka vakayagataka ki na cala kece ni mataqali vata ga .",
	"recovery.library.missing": "E sega ni kune rawa na valenivolavola.",
	"recovery.library.orphanedTemporary":
		"E kunei e dua na faile ni vakabulabulataki vakalekaleka, ia e yali na valenivolavola veiganiti.",
	"recovery.library.orphanedBackup":
		"E kunei e dua na faile ni vakasukasuka, ia e yali na valenivolavola veiganiti.",
	"recovery.library.decodeFailed":
		"E sega ni rawa ni vakadewataki na faile ni valenivolavola.",
	"recovery.library.invalidJson":
		"Na faile ni valenivolavola e sega ni tiko kina na JSON dodonu.",
	"recovery.library.invalidRuleSet":
		"Na valenivolavola e tiko kina e dua na lawa sega ni dodonu.",
	"recovery.library.invalidDocument":
		"Na JSON e sega ni dua na valenivolavola dodonu.",
	"recovery.library.title": "E sega ni rawa ni wiliki na valenivola",
	"recovery.library.restoreBackup": "Vakalesuya mai na veivakadeitaki",
	"recovery.library.repair": "Vakavinakataka na valenivolavola",
	"recovery.library.createEmpty": "Cakava na valenivola vou lala",
	"recovery.library.export": "Vale ni volavola",
	"rolesForShowing.title": "Na itavi me vakaraitaki",
	"rolesForShowing.closePreview": "Sogota na rai taumada",
	"rolesForShowing.freeText": "Vosa galala",
	"rolesForShowing.roles": "Na itavi",
	"rolesForShowing.removeRole": "Kauta tani {name}",
	"rolesForShowing.empty": "Se bera ni digitaki na itavi.",
	"rolesForShowing.addRole": "+ itavi",
	"rolesForShowing.showSymbol": "Vakaraitaka na ivakatakilakila ni itavi",
	"rolesForShowing.preview": "Raica taumada",
	"rolesForShowing.addRoleTitle": "Kuria na itavi",
	"roleDistribution.title": "Lesia vakaveitalia na itavi",
	"roleDistribution.teamDistribution": "Veisoliyaki ni timi",
	"roleDistribution.roleSelection": "Digidigi ni itavi",
	"roleDistribution.type": "Na iwalewale ni veisoliyaki ni itavi",
	"roleDistribution.random.title": "Veisoliyaka na itavi vakaveitalia",
	"roleDistribution.random.detail":
		"Seta na levu ni timi ka droinitaka na itavi",
	"roleDistribution.selected.title":
		"Veisoliyaki vakaveitalia na itavi digitaki",
	"roleDistribution.selected.detail":
		"Digitaka na itavi vakatabakidua ka lesi ira vakaveitalia .",
	"roleDistribution.manual.title": "Lesia na itavi ena liga",
	"roleDistribution.manual.detail":
		"Lesia na itavi e muri ena sikirini ni qito .",
	"roleDistribution.overwriteRunning":
		"Sa cici tiko na qito. Na itavi dina, vakaraitaki kei na bogi sa tu rawa ena volai.",
	"roleDistribution.overwriteAssigned": "Na itavi sa lesi oti ena volai tale.",
	"roleDistribution.redistribute": "Wasea tale na itavi",
	"roleDistribution.uniqueRoleMultiple": "Na itavi duatani e digitaki vakavica",
	"roleDistribution.decrease": "Lailai {name}",
	"roleDistribution.count": "Wilika me baleta na {name}",
	"roleDistribution.increase": "Tubu {name}",
	"roleDistribution.freePlayers": "Dauqito sega ni lesi",
	"roleDistribution.distribute": "Wasea na itavi",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: "Role distribution failed: {count} player was requested for team “{teamName}”, but the team has no roles.",
			two: "Role distribution failed: {count} players were requested for team “{teamName}”, but the team has no roles.",
			few: "Role distribution failed: {count} players were requested for team “{teamName}”, but the team has no roles.",
			other:
				"Role distribution failed: {count} players were requested for team “{teamName}”, but the team has no roles.",
		},
	}, // This value isn't accurate translated, yet.
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: "Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there is only {count} distinct role and no repeatable role.",
			two: "Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there are only {count} distinct roles and no repeatable role.",
			few: "Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there are only {count} distinct roles and no repeatable role.",
			other:
				"Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there are only {count} distinct roles and no repeatable role.",
		},
	}, // This value isn't accurate translated, yet.
	"scenarioEditor.objectType": "Mataqali ka",
	"scenarioEditor.teams": "Timi",
	"scenarioEditor.roles": "Na itavi",
	"scenarioEditor.players": "Dauqito",
	"scenarioEditor.statuses": "iTuvaki",
	"scenarioEditor.readingDetails": "Wilika na itukutuku matailalai ...",
	"scenarioEditor.create": "+ Bulia",
	"scenarioEditor.new.teams": "Timi vou",
	"scenarioEditor.new.roles": "Na itavi vou",
	"scenarioEditor.new.players": "Dauqito vou",
	"scenarioEditor.new.statuses": "Tuvaki vou",
	"scenarioEditor.saveChange": "Maroroya na veisau",
	"scenarioEditor.saveAsNewRuleSet":
		"Maroroya na veisau me vaka e dua na lawa vou",
	"scenarioEditor.saveAsNewTemplate":
		"Maroroya na veisau me vaka e dua na ivakaraitaki vou",
	"scenarioEditor.newGameWithRuleSet": "Qito vou kei na lawa oqo",
	"scenarioEditor.newGameFromTemplate": "Qito vou mai na ivakaraitaki oqo",
	"scenarioEditor.saveCopy": "Maroroya me vaka na ilavelave",
	"scenarioEditor.unsavedChanges": "E se bera ni vakabulai na veisau.",
	"scenarioEditor.unsavedRuleSet": "E se bera ni vakabulai na lawa.",
	"scenarioEditor.unsavedTemplate": "E se bera ni vakabulai na ivakaraitaki.",
	"scenarioEditor.saveAndContinue": "Maroroya & tomana",
	"scenarioEditor.continueWithoutSaving":
		"Tomana tikoga ka sega ni vakabulai .", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "Maroroya ka biuta",
	"scenarioEditor.exitWithoutSaving": "Biuta ka sega ni vakabulai",
	"scenarioEditor.editDetails": "Edita na itukutuku matailalai",
	"scenarioEditor.closeDetails": "Raica na itukutuku matailalai",
	"scenarioEditor.displayName": "Vakaraitaka na yaca ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "Ota ni timi",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration":
		"Na balavu ni gauna ena bogi (0 = sega ni vakaiyalayala)",
	"scenarioEditor.team": "Timi",
	"scenarioEditor.firstNightOrder": "Ota ena imatai ni bogi",
	"scenarioEditor.otherNightOrder": "Ota mai na ikarua ni bogi",
	"scenarioEditor.unique": "Duatani?",
	"scenarioEditor.activeAbilities": "Na veika e rawa ni cakava",
	"scenarioEditor.canKill": "E rawa ni vakamatea",
	"scenarioEditor.canResurrect": "E rawa ni vakaturi .",
	"scenarioEditor.canApplyStatuses": "E rawa ni vakayagataki na ituvaki",
	"scenarioEditor.noStatuses": "E se bera ni vakamacalataki e dua na ituvaki.",
	"scenarioEditor.unicodeSymbol": "ivakatakilakila ni Unicode",
	"scenarioEditor.unicodePreview": "Rai ni Unicode",
	"scenarioEditor.useColor": "Vakayagataka na roka",
	"scenarioEditor.editColor": "Edita na roka",
	"scenarioEditor.colorPickerTitle": "Digitaka na roka",
	"scenarioEditor.colorCode": "Kode ni RGB",
	"scenarioEditor.colorPreview": "Rai ni roka",
	"scenarioEditor.apply": "Vakayagataka",
	"scenarioEditor.deleteQuestion": "Mo bokoca dina “ .{name}”?",
	"scenarioEditor.workingCopy": "Kopi ni cakacaka",
	"app.closeError": "Sogota na itukutuku cala",
	"app.exited": "Sa biubiu na app.",
	"app.restart": "Tekivutaka tale na app",
	"appError.checkFiles": "E sega ni rawa ni dikevi na faile.",
	"appError.settingsUpdate": "E sega ni rawa ni veisau na ituvatuva.",
	"appError.settingsOpen": "E sega ni rawa ni dolavi na ituvatuva.",
	"appError.continueLastGame": "E sega ni rawa ni tomani na i otioti ni qito.",
	"appError.continueGame": "E sega ni rawa ni tomani na qito.",
	"appError.openPreparedGame": "E sega ni rawa ni dolavi na qito vakarautaki.",
	"appError.restoreOldFile": "E sega ni rawa ni vakalesui mai na faile makawa.",
	"appError.retryStorageCommand":
		"Na ivakaro ni maroroi e sega ni rawa ni tovolei tale.",
	"appError.finishStorageCommand":
		"E sega ni rawa ni vakacavari na ivakaro ni maroroi.",
	"appError.continueStorageCommand":
		"E sega ni rawa ni tomani tikoga na ivakaro ni maroroi.",
	"appError.saveGamesUnavailable":
		"Na qito vakabulai e sega ni rawa ni vakabulai.",
	"appError.saveTemplatesUnavailable":
		"E sega ni rawa ni vakabulai na ivakaraitaki.",
	"appError.changeSeatOrder":
		"E sega ni rawa ni veisau na ituvatuva ni dabedabe.",
	"appError.savePlayer": "E sega ni rawa ni vakabulai na dauqito.",
	"appError.deleteEmptySeat": "E sega ni rawa ni bokoci na idabedabe lala.",
	"appError.deletePlayer": "E sega ni rawa ni bokoci na dauqito.",
	"appError.advanceTime": "E sega ni rawa ni toso ki liu na gauna ni qito.",
	"appError.rewindTime": "Na gauna ni qito e sega ni rawa ni vakasukai.",
	"appError.applyGameChanges":
		"E sega ni rawa ni vakayagataki na veisau ni qito.",
	"appError.distributeRoles": "E sega ni rawa ni wasei na itavi.",
	"startup.initializeFiles":
		"E sega ni rawa ni vakatekivutaki na faile ni app.",
	"startup.repairFileNames":
		"E sega ni rawa ni vakavinakataki na yaca ni faile e loma.",
	"startup.loadSettings":
		"E sega ni rawa ni vakacurumi na ituvatuva. Ena vakayagataki na veivakadeitaki.",
	"startup.rootMissing": "Na HTML ni elemeniti kei na ID “vu” e yali.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
