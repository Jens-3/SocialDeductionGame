import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const tonganGuiMessages = {
	"audio.title": "Audio",
	"audio.description":
		"Mūsika malimali lolotonga e 'aho mo e po, mo e ngaahi le'o nounou 'i he taimi 'oku liliu ai 'a e ngaahi konga.",
	"audio.music": "Background music",
	"audio.effects": "Ngaahi ola 'o e le'o",
	"audio.volume": "Voliume",
	"audio.musicVolume": "Voliume 'o e mūsika",
	"audio.effectsVolume": "Effects volume",
	"audio.start": "Kamata 'a e ongo",
	"audio.unavailable": "'Oku 'ikai ke ma'u 'a e le'o 'i he me'angaue ko 'eni.",
	"common.back": "Foki",
	"common.tutorial": "Tutorial",
	"common.cancel": "Kaniseli",
	"common.close": "Tāpuni",
	"common.later": "Kimui ange",
	"common.import": "HÅ« mai",
	"common.export": "Fakatau atu ki tu'apule'anga",
	"common.share": "Vahevahe",
	"common.rename": "Toe fakahingoa",
	"common.duplicate": "Ko e tatau",
	"common.delete": "Tamate'i",
	"common.deletePermanently": "Tamate'i tu'uloa .",
	"common.name": "Hingoa",
	"common.unknown": "'oku 'ikai 'ilo'i",
	"common.detailsParenthetical": "(Ngaahi fakaikiiki)",
	"common.schemaVersion": "Fakakaukau 'o e fokotu'utu'u",
	"common.actionsFor": "Ngaahi ngaue ki he .",
	"common.moreActionsFor": "Ngaahi ngaue lahi ange ki he {name}",
	"common.cancelImport": "Kaniseli 'a e hū mai",
	"common.tryRepair": "Feinga ke fakalelei'i .",
	"common.keepBoth": "Tauhi fakatou'osi .",
	"common.restored": "Kuo fakafoki mai {index}",
	"common.ok": "Sai",
	"common.next": "Hoko atu",
	"common.save": "Fakahaofi",
	"common.saving": "Fakahaofi ...",
	"common.select": "Fili ...",
	"common.overwrite": "Tohi'i 'i 'olunga .",
	"common.retry": "Toe feinga .",
	"common.yes": "ʻIo",
	"common.no": "ʻIkai",

	"emoji.search": "Search emojis", // Not translated yet
	"emoji.search_label": "Fekumi 'a e 'emoji",
	"emoji.pick": "Select an emoji", // Not translated yet
	"emoji.no_results": "No matching emojis found.", // Not translated yet
	"emoji.clear_search": "Ma'a 'a e mala'e kumi",
	"emoji.results": {
		plural: {
			other: "{count} search results", // Not translated yet
		},
	},
	"emoji.category_navigation": "Ngaahi fa'ahinga 'o e 'Emoji",
	"emoji.reactions": "Ngaahi tali 'o e 'Emoji",
	"emoji.expand_reactions": "Faka'ali'ali 'a e ngaahi 'emoji kotoa pe",
	"emoji.loading": "Loading emoji picker …", // Not translated yet
	"emoji.loading_error":
		"Na'e 'ikai lava ke uta 'a e tokotaha fili 'o e emoji.",
	"emoji.retry_loading": "Toe feinga ke uta",
	"emoji.skinTone.neutral": "Lanu 'o e kili: tu'u-'ata'ataa",
	"emoji.skinTone.light": "Lanu 'o e kili: maama",
	"emoji.skinTone.mediumLight": "Lanu 'o e kili: maama lolotonga",
	"emoji.skinTone.medium": "Lanu 'o e kili: lolotonga",
	"emoji.skinTone.mediumDark": "Lanu 'o e kili: fakapo'uli lolotonga",
	"emoji.skinTone.dark": "Lanu 'o e kili: fakapo'uli",

	"emoji.category.smileys_people": "kakai & sino",
	"emoji.category.animals_nature": "monumanu & natula",
	"emoji.category.food_drink": "me'akai & inu",
	"emoji.category.travel_places": "fononga & ngaahi feitu'u",
	"emoji.category.activities": "ngaahi ngāue",
	"emoji.category.objects": "ngaahi meʻa",
	"emoji.category.symbols": "symbols", // Not translated yet
	"emoji.category.flags": "fuka",
	"emoji.category.suggested": "Faʻa Ngāueʻaki",
	"emoji.category.custom": "Emojis angamaheni",
	"emoji.category.suggested_recent": "Fakaʻaongaʻi kimuí ni mai",
	"emoji.category.preview_mood": "Ko e ha ho'o mood?",

	"home.eyebrow": "Fakatonutonu 'o e va'inga",
	"home.mainMenu": "Menu tefito",
	"home.continueGame": "Hokohoko atu e va'inga .",
	"home.latestSave": "Va'inga fakamuimuitaha kuo fakahaofi",
	"home.noCurrentGame": "'Oku 'ikai ha va'inga lolotonga 'oku ma'u",
	"home.newGame": "Va'inga fo'ou .",
	"home.loadGame": "Uta va'inga .",
	"home.manageScenarios": "Pule'i 'a e ngaahi tu'unga .",
	"home.settings": "Ngaahi tu'unga",
	"home.exitApp": "Hu ki tu'a mei he app",
	"home.exitQuestion": "Hu ki tu'a mei he app?",
	"home.exitConfirm": "Hu ki tu'a",
	"home.exitAnyway": "Hu ki tu'a 'i ha fa'ahinga founga pe",
	"home.activeWrites": {
		plural: {
			other: "{count} 'oku kei ngaue 'a e ngaahi ngaue fakahaofi.",
		},
	},

	"newGame.title": "Va'inga fo'ou .",
	"newGame.startingPoint": "Poini kamata .",
	"newGame.useRuleSet": "Faka'aonga'i 'a e seti tu'utu'uni ({count})",
	"newGame.ruleSetDetail":
		"Fili ha lau mo e hingoa 'o e tokotaha va'inga fo'ou .",
	"newGame.useTemplate": "Faka'aonga'i 'a e sipinga ({count})",
	"newGame.templateDetail": "Faka'aonga'i ha setup va'inga kuo teuteu'i .",
	"newGame.ruleSet": "Tu'utu'uni 'oku fokotu'u",
	"newGame.template": "Tepile",
	"newGame.noEntries": "'Oku 'ikai ha ngaahi hū 'oku ma'u",
	"newGame.noRuleSets": "'Oku 'ikai ha ngaahi seti tu'utu'uni 'oku ma'u.",
	"newGame.noTemplates": "'Oku 'ikai ha ngaahi sipinga 'oku ma'u.",
	"newGame.playerCount": "Lau 'a e kau va'inga .",
	"newGame.gameName": "Hingoa 'o e va'inga",
	"newGame.generatedName": "Fakatupu 'otometiki .",
	"newGame.prepare": "Teuteu'i 'a e va'inga .",
	"newGame.noRuleSetSelected": "'Oku 'ikai ha seti tu'utu'uni kuo fili.",
	"newGame.noTemplateSelected": "'Oku 'ikai ha sipinga kuo fili.",

	"loadGame.title": "Uta va'inga .",
	"loadGame.search": "Fekumi ki he ngaahi va'inga kuo fakahaofi .",
	"loadGame.reading": "Lau 'a e ngaahi va'inga kuo fakahaofi ...",
	"loadGame.repairImportQuestion": "Fakalelei'i 'a e faile 'o e 'omi?",
	"loadGame.alreadyExists": "'Oku 'osi 'i ai 'a e va'inga kuo fakahaofi .",
	"loadGame.existingFile": "Faile 'oku 'i ai",
	"loadGame.importedFile": "Faile kuo hū mai",
	"loadGame.overwriteExisting": "Tohi'i 'a e faile 'oku 'i ai",
	"loadGame.renameToAvailableName": "Toe fakahingoa ki ha hingoa 'oku ma'u",
	"loadGame.duplicateToAvailableName": "Toe tatau 'i ha hingoa 'oku ma'u",
	"loadGame.players": {
		plural: {
			other: "{count} kau va'inga",
		},
	},
	"loadGame.loading": "'Oku uta ...",
	"loadGame.noMatches":
		"'Oku 'ikai ke ma'u ha ngaahi va'inga kuo fakahaofi 'oku fe'unga.",
	"loadGame.deleteQuestion": "Mo'oni 'a e tamate'i 'a e “{name}”?",
	"loadGame.setup": "Fakahokohoko",
	"loadGame.night": "Po {number}",
	"loadGame.day": "'Aho {number}",
	"loadGame.readError": "Na'e 'ikai lava ke lau 'a e va'inga kuo fakahaofi.",

	"scenarios.title": "Pule'i 'a e ngaahi tu'unga .",
	"scenarios.filter": "Ngaahi tu'unga 'o e filita",
	"scenarios.filter.all": "Kotoa",
	"scenarios.filter.ruleSets": "Ngaahi seti tu'utu'uni .",
	"scenarios.filter.templates": "Ngaahi sipinga",
	"scenarios.ruleSet": "Tu'utu'uni 'oku fokotu'u",
	"scenarios.template": "Tepile",
	"scenarios.reading": "Lau 'a e ngaahi fakatata ...",
	"scenarios.empty": "'Oku 'ikai ha ngaahi scenario 'oku ma'u.",
	"scenarios.create": "Fa'u .",
	"scenarios.newRuleSet": "Fo'ou 'o e tu'utu'uni",
	"scenarios.invalidRuleSet": "Seti tu'utu'uni 'oku 'ikai ke 'aonga",
	"scenarios.ruleSetVersion": "Fakakaukau {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			other: "{count} ngaahi timi",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			other: "{count} ngaahi fatongia",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			other: "{count} sea · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Fakahaofi: {date}",
	"scenarios.newWorkingCopy": "Ko e tatau ngaue fo'ou .",
	"scenarios.duplicated": "Kuo toe hiki",
	"scenarios.detailsReading": "Lau 'a e ngaahi fakaikiiki ...",
	"scenarios.loadError": "Na'e 'ikai lava ke uta 'a e scenario.",
	"scenarios.exportUnsupported":
		"'Oku 'ikai poupou'i 'e he tanaki'anga lolotonga 'a e export.",
	"scenarios.exported": "“{name}” kuo fakatau atu ki muli.",
	"scenarios.shared": "“{name}” vahevahe.",
	"scenarios.copySaved": "Kuo fakahaofi ha tatau fo'ou.",
	"scenarios.changesSaved": "Kuo fakahaofi 'a e ngaahi liliu.",
	"scenarios.justSaved": "Toki fakahaofi",
	"scenarios.detailExported": "Ko e fakakaukau 'oku 'ave ki tu'apule'anga.",
	"scenarios.detailShared": "Vahevahe 'a e fakatata.",
	"scenarios.deleted": "“{name}” kuo tamateʻi.",
	"scenarios.renamed": "Toe fakahingoa ki he “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” kuo toe fakafoki.",
	"scenarios.restoredRestriction":
		"Ko ha sipinga kuo fakafoki mai 'e lava pe ke toe fakafoki pe 'ave ki tu'apule'anga.",
	"scenarios.repairImportQuestion": "Fakalelei'i 'a e faile 'o e 'omi?",
	"scenarios.ruleSetExists": "'Oku 'osi 'i ai 'a e seti 'o e tu'utu'uni .",
	"scenarios.templateExists": "'Oku 'osi 'i ai 'a e sipinga .",
	"scenarios.existingObject": "Me'a 'oku 'i ai .",
	"scenarios.importedObject": "Me'a kuo 'omi",
	"scenarios.overwriteExisting": "Tohi'i 'a e me'a 'oku 'i ai .",
	"scenarios.deleteQuestion": "Mo'oni 'a e tamate'i 'a e “{name}”?",

	"settings.title": "Ngaahi tu'unga",
	"settings.general": "Fakalukufua",
	"settings.language": "Lea .",
	"settings.language.system": "Lea 'o e sisitemi .",
	"settings.appearance": "Fōtunga .",
	"settings.theme.system": "Sisitemi",
	"settings.theme.light": "Maama .",
	"settings.theme.dark": "Fakapoʻuli",
	"settings.duringGame": "Lolotonga 'a e va'inga .",
	"settings.hideExpiredStatuses":
		"Fufū 'a e ngaahi tu'unga kuo 'osi 'a e taimi",
	"settings.seatCircleNorthFirst":
		"Tuku ʻa e ʻuluaki seá ʻi ʻolunga ʻi he saati nofoʻanga takaí.",
	"settings.seatCircleNorthLast":
		"Tuku ʻa e sea fakaʻosí ʻi ʻolunga ʻi he saati nofoʻanga takaí.",
	"settings.seatCircleClockwise": "Fakahangatonu ki he uati",
	"settings.seatCircleCounterClockwise": "Fakafepaki ki he uati",
	"settings.keepScreenAwake": "Tauhi 'a e screen ke 'ā .",
	"settings.hapticFeedback": "Fakakaukau faka-Haptic .",
	"settings.autoRotate": "Faka'otometiki-vilo",
	"settings.accessibility": "'Oku lava ke ma'u",
	"settings.textSize": "Lahi 'o e tohi",
	"settings.textSize.small": "Si'isi'i .",
	"settings.textSize.standard": "Tu'unga",
	"settings.textSize.large": "Lahi .",
	"settings.reduceMotion": "Fakasi'isi'i 'a e ngaue .",
	"settings.data": "Ngaahi fakamatala",
	"settings.createBackup": "Fa'u ha fakafetongi .",
	"settings.exportLibrary": "Laipeli 'o e 'ave ki tu'apule'anga",
	"settings.shareBackup": "Vahevahe 'a e backup .",
	"settings.shareLibrary": "'Ave 'a e laipeli 'o faka'aonga'i ha app kehe .",
	"settings.backupShared": "Vahevahe 'a e backup.",
	"settings.restoreLibrary": "Fakafoki mai 'a e laipeli .",
	"settings.replaceLibrary": "Fetongi 'a e laipeli .",
	"settings.deleteAllData": "Tamate'i 'a e ngaahi fakamatala kotoa pe",
	"settings.about": "Fekau'aki mo e .",
	"settings.version": "Fakakaukau 1.",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "Vakai ki he laiseni",
	"settings.copyrightHolder": "Tokotaha ma'u totonu pulusi",
	"settings.feedback": "Tali fakafoki",
	"settings.softwareLicense": "Laiseni polokalama fakakomipiuta",
	"settings.openSourceLicenses":
		"Ngaahi laiseni ma'u'anga fakamatala 'oku fakaava",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"'Oku 'ikai ha fakapapau'i 'oku 'oatu. 'E lava ke ke faka'aonga'i, fakalelei'i, mo toe tufaki 'a e polokalama ko 'eni 'i he malumalu 'o e ngaahi tu'utu'uni 'o e AGPL-3.0-only.",
	"settings.backupCreated": "Na'e fa'u 'a e backup 'o e laipeli.",
	"settings.restoreComplete": "Laipeli kuo fakafoki kakato.",
	"settings.restoreDiscarded": {
		plural: {
			other:
				"Kuo toe fakafoki mai ʻa e laipeli. {count} na'e li'aki 'a e ngaahi seti tu'utu'uni 'oku 'ikai ke 'aonga.",
		},
	},
	"settings.replaceQuestion": "Fetongi 'a e laipeli kotoa?",
	"settings.replaceDescription":
		"Ko e laipeli lolotonga ‘e fetongi ia ‘aki ‘a e “{fileName}”.",
	"settings.currentStorageVersion": "Fakakaukau 'o e tanaki'anga lolotonga",
	"settings.importedStorageVersion": "Kuo 'omi 'a e tanaki'angaVersion .",
	"settings.unknown": "'oku 'ikai 'ilo'i",
	"settings.validRuleSets": "Ngaahi seti tu'utu'uni 'oku 'aonga",
	"settings.discardedRuleSets": "Ngaahi seti tu'utu'uni ke li'aki .",
	"settings.invalidRuleSetsDiscarded":
		"'E li'aki 'a e ngaahi seti tu'utu'uni 'oku 'ikai ke 'aonga: {ids}",
	"settings.importValidOnly": "'Oku 'aonga pe 'a e hū mai",
	"settings.tryRepair": "Feinga ke fakalelei'i .",
	"settings.saveFailedTitle":
		"Na'e 'ikai lava ke fakahaofi 'a e ngaahi tu'unga.",
	"settings.saveFailedQuestion": "'Oku ke fie feinga ke toe feinga?",

	"error.unknown": "Hala 'oku 'ikai 'ilo'i.",
	"error.technicalDetails": "Ngaahi fakaikiiki fakatekinikale .",
	"error.technicalInline": "Ngaahi fakaikiiki fakatekinikale: {details}",
	"error.details.copy": "Kopi 'a e ngaahi fakaikiiki .",
	"error.details.copied": "Kuo hiki tatau",
	"error.details.source": "Ma'u'anga fakamatala",
	"error.details.operation": "Ngaue .",
	"error.details.subject": "Kaveinga .",
	"error.details.reason": "'Uhinga .",
	"error.details.diagnostic": "Fakatotolo'i 'o e",
	"error.details.type": "Fa'ahinga hala",
	"error.details.message": "Fekau hala",
	"error.details.cause": "Tupunga",
	"error.details.stack": "Fakatoka 'a e muimui'i",
	"error.unexpected":
		"Hala ta'e'amanekina 'o e tohi kole. Kataki 'o lipooti 'a e fehalaaki ko 'eni.",
	"error.dataNotFound":
		"Na'e 'ikai lava ke ma'u 'a e fakamatala kuo fakahaofi.",
	"error.dataUnreadable":
		"'Oku 'ikai lava ke lau 'a e fakamatala kuo fakahaofi.",
	"error.storageUnavailable":
		"'Oku 'ikai ke ma'u 'a e tanaki'anga 'i he lolotonga ni.",
	"error.diskFull":
		"'Oku fonu 'a e tanaki'anga. Fakatauʻatāinaʻi ha kiʻi feituʻu pea toe feinga.",
	"error.writeFailed": "The data could not be saved safely.",
	"error.targetExists":
		"'Oku 'osi 'i ai 'a e fakamatala 'i he taumu'a 'o e tanaki'anga.",
	"error.invalidFileReference": "'Oku 'ikai ke 'aonga 'a e faile 'o e lave.",
	"error.incompleteRecovery":
		"'Oku 'ikai kakato 'a e fakamatala 'o e fakaakeake.",
	"error.invalidJson": "'Oku 'ikai ke 'i ai ha JSON 'oku 'aonga 'i he faile.",
	"error.invalidDocument":
		"'Oku 'ikai ke 'i ai ha fokotu'utu'u 'oku 'aonga 'a e faile.",
	"error.unsupportedVersion": "'Oku 'ikai poupou'i 'a e faile 'o e version.",
	"error.encodingFailed": "Na'e 'ikai lava ke lau 'a e faka'ilonga 'o e faile.",
	"error.invalidObject": "'Oku 'ikai ke 'aonga 'a e me'a kuo fakahaofi.",
	"error.repairFailed":
		"Na'e 'ikai lava ke fakalelei'i 'a e me'a na'e fakahaofi.",
	"error.decisionExpired": "'Oku 'ikai ke kei ngaue 'a e tu'utu'uni 'oku kole.",
	"error.decisionRequired":
		"'Oku fie ma'u ha tu'utu'uni kimu'a pea toki lava ke hoko atu 'a e ngaue ko 'eni.",
	"error.invalidDecision":
		"'Oku 'ikai ke ma'u 'a e tu'utu'uni ko 'eni ki he ngaue lolotonga.",
	"error.wrongObjectKind":
		"'Oku 'ikai ke 'i he faile kuo fili 'a e fa'ahinga me'a 'oku 'amanaki ki ai.",
	"error.invalidValue": "'Oku 'ikai ke 'aonga ha mahu'inga 'o e input.",
	"error.preconditionNotMet":
		"'Oku 'ikai lava ke fakahoko 'a e ngaue 'i he tu'unga lolotonga.",
	"error.protectedObject":
		"'Oku 'ikai lava ke liliu pe tamate'i 'a e me'a 'oku lolotonga ngaue'aki.",
	"error.entityNotFound": "Na'e 'ikai lava ke ma'u 'a e me'a na'e kole.",
	"error.unsupportedMediaType":
		"'Oku 'ikai poupou'i 'a e fa'ahinga faile kuo fili.",
	"error.invalidResourceSource":
		"'Oku 'ikai ke 'aonga 'a e ma'u'anga tokoni 'o e 'imisi.",
	"error.unsafeResourceSource":
		"Na'e fakafisinga'i 'a e ma'u'anga tokoni 'o e 'imisi koe'uhi ko e ngaahi 'uhinga malu.",
	"error.ruleSetInvalid":
		"'Oku 'ikai ke 'i ai ha fokotu'utu'u 'oku 'aonga 'a e seti tu'utu'uni kuo fakahaofi.",
	"error.fileNameInvalid": "'Oku 'ikai ke 'aonga 'a e hingoa 'o e faile.",
	"error.savedDataUnreadable":
		"Na'e 'ikai lava ke lau 'a e fakamatala kuo fakahaofi.",
	"error.savedDataInvalidJson":
		"'Oku 'ikai ke 'i ai ha JSON 'oku totonu 'a e fakamatala kuo fakahaofi.",
	"error.savedObjectInvalid":
		"'Oku 'ikai ke ma'u 'e he me'a kuo fakahaofi ha fokotu'utu'u 'oku 'aonga.",
	"error.savedObjectUnsupportedVersion":
		"'Oku 'ikai poupou'i 'a e version 'o e me'a kuo fakahaofi.",
	"error.savedObjectEncodingFailed":
		"Na'e 'ikai lava ke lau 'a e encoding 'o e me'a kuo fakahaofi.",
	"error.savedObjectProcessingFailed":
		"Na'e 'ikai lava ke ngaue'aki 'a e me'a na'e fakahaofi.",
	"error.objectStoreMissing":
		"Na'e 'ikai lava ke ma'u 'a e falekoloa 'o e me'a.",
	"error.objectStoreUnreadable":
		"Na'e 'ikai lava ke lau 'a e falekoloa 'o e me'a.",
	"error.objectStoreInvalidJson":
		"'Oku 'ikai ke 'i ai ha JSON 'oku 'aonga 'i he falekoloa 'o e me'a.",
	"error.objectStoreInvalid":
		"'Oku 'ikai ke ma'u 'e he falekoloa 'o e me'a ha fokotu'utu'u 'oku 'aonga.",
	"error.objectStoreUnsupportedVersion":
		"'Oku 'ikai poupou'i 'a e version 'o e falekoloa 'o e me'a.",
	"error.objectStoreEncodingFailed":
		"Na'e 'ikai lava ke lau 'a e encoding 'o e falekoloa 'o e me'a.",
	"error.objectStoreProcessingFailed":
		"Na'e 'ikai lava ke ngaue'aki 'a e falekoloa 'o e me'a.",
	"error.newFileMissing": "'Oku 'ikai ke 'asi 'a e faile fo'ou.",
	"error.incompleteWrite": "Ngaue fakahaofi 'oku 'ikai kakato.",
	"error.ruleSetStoreInvalidJson":
		"'Oku 'ikai ke 'i ai ha JSON 'oku 'aonga 'i he falekoloa seti tu'utu'uni.",
	"error.ruleSetsUnreadable":
		"Na'e 'ikai lava ke lau 'a e ngaahi seti tu'utu'uni kuo fakahaofi.",
	"error.ruleSetStoreInvalid":
		"'Oku 'ikai ke ma'u 'e he falekoloa 'o e seti tu'utu'uni ha fokotu'utu'u 'oku 'aonga.",
	"errorBoundary.eyebrow": "Hala 'o e tohi kole",
	"errorBoundary.title": "Na'e 'ikai lava ke fakahaa'i 'a e interface.",
	"errorBoundary.retry": "Toe feinga .",

	"success.imported.game": "Fakahaofi 'a e va'inga “{name}” 'oku 'omi.",
	"success.imported.template": "Ko e sipinga “{name}” kuo hū mai.",
	"success.imported.ruleSet": "Tu'utu'uni kuo fokotu'u “{name}” 'oku 'omi.",
	"success.imported.library": "Laipeli 'oku 'omi.",
	"success.recovered.game": "Fakahaofi 'a e va'inga “{name}” kuo toe ma'u.",
	"success.recovered.template": "Kuo toe maʻu ʻa e sipinga “{name}”.",
	"success.recovered.ruleSet": "Tu'utu'uni kuo fokotu'u “{name}” kuo toe ma'u.",
	"success.recovered.library": "Laipeli kuo toe ma'u.",
	"success.restored.library": "Laipeli kuo fakafoki mai mei he backup.",
	"success.repaired.game": "Fakahaofi 'a e va'inga “{name}” fakalelei'i.",
	"success.repaired.template": "Kuo fakaleleiʻi ʻa e sipinga “{name}”.",
	"success.repaired.ruleSet":
		"Ko e tu'utu'uni kuo fokotu'u “{name}” kuo fakalelei'i.",
	"success.repaired.library": "Kuo fakalelei'i 'a e laipeli.",

	"repairReport.title": "Kuo fakalelei'i 'a e laipeli .",
	"repairReport.acceptedRuleSets": {
		plural: {
			other: "Na'e tali 'a e ngaahi seti tu'utu'uni 'e {count}.",
		},
	},
	"repairReport.removedRuleSets": "Kuo to'o 'a e ngaahi seti tu'utu'uni .",
	"repairReport.removed.notAnObject":
		"'Oku 'ikai ko ha me'a 'a e hū 'o e seti tu'utu'uni kuo tanaki.",
	"repairReport.removed.repairFailed":
		"Na'e 'ikai lava ke fakalelei'i 'a e seti tu'utu'uni.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Tu'utu'uni 'oku fokotu'u {ruleSetLabel}: tanaki atu 'a e faka'uhinga 'o e tu'unga 'oku mole “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Tu'utu'uni 'oku fokotu'u {ruleSetLabel}: to'o 'a e ngaahi mala'e 'oku 'ikai 'ilo'i ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Timi {index} 'i he {ruleSetLabel}: to'o 'a e ngaahi mala'e 'oku 'ikai 'ilo'i ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Fatongia {index} 'i he {ruleSetLabel}: to'o 'a e ngaahi mala'e 'oku 'ikai 'ilo'i ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"Tu'unga {index} 'i he {ruleSetLabel}: to'o 'a e ngaahi mala'e 'oku 'ikai 'ilo'i ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Tu'utu'uni 'oku fokotu'u {storedId}: liliu 'a e ID fepakipaki ki he “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Fetongi 'a e ruleSetsById 'oku mole pe 'ikai ke 'aonga 'aki ha koniteina 'ata'ataa.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Laipeli: to'o 'a e ngaahi mala'e 'oku 'ikai 'ilo'i ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Fakahu ha faka'ilonga 'o e 'uhinga 'oku mole 'i he tu'unga {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			other: "Tanaki atu {count} 'oku mole 'a e ngaahi faka'ilonga tapuni.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			other: "Tanaki atu {count} 'oku mole 'a e ngaahi faka'ilonga fakaava.",
		},
	},

	"game.menu.open": "Fakaava 'a e menu va'inga .",
	"game.menu.title": "Menu va'inga",
	"game.menu.actions": "Ngaahi ngaue va'inga .",
	"game.menu.save": "Fakahaofi 'a e va'inga",
	"game.menu.saveAs": "Fakahaofi 'a e va'inga ko e .",
	"game.menu.saveAsTemplate": "Fakahaofi 'a e va'inga ko e sipinga .",
	"game.menu.exit": "Va'inga ki tu'a",
	"game.menu.manageEntities":
		"Pule'i 'a e ngaahi timi, ngaahi fatongia mo e ngaahi tu'unga .",
	"game.menu.randomizeRoles":
		"Vahe'i 'a e ngaahi fatongia 'i he founga fakatu'upakee .",
	"game.menu.shufflePlayers": "Shuffle kau va'inga",
	"game.menu.rolesForShowing": "Ngaahi fatongia ke fakahaa'i .",
	"game.menu.showLog": "Fakahaa'i 'a e tohi",
	"game.menu.settings": "Ngaahi tu'unga",
	"game.currentGame": "Va'inga lolotonga .",
	"game.unlockSeatOrder": "Fakaava 'a e 'ota 'o e nofo'anga",
	"game.lockSeatOrder": "Loka'i 'a e 'ota 'o e nofo'anga",
	"game.playerOverview": "Fakakaukau fakalukufua 'o e kau va'inga",
	"game.seatOrder": "Fakahokohoko 'o e nofo'anga",
	"game.zoomControls": "Fakalahi 'o e siakale 'o e nofo'anga",
	"game.zoomOut": "Fakalahi mei he siakale nofo'anga",
	"game.zoomIn": "Fakalahi ki he siakale nofo'anga .",
	"game.zoomLevel": "Levolo fakalahi: {percent} peseti",
	"game.showSeatCircle": "Fakahaa'i 'a e siakale 'o e nofo'anga",
	"game.showPlayerOverview":
		"Fakahaa'i 'a e vakai fakalukufua 'o e kau va'inga",
	"game.seatAccessible": "Sea {seat}{marker}",
	"game.sourceAndTargetSuffix": ", ma'u'anga tokoni mo e taumu'a .",
	"game.sourceSuffix": ", maʻuʻanga fakamatala .",
	"game.targetSuffix": ", taumuʻa .",
	"game.deleteSeat": "Tamate'i 'a e sea {seat}",
	"game.addPlayerAfterSeat":
		"Tanaki atu 'a e tokotaha va'inga hili 'a e sea {seat}",
	"game.flow": "Tafe 'a e va'inga .",
	"game.showRoles": "Fakahaa'i 'a e ngaahi fatongia .",
	"game.nightList": "Lisi 'o e po .",
	"game.seat": "Sea {seat}",
	"game.details": "Ngaahi fakaikiiki",
	"game.actionsForSeat": "Ngaahi ngaue ki he sea {seat}",
	"game.deleteSelectedSeat": "Tamate'i 'a e sea kuo fili {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Tanaki atu 'a e tokotaha va'inga hili hono fili 'o e sea {seat}",
	"game.restoreSplitView": "Fakafoki mai 'a e vakai vahevahe",
	"game.showDetailsFullscreen":
		"Faka'ali'ali 'a e ngaahi fakaikiiki 'i he screen kakato",
	"game.manualSeat": "Fika ʻo e nofoʻangá",
	"game.selectSeat": "Fili 'a e sea .",
	"game.lifeState": "Tu'unga 'o e mo'ui .",
	"game.life.alive": "Mo'ui .",
	"game.life.deadVoteAvailable": "Mate – fili 'oku ma'u .",
	"game.life.deadVoteSpent": "Mate – fakamoleki ‘a e fili .",
	"game.life.doubleDeadVoteAvailable": "Mate tu’o ua – fili ‘oku ma’u .",
	"game.life.doubleDeadVoteSpent": "Mate tu’o ua – fakamoleki ‘a e fili .",
	"game.life.aliveShort": "Mo'ui .",
	"game.life.deadVoteAvailableShort": "Mate · fili 'oku ma'u",
	"game.life.deadVoteSpentShort": "Mate · fakamoleki 'a e fili",
	"game.life.doubleDeadVoteAvailableShort": "Mate 'e ua · fili 'oku ma'u",
	"game.life.doubleDeadVoteSpentShort": "Mate 'e ua · fakamole 'a e fili",
	"game.noRole": "'Ikai ha fatongia .",
	"game.team": "Timi",
	"game.rolesWithoutTeam": "'Ikai ha timi .",
	"game.role.actual": "Fatongia mo'oni .",
	"game.role.shown": "Fakahaa'i 'a e fatongia .",
	"game.role.night": "Fatongia 'o e po .",
	"game.role.claimed": "Fatongia 'oku taukave'i .",
	"game.statuses": "Ngaahi tu'unga",
	"game.status": "Tu'unga",
	"game.statusDuration": "Po {from}-{until}",
	"game.openEnded": "fakaava",
	"game.newStatus": "Tu'unga fo'ou",
	"game.deletePlayer": "Tamate'i 'a e tokotaha va'inga",
	"game.player": "Va'inga",
	"game.selectPlayer": "Fili 'a e tokotaha va'inga ...",
	"game.addPlayer": "+ Tokotaha vaʻinga",
	"game.deleteEmptySeat": "Tamate'i 'a e sea 'ata'ataa",
	"game.emptySeat": "'Oku 'ata'ataa 'a e sea ko 'eni.",
	"game.selectSeatPrompt": "Fili ha sea.",
	"game.playerWithName": "Tokotaha vaʻinga: {name}",
	"game.deleteQuestion": "tamate'i?",
	"game.newSeatAfter": "sea fo'ou hili 'a e 2010.",
	"game.addQuestion": "tānaki atu?",
	"game.seatActionCancel": "Kaniseli",
	"game.unsavedTitle": "Va'inga 'oku te'eki ke fakahaofi.",
	"game.saveAndExit": "Fakahaofi mo mavahe mei he va'inga .",
	"game.exitWithoutSaving": "Hu ki tu'a mei he va'inga 'o 'ikai fakahaofi .",
	"game.saveFailedTitle": "Na'e 'ikai lava ke fakahaofi 'a e faile.",
	"game.targetExists":
		"'Oku 'osi 'i ai ha faile 'oku 'i ai 'a e hingoa ko 'eni.",
	"game.saveRecoveryQuestion":
		"Ko e hā te ke fie fai ki he ngāue fakahaofi ʻoku ʻikai lava?",
	"game.storageCommandInactive":
		"'Oku 'ikai ke toe ngaue 'a e fekau 'o e tanaki'anga.",
	"game.decideLater": "Fakapapau'i 'amui ange .",
	"game.setup": "Fakahokohoko",
	"game.nightNumber": "Po {number}",
	"game.dayNumber": "'Aho {number}",
	"game.backToGame": "Foki ki he va'inga .",
	"game.log.title": "Loka",
	"game.log.empty": "'Oku te'eki ke 'i ai ha ngaahi hū 'i he log.",
	"game.log.timeAdvanced": "Taimi kimu'a: {oldTime} → {newTime}.",
	"game.log.timeRewound": "Taimi fakafoki: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Tu'unga mo'ui 'o e {player}: {oldState} → {newState}.",
	"game.log.statusApplied":
		"Faka'aonga'i 'a e tu'unga {status} ki he {player}.",
	"game.log.rolesDistributed": {
		plural: {
			other: "{count} ngaahi fatongia 'oku tufaki fakatu'upakee.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			other: "{count} ngaahi fatongia kuo fili 'oku tufaki fakatu'upakee.",
		},
	},
	"game.log.seatMoved":
		"Hiki 'a e tokotaha va'inga {playerName} mei he sea {fromSeat} ki he sea {toSeat}.",
	"game.log.seatsSwapped": "Fetongi sea {seatA} mo e sea {seatB}.",
	"game.log.playerAppended":
		"Tuku 'a e tokotaha va'inga {playerName} 'i he sea {toSeat}.",
	"game.log.playerInserted":
		"Fakahu 'a e tokotaha va'inga {playerName} 'i he sea {toSeat}.",
	"game.log.playerRemoved":
		"To'o 'a e tokotaha va'inga {playerName} mei he sea {fromSeat}.",
	"game.log.seatOrderChanged": "Naʻe liliu ʻa e tuʻutuʻuni ʻo e nofoʻangá.",
	"game.roleReveal.navigation": "Fakahaa'i 'a e fatongia .",
	"game.roleReveal.prompt":
		"Fakahaa'i {player} (nofo'anga {seat}) honau fatongia. Lomiʻi ke fakahā.",
	"game.overview.seat": "Nofo",
	"game.overview.role": "Fatongia .",
	"game.sourceAndTarget": "Ma'u'anga fakamatala/taumu'a",
	"game.source": "Ma'u'anga fakamatala",
	"game.target": "Taketi .",
	"game.overview.playerAccessible": "{name}, sea {seat}{marker}",
	"game.overview.shownRole": "Fakahaa'i: {role}",
	"game.overview.nightRole": "Po: {role}",
	"game.night.noActiveRoles":
		"'Ikai ha ngaahi fatongia 'o e po-ngaue ki he po ko 'eni.",
	"game.night.actionFor": "Ngaue ki he {player}",
	"game.night.action": "Ngaue .",
	"game.night.on": "ʻi he",
	"game.night.targetPlayer": "Va'inga taumu'a .",
	"game.night.noEffect": "Na'e 'ikai ha ola 'o e ngaue.",
	"game.night.execute": "Fakahoko",
	"game.night.kill": "Fakapoongi",
	"game.night.resurrect": "Toetuʻu .",
	"game.action.kill": "tamate'i",
	"game.action.resurrect": "toetuʻu .",
	"game.action.applyStatus": "faka'aonga'i 'a e tu'unga",
	"game.action.unknown": "ngaue 'oku 'ikai 'ilo'i (kouti 'i loto: {action})",
	"game.life.dead": "Mate .",
	"game.warning.playerNotFound":
		"'Oku 'ikai ke 'i ai ha tokotaha va'inga “{playerId}”.",
	"game.warning.statusNotFound": "'Oku 'ikai ke 'i ai ha tu'unga “{statusId}”.",
	"game.warning.actorNotFound":
		"'Oku 'ikai ke 'i ai ha tokotaha va'inga “{playerId}”.",
	"game.warning.targetNotFound":
		"'Oku 'ikai ke 'i ai ha tokotaha va'inga taumu'a “{playerId}”.",
	"game.warning.actualRoleNotFound":
		"Na'e 'ikai ke ma'u ha fatongia mo'oni ki he tokotaha va'inga “{playerId}”.",
	"game.warning.abilityAmbiguous":
		"Ko e malava 'o e fatongia “{roleName}” 'oku 'ikai mahino.",
	"game.warning.statusAmbiguous":
		"Ko e tu'unga ke faka'aonga'i 'oku 'ikai mahino.",
	"game.warning.voteAlreadySpent": "Kuo 'osi fakamoleki 'a e fili faka'ai'ai.",
	"game.warning.abilityNotAllowed":
		"Fatongia “{roleName}” ‘oku ‘ikai ke ne faka’ata ‘a e ngaue “{action}”.",
	"game.warning.statusNotAllowed":
		"Fatongia “{roleName}” ‘e ‘ikai lava ke faka’aonga’i ‘a e tu’unga “{statusId}”.",
	"game.statusEditor.title": "Fakatonutonu 'a e tu'unga",
	"game.statusEditor.status": "Tu'unga",
	"game.statusEditor.fromNight": "Mei he po .",
	"game.statusEditor.untilNight": "Kae 'oua kuo po'uli .",
	"game.statusEditor.note": "Fakatokanga'i ange",
	"game.playerName": "Hingoa 'o e tokotaha va'inga",
	"recovery.kind.game": "fakahaofi 'a e va'inga",
	"recovery.kind.template": "sipinga",
	"recovery.kind.ruleSet": "seti tu'utu'uni",
	"recovery.backupFile": "faile fakafetongi",
	"recovery.temporaryFile": "faile fakaakeake fakataimi .",
	"recovery.incompleteSave": "'Oku 'ikai kakato 'a e ngaue fakahaofi .",
	"recovery.openCount": "({count} fakaava)",
	"recovery.orphanedFile":
		"Na'e ma'u ha {recoveryFile}, ka 'oku 'ikai ke 'i ai ha faile fe'unga mo e {kind}.",
	"recovery.twoFiles":
		"Na'e ma'u ha faile motu'a mo ha faile 'e lava ke fo'ou ki he {kind} “{id}”.",
	"recovery.keepOld": "Tauhi 'a e faile motu'a .",
	"recovery.keepNew": "Tauhi ha faile fo'ou .",
	"recovery.keepBothFiles": "Tauhi 'a e ongo faile .",
	"recovery.exportBrokenFile": "Fakahū ki tuʻapuleʻanga ʻa e faile kuo maumau",
	"recovery.decideLater": "Fakapapau'i 'amui ange .",
	"recovery.invalidObjectTitle":
		"Kuo 'ilo'i 'a e me'a kuo fakahaofi 'oku 'ikai ke 'aonga",
	"recovery.affectedObject": "Meʻa ʻoku uesia ({kind}): “{reference}”",
	"recovery.file": "Faile",
	"recovery.suggestedFileName": "Fokotu'u 'a e hingoa 'o e faile",
	"recovery.repairObject": "Fakalelei'i 'a e me'a .",
	"recovery.repairFileName": "Fakalelei'i 'a e hingoa 'o e faile",
	"recovery.exportObject": "Me'a 'oku 'ave ki tu'apule'anga",
	"recovery.deleteObject": "Tamate'i 'a e me'a",
	"recovery.reason.invalidRuleSet":
		"'Oku 'ikai ke 'i ai ha fokotu'utu'u 'oku 'aonga 'a e seti tu'utu'uni kuo fakahaofi.",
	"recovery.reason.invalidFileName":
		"'Oku 'ikai ke muimui 'a e faile JSON ki he ngaahi tu'utu'uni fakahingoa.",
	"recovery.reason.decodeFailed":
		"Na'e 'ikai lava ke faka'uhinga'i 'a e faile.",
	"recovery.reason.invalidJson":
		"'Oku 'ikai ke 'i ai ha JSON 'oku 'aonga 'i he faile.",
	"recovery.reason.invalidTemplate":
		"'Oku 'ikai ko ha sipinga 'oku 'aonga 'a e JSON.",
	"recovery.reason.invalidGame":
		"'Oku 'ikai ko ha va'inga 'oku fakahaofi 'oku 'aonga 'a e JSON.",
	"recovery.rememberDecision":
		"Manatu'i 'a e tu'utu'uni ko 'eni pea faka'aonga'i ia ki he ngaahi fehalaaki kotoa pe 'o e fa'ahinga tatau .",
	"recovery.library.missing": "Na'e 'ikai lava ke ma'u 'a e laipeli.",
	"recovery.library.orphanedTemporary":
		"Na'e ma'u ha faile fakaakeake fakataimi, ka 'oku 'ikai ke 'i ai 'a e laipeli fe'unga.",
	"recovery.library.orphanedBackup":
		"Na'e ma'u ha faile fakafetongi, ka 'oku 'ikai ke 'i ai 'a e laipeli fe'unga.",
	"recovery.library.decodeFailed":
		"Na'e 'ikai lava ke decode 'a e faile 'o e laipeli.",
	"recovery.library.invalidJson":
		"'Oku 'ikai ke 'i he faile 'o e laipeli 'a e JSON 'oku totonu.",
	"recovery.library.invalidRuleSet":
		"'Oku 'i he laipeli ha seti tu'utu'uni 'oku 'ikai ke 'aonga.",
	"recovery.library.invalidDocument":
		"'Oku 'ikai ko ha laipeli 'oku 'aonga 'a e JSON.",
	"recovery.library.title": "'Oku 'ikai lava ke lau 'a e laipeli .",
	"recovery.library.restoreBackup": "Fakafoki mai 'a e backup .",
	"recovery.library.repair": "Fakalelei'i 'a e laipeli .",
	"recovery.library.createEmpty": "Fa'u ha laipeli 'ata'ataa fo'ou .",
	"recovery.library.export": "Laipeli 'o e 'ave ki tu'apule'anga",
	"rolesForShowing.title": "Ngaahi fatongia ke fakahaa'i .",
	"rolesForShowing.closePreview": "Tāpuni ʻa e tomuʻa vakaiʻí",
	"rolesForShowing.freeText": "Tohi tau'ataina",
	"rolesForShowing.roles": "Ngaahi fatongia",
	"rolesForShowing.removeRole": "To'o 'a e {name}",
	"rolesForShowing.empty": "'Oku te'eki ke fili ha ngaahi fatongia.",
	"rolesForShowing.addRole": "+ Fatongia .",
	"rolesForShowing.showSymbol": "Fakahaa'i 'a e faka'ilonga 'o e fatongia .",
	"rolesForShowing.preview": "Tomu'a vakai'i",
	"rolesForShowing.addRoleTitle": "Tānaki atu ʻa e fatongia .",
	"roleDistribution.title":
		"Vahe'i 'a e ngaahi fatongia 'i he founga fakatu'upakee .",
	"roleDistribution.teamDistribution": "Tufaki'anga koloa 'a e timi .",
	"roleDistribution.roleSelection": "Fili 'o e fatongia .",
	"roleDistribution.type": "Founga tufaki'anga fatongia .",
	"roleDistribution.random.title":
		"Tufaki 'a e ngaahi fatongia 'o e randomly .",
	"roleDistribution.random.detail":
		"Seti 'a e ngaahi lahi 'o e timi pea tohi 'a e ngaahi fatongia .",
	"roleDistribution.selected.title":
		"Tufaki 'a e ngaahi fatongia kuo fili 'i he randomly .",
	"roleDistribution.selected.detail":
		"Fili ha ngaahi fatongia pau pea vahe'i kinautolu 'i he founga fakatu'upakee .",
	"roleDistribution.manual.title": "Vahe'i 'a e ngaahi fatongia 'i he nima .",
	"roleDistribution.manual.detail":
		"Vahe'i 'a e ngaahi fatongia 'amui ange 'i he screen va'inga .",
	"roleDistribution.overwriteRunning":
		"'Oku 'osi lele 'a e va'inga. 'E tohi'i 'a e ngaahi fatongia mo'oni, fakahaa'i mo e po 'oku 'i ai.",
	"roleDistribution.overwriteAssigned":
		"ʻE tohiʻi ʻa e ngaahi fatongia kuo ʻosi vaheʻí.",
	"roleDistribution.redistribute": "Toe tufaki 'a e ngaahi fatongia .",
	"roleDistribution.uniqueRoleMultiple":
		"Fatongia makehe kuo fili 'o laka hake he tu'o taha .",
	"roleDistribution.decrease": "Fakasi'isi'i {name}",
	"roleDistribution.count": "Lau ki he {name}",
	"roleDistribution.increase": "Fakalahi {name}",
	"roleDistribution.freePlayers": "Kau va'inga 'oku te'eki ke vahe .",
	"roleDistribution.distribute": "Tufaki 'a e ngaahi fatongia .",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			other:
				"Timi “{teamName}” 'oku 'ikai ha ngaahi fatongia, ko ia na'e 'ikai lava 'a e tufaki'anga fatongia ki he {count} kole 'a e kau va'inga.",
		},
	},
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			other:
				"Role distribution failed: {requestedCount} players were requested for team “{teamName}”, but there are only {count} distinct roles and no repeatable role.",
		},
	}, // This value isn't accurate translated, yet.
	"scenarioEditor.objectType": "Fa'ahinga me'a .",
	"scenarioEditor.teams": "Ngaahi timi",
	"scenarioEditor.roles": "Ngaahi fatongia",
	"scenarioEditor.players": "Kau va'inga .",
	"scenarioEditor.statuses": "Ngaahi tu'unga",
	"scenarioEditor.readingDetails": "Lau 'a e ngaahi fakaikiiki ...",
	"scenarioEditor.create": "+ Faʻu .",
	"scenarioEditor.new.teams": "Timi fo'ou .",
	"scenarioEditor.new.roles": "Fatongia fo'ou .",
	"scenarioEditor.new.players": "Va'inga fo'ou .",
	"scenarioEditor.new.statuses": "Tu'unga fo'ou",
	"scenarioEditor.saveChange": "Fakahaofi 'a e liliu",
	"scenarioEditor.saveAsNewRuleSet":
		"Tauhi 'a e liliu ko ha seti tu'utu'uni fo'ou .",
	"scenarioEditor.saveAsNewTemplate": "Tauhi 'a e liliu ko ha sipinga fo'ou .",
	"scenarioEditor.newGameWithRuleSet":
		"Va'inga fo'ou mo e tu'utu'uni ko 'eni 'oku seti .",
	"scenarioEditor.newGameFromTemplate":
		"Va'inga fo'ou mei he sipinga ko 'eni .",
	"scenarioEditor.saveCopy": "Tauhi ko e tatau .",
	"scenarioEditor.unsavedChanges":
		"'Oku te'eki ke fakahaofi 'a e ngaahi liliu.",
	"scenarioEditor.unsavedRuleSet":
		"'Oku te'eki ke fakahaofi 'a e seti tu'utu'uni.",
	"scenarioEditor.unsavedTemplate": "'Oku te'eki ke fakahaofi 'a e sipinga.",
	"scenarioEditor.saveAndContinue": "Tauhi & hoko atu",
	"scenarioEditor.continueWithoutSaving":
		"Hokohoko atu 'o 'ikai ke fakahaofi .",
	"scenarioEditor.saveAndExit": "Fakahaofi pea mavahe .",
	"scenarioEditor.exitWithoutSaving": "Hu ki tu'a 'o 'ikai fakahaofi .",
	"scenarioEditor.editDetails": "Fakatonutonu 'a e ngaahi fakaikiiki",
	"scenarioEditor.closeDetails": "Tapuni 'a e vakai ki he fakaikiiki",
	"scenarioEditor.displayName": "Hingoa faka'ali'ali ({language})",
	"scenarioEditor.order": "hokohoko",
	"scenarioEditor.teamOrder": "Ko e 'ota 'a e timi",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration":
		"Lolotonga 'o e default 'i he ngaahi po (0 = ta'efakangatangata)",
	"scenarioEditor.team": "Timi",
	"scenarioEditor.firstNightOrder": "'Ota 'i he 'uluaki po .",
	"scenarioEditor.otherNightOrder": "'Ota mei he po hono ua .",
	"scenarioEditor.unique": "Makehe?",
	"scenarioEditor.activeAbilities": "Ngaahi malava ngaue .",
	"scenarioEditor.canKill": "'E lava ke tamate'i .",
	"scenarioEditor.canResurrect": "'E lava ke toetu'u .",
	"scenarioEditor.canApplyStatuses":
		"'E lava ke faka'aonga'i 'a e ngaahi tu'unga .",
	"scenarioEditor.noStatuses":
		"'Oku te'eki ke faka'uhinga'i ha ngaahi tu'unga.",
	"scenarioEditor.unicodeSymbol": "Faka'ilonga 'o e Unicode .",
	"scenarioEditor.unicodePreview": "Tomu'a vakai'i 'o e Unicode",
	"scenarioEditor.useColor": "Ngaue'aki 'a e lanu .",
	"scenarioEditor.editColor": "Fakatonutonu lanu .",
	"scenarioEditor.colorPickerTitle": "Fili lanu .",
	"scenarioEditor.colorCode": "Kouti hex RGB",
	"scenarioEditor.colorPreview": "Tomu'a vakai'i lanu",
	"scenarioEditor.apply": "Fakaʻaongaʻi",
	"scenarioEditor.deleteQuestion": "Mo'oni 'a e tamate'i 'a e “{name}”?",
	"scenarioEditor.workingCopy": "Ko e tatau 'o e ngaue .",
	"app.closeError": "Tāpuni ʻa e fekau hala .",
	"app.exited": "Kuo mavahe 'a e App.",
	"app.restart": "Toe kamata 'a e app",
	"appError.checkFiles": "Na'e 'ikai lava ke vakai'i 'a e ngaahi faile.",
	"appError.settingsUpdate": "Na'e 'ikai lava ke liliu 'a e ngaahi tu'unga.",
	"appError.settingsOpen": "Na'e 'ikai lava ke fakaava 'a e ngaahi setingi.",
	"appError.continueLastGame":
		"Na'e 'ikai lava ke hoko atu 'a e va'inga faka'osi.",
	"appError.continueGame": "Na'e 'ikai lava ke hoko atu 'a e va'inga.",
	"appError.openPreparedGame":
		"Na'e 'ikai lava ke fakaava 'a e va'inga na'e teuteu'i.",
	"appError.restoreOldFile":
		"Na'e 'ikai lava ke fakafoki mai 'a e faile motu'a.",
	"appError.retryStorageCommand":
		"'Oku 'ikai lava ke toe feinga'i 'a e fekau 'o e tanaki'anga.",
	"appError.finishStorageCommand":
		"'Oku 'ikai lava ke fakakakato 'a e fekau 'o e tanaki'anga.",
	"appError.continueStorageCommand":
		"'Oku 'ikai lava ke hoko atu 'a e fekau 'o e tanaki'anga.",
	"appError.saveGamesUnavailable":
		"'Oku 'ikai lava ke fakahaofi 'a e ngaahi va'inga kuo fakahaofi.",
	"appError.saveTemplatesUnavailable":
		"'Oku 'ikai lava ke fakahaofi 'a e ngaahi sipinga.",
	"appError.changeSeatOrder":
		"Na'e 'ikai lava ke liliu 'a e tu'utu'uni 'o e nofo'anga.",
	"appError.savePlayer": "Na'e 'ikai lava ke fakahaofi 'a e tokotaha va'inga.",
	"appError.deleteEmptySeat": "Na'e 'ikai lava ke tamate'i 'a e sea 'ata'ataa.",
	"appError.deletePlayer": "Na'e 'ikai lava ke tamate'i 'a e tokotaha va'inga.",
	"appError.advanceTime": "Na'e 'ikai lava ke fakalakalaka 'a e taimi va'inga.",
	"appError.rewindTime": "Na'e 'ikai lava ke rewound 'a e taimi va'inga.",
	"appError.applyGameChanges":
		"Na'e 'ikai lava ke faka'aonga'i 'a e ngaahi liliu 'o e va'inga.",
	"appError.distributeRoles": "Na'e 'ikai lava ke tufaki 'a e ngaahi fatongia.",
	"startup.initializeFiles":
		"Na'e 'ikai lava ke kamata'i 'a e ngaahi faile 'o e App.",
	"startup.repairFileNames":
		"Na'e 'ikai lava ke fakalelei'i 'a e ngaahi hingoa 'o e faile 'i loto.",
	"startup.loadSettings":
		"Na'e 'ikai lava ke uta 'a e ngaahi setingi. 'E ngaue'aki 'a e ngaahi mahu'inga 'o e default.",
	"startup.rootMissing": "'Oku mole 'a e 'elemeniti HTML mo e ID “aka”.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
