import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const vendaGuiMessages = {
	"audio.title": "Audio",
	"audio.description":
		"Muzika wa vhulenda masiari na vhusiku, na mibvumo mipfufhi musi zwipiḓa zwi tshi shanduka.",
	"audio.music": "Background music",
	"audio.effects": "Mvelelo dza mubvumo",
	"audio.volume": "Volume",
	"audio.musicVolume": "Music volume",
	"audio.effectsVolume": "Volumu ya mvelelo dza mubvumo",
	"audio.start": "Start audio",
	"audio.unavailable": "Mubvumo a u wanali kha tshishumiswa itshi.",
	"common.back": "murahu",
	"common.tutorial": "Tutorial",
	"common.cancel": "Khansela",
	"common.close": "Valani",
	"common.later": "Nga murahu .",
	"common.import": "U ḓisa",
	"common.export": "U rumela nnḓa",
	"common.share": "Kovhelana",
	"common.rename": "Dzina ḽiswa",
	"common.duplicate": "U dovholola",
	"common.delete": "Phumula",
	"common.deletePermanently": "Phumulani lwa tshoá¹±he",
	"common.name": "Dzina",
	"common.unknown": "a zwi ḓivhei",
	"common.detailsParenthetical": "(Zwidodombedzwa)",
	"common.schemaVersion": "Vhesheni ya tshikima",
	"common.actionsFor": "Nyito dza .",
	"common.moreActionsFor": "Zwiá¹…we zwiito zwa {name}",
	"common.cancelImport": "Khantsela u dzhena",
	"common.tryRepair": "Lingedzani u lugisa .",
	"common.keepBoth": "Vhulungani zwoá¹±he .",
	"common.restored": "Yo vhuyedzedzwa {index}",
	"common.ok": "EE",
	"common.next": "Zwi tevhelaho",
	"common.save": "Vhulunga",
	"common.saving": "U vhulunga ...",
	"common.select": "Khethani ...",
	"common.overwrite": "U á¹…wala nga ná¹±ha",
	"common.retry": "Lingedzani hafhu",
	"common.yes": "Ee",
	"common.no": "Hai",

	"emoji.search": "Emoji dza u ṱoḓa",
	"emoji.search_label": "Emoji search", // Not translated yet
	"emoji.pick": "Khethani emoji",
	"emoji.no_results": "No matching emojis found.", // Not translated yet
	"emoji.clear_search": "Clear search field", // Not translated yet
	"emoji.results": {
		plural: {
			one: "{count} mvelelo ya u ṱoḓa",
			other: "{count} search results", // Not translated yet
		},
	},
	"emoji.category_navigation": "Khethekanyo dza emoji",
	"emoji.reactions": "Emoji reactions", // Not translated yet
	"emoji.expand_reactions": "Sumbedzani emoji dzothe",
	"emoji.loading": "Loading emoji picker …", // Not translated yet
	"emoji.loading_error": "Tshikhethi tsha emoji a tsho ngo kona u ḓadzwa.",
	"emoji.retry_loading": "Lingedzani hafhu u ḓadza",
	"emoji.skinTone.neutral": "Skin tone: neutral", // Not translated yet
	"emoji.skinTone.light": "Muvhala wa lukanda: tshedza",
	"emoji.skinTone.mediumLight": "Muvhala wa lukanda: tshedza tsha vhukati",
	"emoji.skinTone.medium": "Skin tone: medium", // Not translated yet
	"emoji.skinTone.mediumDark": "Muvhala wa lukanda: vhukati ha swiswi",
	"emoji.skinTone.dark": "Skin tone: dark", // Not translated yet

	"emoji.category.smileys_people": "vhathu & muvhili",
	"emoji.category.animals_nature": "zwipuka & mvelo",
	"emoji.category.food_drink": "zwiḽiwa na zwinwiwa",
	"emoji.category.travel_places": "nyendo & fhethu",
	"emoji.category.activities": "activities", // Not translated yet
	"emoji.category.objects": "zwithu",
	"emoji.category.symbols": "zwiga",
	"emoji.category.flags": "fulaga",
	"emoji.category.suggested": "I Shumiswa Lunzhi",
	"emoji.category.custom": "Emoji dzo khetheaho",
	"emoji.category.suggested_recent": "Recently Used", // Not translated yet
	"emoji.category.preview_mood": "What's your mood?", // Not translated yet

	"home.eyebrow": "Mulanguli wa mutambo",
	"home.mainMenu": "Menyu muhulwane",
	"home.continueGame": "Bvelani phanḓa na mutambo .",
	"home.latestSave": "Mutambo wo vhulungwaho wa zwenezwino",
	"home.noCurrentGame": "Ahuna mutambo wa zwino une wa vha hone",
	"home.newGame": "Mutambo muswa .",
	"home.loadGame": "Mutambo wa u hwala .",
	"home.manageScenarios": "U langa zwiimo .",
	"home.settings": "Zwishumiswa",
	"home.exitApp": "Bvani kha app",
	"home.exitQuestion": "U bva kha app?",
	"home.exitConfirm": "U bva",
	"home.exitAnyway": "Bvani naho zwo ralo",
	"home.activeWrites": {
		plural: {
			one: "{count} mushumo wa u vhulunga u kha ḓi shuma.",
			other: "{count} mishumo ya u vhulunga i kha ḓi shuma.",
		},
	},

	"newGame.title": "Mutambo muswa .",
	"newGame.startingPoint": "Fhethu ha u thoma .",
	"newGame.useRuleSet": "Shumisani sethe ya milayo ({count})",
	"newGame.ruleSetDetail": "Khethani mbalo ya mutambi muswa na dzina .",
	"newGame.useTemplate": "Shumisani themamveledziso ({count})",
	"newGame.templateDetail": "Shumisani nzudzanyo ya mutambo yo lugiselelwaho .",
	"newGame.ruleSet": "Mulayo wo vhewaho",
	"newGame.template": "Thempleithi",
	"newGame.noEntries": "A hu na zwine zwa nga dzhena",
	"newGame.noRuleSets": "A hu na milayo ine ya vha hone.",
	"newGame.noTemplates": "A hu na thempleithi dzine dza vha hone.",
	"newGame.playerCount": "Mbalo ya vhatambi",
	"newGame.gameName": "Dzina ḽa mutambo",
	"newGame.generatedName": "Zwo bveledzwa nga zwone zwiṋe",
	"newGame.prepare": "Lugiselelani mutambo .",
	"newGame.noRuleSetSelected": "A hu na mulayo wo khethiwaho.",
	"newGame.noTemplateSelected": "A hu na thempleithi yo khethiwaho.",

	"loadGame.title": "Mutambo wa u hwala .",
	"loadGame.search": "Setsha mitambo yo vhulungwaho",
	"loadGame.reading": "U vhala mitambo yo vhulungwaho ...",
	"loadGame.repairImportQuestion": "U lugisa faila ya u dzhena?",
	"loadGame.alreadyExists": "Mutambo wo vhulungwaho u hone",
	"loadGame.existingFile": "Faela ine ya vha hone",
	"loadGame.importedFile": "Faela yo ḓiswaho nnḓa",
	"loadGame.overwriteExisting": "Ṅwalani nṱha ha faila i re hone",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName":
		"Itani khophi i re na dzina ḽi sa shumiswi",
	"loadGame.players": {
		plural: {
			one: "mutambi wa {count}",
			other: "Vhatambi vha {count}",
		},
	},
	"loadGame.loading": "U ḓadza ...",
	"loadGame.noMatches":
		"A hu na mitambo yo vhulungwaho i tshimbilelanaho yo wanalaho.",
	"loadGame.deleteQuestion": "Ngoho u phumula “{name}”?",
	"loadGame.setup": "U dzudzanya",
	"loadGame.night": "Vhusiku {number}",
	"loadGame.day": "Duvha {number}",
	"loadGame.readError": "Mutambo wo vhulungwaho a wo ngo kona u vhaliwa.",

	"scenarios.title": "U langa zwiimo .",
	"scenarios.filter": "Zwiitea zwa u sefa",
	"scenarios.filter.all": "Zwoá¹±he",
	"scenarios.filter.ruleSets": "Milayo yo vhewaho .",
	"scenarios.filter.templates": "Thempleithi",
	"scenarios.ruleSet": "Mulayo wo vhewaho",
	"scenarios.template": "Thempleithi",
	"scenarios.reading": "U vhala zwiitea ...",
	"scenarios.empty": "A hu na zwiá¹±ori zwine zwa vha hone.",
	"scenarios.create": "U sika .",
	"scenarios.newRuleSet": "Mulayo muswa wo vhewaho .",
	"scenarios.invalidRuleSet": "Mulayo u sa shumiho wo vhewaho",
	"scenarios.ruleSetVersion": "Vhesheni {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} thimu",
			other: "{count} thimu",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "Mishumo ya {count}", // Fallback count wording remains under linguistic review.
			other: "zwipiḓa zwa {count}",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} tshidulo · {ruleSet}",
			other: "Zwidulo zwa {count} · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Zwo vhulungea: {date}",
	"scenarios.newWorkingCopy": "Khophi ntswa i shumaho .",
	"scenarios.duplicated": "Zwo dovhololwa",
	"scenarios.detailsReading": "U vhala zwidodombedzwa ...",
	"scenarios.loadError": "Tshiṱirathedzhi a tsho ngo kona u ḓadzwa.",
	"scenarios.exportUnsupported":
		"Vhudzulo ha zwino a vhu tikedzi u rumela nnḓa.",
	"scenarios.exported": "“{name}” yo rumelwa nnḓa.",
	"scenarios.shared": "“{name}” yo kovhekana.",
	"scenarios.copySaved": "Khophi ntswa yo vhulungea.",
	"scenarios.changesSaved": "Tshanduko dzo vhulungea.",
	"scenarios.justSaved": "Ndo tou vhulunga",
	"scenarios.detailExported": "Tshiṱirathedzhi tsho rumelwaho nnḓa.",
	"scenarios.detailShared": "Tshiimo tsho kovhekanywaho.",
	"scenarios.deleted": "“{name}” yo bviswa.",
	"scenarios.renamed": "Dzina ḽo shandukiswa ḽa vha “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” yo dovhololwaho.",
	"scenarios.restoredRestriction":
		"Thempleithi yo vhuedzedzwaho i nga dovhololwa fhedzi kana ya rumelwa nnḓa.",
	"scenarios.repairImportQuestion": "U lugisa faila ya u dzhena?",
	"scenarios.ruleSetExists": "Mulayo wo vhewaho u hone",
	"scenarios.templateExists": "Thempleithi i hone kale",
	"scenarios.existingObject": "Tshithu tshi re hone .",
	"scenarios.importedObject": "Tshithu tsho ḓiswaho",
	"scenarios.overwriteExisting": "Ṅwalani nṱha ha tshithu tshi re hone",
	"scenarios.deleteQuestion": "Ngoho u phumula “{name}”?",

	"settings.title": "Zwishumiswa",
	"settings.general": "Zwoá¹±he",
	"settings.language": "Luambo .",
	"settings.language.system": "Luambo lwa sisiá¹±eme .",
	"settings.appearance": "Mbonalo .",
	"settings.theme.system": "Sisiá¹±eme",
	"settings.theme.light": "Tshedza",
	"settings.theme.dark": "Swiswi",
	"settings.duringGame": "Nga tshifhinga tsha mutambo .",
	"settings.hideExpiredStatuses": "U dzumba zwiimo zwo fhelaho",
	"settings.seatCircleNorthFirst":
		"Vheani tshidulo tsha u thoma ná¹±ha ha tshati ya zwidulo zwa tshitendeledzi.",
	"settings.seatCircleNorthLast":
		"Vheani tshidulo tsha u fhedzisela ná¹±ha ha tshati ya zwidulo zwa tshitendeledzi.",
	"settings.seatCircleClockwise": "Nga thungo ya watshi",
	"settings.seatCircleCounterClockwise":
		"U dzudzanya zwidulo nga nḓila ine ya fhambana na tshifhinga u mona na tshiṱereke.",
	"settings.keepScreenAwake": "Kha vha dzule vho vuwa tshikirini .",
	"settings.hapticFeedback": "Vhupfiwa ha Haptic",
	"settings.autoRotate": "U ḓi-rembulusa",
	"settings.accessibility": "U swikelelea",
	"settings.textSize": "Saizi ya maá¹…walo",
	"settings.textSize.small": "Muá¹±uku",
	"settings.textSize.standard": "Tshiimo",
	"settings.textSize.large": "Khulwane",
	"settings.reduceMotion": "U fhungudza u tshimbila .",
	"settings.data": "Datha",
	"settings.createBackup": "Kha vha ite bekhaphu",
	"settings.exportLibrary": "Laiburari ya u rumela nnḓa",
	"settings.shareBackup": "Kovhelanani bekhaphu",
	"settings.shareLibrary": "Rumelani ḽaiburari ni tshi shumisa iṅwe app .",
	"settings.backupShared": "Backup yo kovhekana.",
	"settings.restoreLibrary": "Vhuyedzedza ḽaiburari",
	"settings.replaceLibrary": "U bvisa ḽaiburari",
	"settings.deleteAllData": "Phumula data yothe",
	"settings.about": "Nga ha .",
	"settings.version": "Vhesheni",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "Vhonani ḽaisentsi",
	"settings.copyrightHolder": "Mufari wa pfanelo dza u á¹…wala",
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Laisentsi ya sofuthiwee",
	"settings.openSourceLicenses": "Ḽaisentsi dza tshisima tsho vuleaho",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"Ahuna warranty yo ṋetshedzwaho. Ni nga shumisa, u shandula, na u phaḓaladza hafhu sofuthiwee iyi nga fhasi ha milayo ya AGPL-3.0-only.",
	"settings.backupCreated": "Bekhaphu ya ḽaiburari yo sikwa.",
	"settings.restoreComplete": "Laiburari yo vusuludzwa tshoá¹±he.",
	"settings.restoreDiscarded": {
		plural: {
			one: "Laiburari yo vhuyedzedzwa. {count} mulayo u sa shumi wo laá¹±iwa.",
			other:
				"Laiburari yo vhuyedzedzwa. {count} sethe dza milayo dzi sa shumi dzo laá¹±iwa.",
		},
	},
	"settings.replaceQuestion": "U dzhiela vhudzulo ḽaiburari yoṱhe?",
	"settings.replaceDescription":
		"Laiburari ya zwino i ḓo dzhielwa vhudzulo nga “{fileName}”.",
	"settings.currentStorageVersion": "Vhesheni ya vhudzulo ha zwino",
	"settings.importedStorageVersion": "Vhesheni ya vhudzulo yo ḓiswaho",
	"settings.unknown": "a zwi ḓivhei",
	"settings.validRuleSets": "Sethe dza milayo i shumaho",
	"settings.discardedRuleSets": "Mulayo wo vhea u laá¹±a .",
	"settings.invalidRuleSetsDiscarded":
		"Sethe dza milayo dzi sa shumi dzi ḓo laṱiwa: {ids}",
	"settings.importValidOnly":
		"U dzhia zwithu zwi bvaho nnḓa zwi a shuma fhedzi",
	"settings.tryRepair": "Lingedzani u lugisa .",
	"settings.saveFailedTitle": "Zwiá¹±irathedzhi a zwo ngo kona u vhulungwa.",
	"settings.saveFailedQuestion": "Ni nga takalela u lingedza hafhu?",

	"error.unknown": "Vhukhakhi vhu sa ḓivhei.",
	"error.technicalDetails": "Zwidodombedzwa zwa thekhinikhala .",
	"error.technicalInline": "Zwidodombedzwa zwa thekhinikhala: {details}",
	"error.details.copy": "Khophisa zwidodombedzwa .",
	"error.details.copied": "Yo kopiwa",
	"error.details.source": "Tshisima",
	"error.details.operation": "Mushumo",
	"error.details.subject": "Thero",
	"error.details.reason": "Muhumbulo",
	"error.details.diagnostic": "U á¹±ola",
	"error.details.type": "Lushaka lwa vhukhakhi",
	"error.details.message": "Mulaedza wa vhukhakhi",
	"error.details.cause": "Tshiitisi",
	"error.details.stack": "U tevhela tshiá¹±eki",
	"error.unexpected":
		"Vhukhakhi ha u shumisa vhu songo lavhelelwaho. Kha vha vhige vhukhakhi uhu.",
	"error.dataNotFound": "Datha yo vhulungwaho a i nga wanali.",
	"error.dataUnreadable": "Datha yo vhulungwaho a i nga vhaliwi.",
	"error.storageUnavailable": "Vhudzulo a vhu wanali zwa zwino.",
	"error.diskFull":
		"Vhudzulo ho ḓala. Vhofhololani tshikhala nahone ni lingedze hafhu.",
	"error.writeFailed":
		"Datha a yo ngo kona u vhulungwa nga nḓila yo tsireledzeaho.",
	"error.targetExists": "Datha i hone kale kha tshipikwa tsha u vhulunga.",
	"error.invalidFileReference": "Referensi ya faela a i shumi.",
	"error.incompleteRecovery": "Datha ya u vhuyedzedza a yo ngo fhelela.",
	"error.invalidJson": "Faela a i na JSON i shumaho.",
	"error.invalidDocument": "Faela a i na tshivhumbeo tshi shumaho.",
	"error.unsupportedVersion": "Vhesheni ya faela a i tikedziwi.",
	"error.encodingFailed": "U khouda ha faela a zwo ngo kona u vhaliwa.",
	"error.invalidObject": "Tshithu tsho vhulungwaho a tshi shumi.",
	"error.repairFailed": "Tshithu tsho vhulungwaho a tsho ngo kona u lugiswa.",
	"error.decisionExpired": "Tsheo yo humbelwaho a i tsha shuma.",
	"error.decisionRequired":
		"Hu ṱoḓea tsheo phanḓa ha musi mushumo uyu u tshi nga bvela phanḓa.",
	"error.invalidDecision": "Tsheo iyi a i wanali kha mushumo wa zwino.",
	"error.wrongObjectKind":
		"Faela yo khethiwaho a i na lushaka lwa tshithu tsho lavhelelwaho.",
	"error.invalidValue": "Muelo wa u dzhena a u shumi.",
	"error.preconditionNotMet":
		"Mushumo u nga si kone u itwa kha tshiimo tsha zwino.",
	"error.protectedObject":
		"Tshithu tshine tsha khou shumiswa zwa zwino a tshi nga shandukiswa kana u phumulwa.",
	"error.entityNotFound": "Tshithu tsho humbelwaho a tsho ngo wanala.",
	"error.unsupportedMediaType":
		"Lushaka lwa faela lwo khethiwaho a lu tikedziwi.",
	"error.invalidResourceSource": "Tshisima tsha tshifanyiso a tshi shumi.",
	"error.unsafeResourceSource":
		"Tshisima tsha tshifanyiso tsho hanedzwa nga á¹…wambo wa tsireledzo.",
	"error.ruleSetInvalid":
		"Sethe ya mulayo wo vhulungwaho a i na tshivhumbeo tshi shumaho.",
	"error.fileNameInvalid": "Dzina ḽa faela a ḽi shumi.",
	"error.savedDataUnreadable": "Datha yo vhulungwaho a i nga koni u vhaliwa.",
	"error.savedDataInvalidJson": "Datha yo vhulungwaho a i na JSON i shumaho.",
	"error.savedObjectInvalid":
		"Tshithu tsho vhulungwaho a tshi na tshivhumbeo tshi shumaho.",
	"error.savedObjectUnsupportedVersion":
		"Vhesheni ya tshithu tsho vhulungwaho a i tikedziwi.",
	"error.savedObjectEncodingFailed":
		"U khouda ha tshithu tsho vhulungwaho a zwo ngo kona u vhaliwa.",
	"error.savedObjectProcessingFailed":
		"Tshithu tsho vhulungwaho a tsho ngo kona u shumiwa.",
	"error.objectStoreMissing": "Vhengele ḽa zwithu a ḽo ngo wanala.",
	"error.objectStoreUnreadable":
		"Vhengele ḽa zwithu ḽo vha ḽi sa koni u vhaliwa.",
	"error.objectStoreInvalidJson": "Vhengele ḽa zwithu a ḽi na JSON i shumaho.",
	"error.objectStoreInvalid":
		"Vhengele ḽa zwithu a ḽi na tshivhumbeo tshi shumaho.",
	"error.objectStoreUnsupportedVersion":
		"Vhesheni ya vhengele ḽa zwithu a i tikedziwi.",
	"error.objectStoreEncodingFailed":
		"U khouda ha vhengele ḽa zwithu a zwo ngo kona u vhaliwa.",
	"error.objectStoreProcessingFailed":
		"Vhengele ḽa zwithu a ḽo ngo kona u shumiwa.",
	"error.newFileMissing": "Faela ntswa a iho.",
	"error.incompleteWrite": "Mushumo wa u vhulunga u songo fhelelaho.",
	"error.ruleSetStoreInvalidJson":
		"Vhengele ḽa sethe ya mulayo a ḽi na JSON i shumaho.",
	"error.ruleSetsUnreadable":
		"Sethe dza milayo dzo vhulungwaho a dzo ngo kona u vhaliwa.",
	"error.ruleSetStoreInvalid":
		"Vhengele ḽa sethe ya mulayo a ḽi na tshivhumbeo tshi shumaho.",
	"errorBoundary.eyebrow": "Vhukhakhi ha khumbelo",
	"errorBoundary.title": "Muá¹±angano a u koni u sumbedzwa.",
	"errorBoundary.retry": "Lingedzani hafhu",

	"success.imported.game": "Mutambo wo vhulungwaho “{name}” wo bvaho nnḓa.",
	"success.imported.template": "Thempleithi “{name}” yo ḓiswa.",
	"success.imported.ruleSet": "Mulayo wo vhewaho “{name}” wo ḓiswaho.",
	"success.imported.library": "Laiburari yo ḓiswa.",
	"success.recovered.game": "Mutambo wo vhulungwaho “{name}” wo vhuyelela.",
	"success.recovered.template": "Thempleithi “{name}” yo vhuyedzedzwa.",
	"success.recovered.ruleSet": "Mulayo wo vhewaho “{name}” wo vhuyedzedzwa.",
	"success.recovered.library": "Laiburari yo vhuyelela.",
	"success.restored.library": "Laiburari yo vhuyedzedzwa u bva kha bekhaphu.",
	"success.repaired.game": "Mutambo wo vhulungwaho “{name}” wo lugiswa.",
	"success.repaired.template": "Thempleithi “{name}” yo lugiswa.",
	"success.repaired.ruleSet": "Mulayo wo vhewaho “{name}” wo lugiswa.",
	"success.repaired.library": "Laiburari yo lugiswa.",

	"repairReport.title": "Laiburari yo lugiswa .",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} mulayo wo vhewaho wo á¹±anganedzwa.",
			other: "{count} ya milayo yo á¹±anganedzwa.",
		},
	},
	"repairReport.removedRuleSets": "Ho bviswa zwigwada zwa milayo",
	"repairReport.removed.notAnObject":
		"Muá¹…walo wa sethe ya mulayo wo vhulungwaho a si tshithu.",
	"repairReport.removed.repairFailed":
		"Mulayo wo vhewaho wo vha u sa koni u lugiswa.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Mulayo wo vhewaho {ruleSetLabel}: wo engedzwa ṱhalutshedzo ya tshiimo tshi siho “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Mulayo wo vhewaho {ruleSetLabel}: wo bvisa masimu a sa ḓivhei ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Tshigwada tsha {index} kha {ruleSetLabel}: tsho bvisa masimu a sa ḓivhei ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Mushumo {index} kha {ruleSetLabel}: ho bviswa masimu a sa ḓivhei ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"Tshiimo {index} kha {ruleSetLabel}: ho bviswa masimu a sa ḓivhei ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Mulayo wo vhewaho {storedId}: wo shandukisa ID ya u thulana ya vha “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Ho dzhielwa vhudzulo nga ruleSetsById i siho kana i sa shumiho nga tshigoḓelo tshi si na tshithu.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Laiburari: yo bvisa masimu a sa ḓivhei ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Ho dzheniswa tshiga tsha khouthu tshi siho kha vhuimo ha {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Ho engedzwa tshithu tshithihi tshi siho tsha u vala.",
			other: "Ho engedzwa {count} zwiá¹±angu zwa u vala zwi siho.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Ho engedzwa tshiá¹±irathedzhi tshithihi tshi siho tsha u vula.",
			other: "Ho engedzwa {count} zwiá¹±angadzime zwa u vula zwi siho.",
		},
	},

	"game.menu.open": "Vula menyu wa mutambo",
	"game.menu.title": "Menyu wa mutambo",
	"game.menu.actions": "Nyito dza mutambo",
	"game.menu.save": "Vhulunga mutambo",
	"game.menu.saveAs": "Vhulunga mutambo sa .",
	"game.menu.saveAsTemplate": "Vhulunga mutambo sa thempleithi",
	"game.menu.exit": "Mutambo wa u bva",
	"game.menu.manageEntities": "U langa thimu, mishumo na zwiimo .",
	"game.menu.randomizeRoles": "U ṋea mishumo nga u tou nanga .",
	"game.menu.shufflePlayers": "Shuffle vhatambi",
	"game.menu.rolesForShowing": "Mishumo ine ya tea u sumbedzwa .",
	"game.menu.showLog": "Sumbedza ḽogo",
	"game.menu.settings": "Zwishumiswa",
	"game.currentGame": "Mutambo wa zwino",
	"game.unlockSeatOrder": "Vula oda ya zwidulo",
	"game.lockSeatOrder": "Oda ya zwidulo zwa u khiya",
	"game.playerOverview": "Muṱoḓisisi wa mutambi",
	"game.seatOrder": "Oda ya zwidulo",
	"game.zoomControls": "Zoom ya tshidimela tsha u dzula",
	"game.zoomOut": "Zoom nnḓa ha tshidimela tsha zwidulo",
	"game.zoomIn": "Zoom kha tshidimela tsha zwidulo",
	"game.zoomLevel": "Tshiimo tsha u ṱanḓavhudza: phesenthe dza {percent}",
	"game.showSeatCircle": "Sumbedzani tshidimela tsha zwidulo",
	"game.showPlayerOverview": "Sumbedzani á¹±halutshedzo ya mutambi",
	"game.seatAccessible": "Tshidulo {seat}{marker}",
	"game.sourceAndTargetSuffix": ", tshisima na tshipikwa .",
	"game.sourceSuffix": ", tshisima .",
	"game.targetSuffix": ", tshipikwa .",
	"game.deleteSeat": "Phumula tshidulo {seat}",
	"game.addPlayerAfterSeat": "Engedza mutambi nga murahu ha tshidulo {seat}",
	"game.flow": "U elela ha mutambo",
	"game.showRoles": "Sumbedzani mishumo .",
	"game.nightList": "Mutevhe wa vhusiku",
	"game.seat": "Tshidulo {seat}",
	"game.details": "Zwidodombedzwa",
	"game.actionsForSeat": "Nyito dza tshidulo {seat}",
	"game.deleteSelectedSeat": "Phumula tshidulo tsho khethiwaho {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Engedza mutambi nga murahu ha tshidulo tsho khethiwaho {seat}",
	"game.restoreSplitView": "Vhuyedzedza mbonalo yo fhandekanaho",
	"game.showDetailsFullscreen":
		"Sumbedza zwidodombedzwa nga tshikirini tsho fhelelaho",
	"game.manualSeat": "Nomboro ya tshidulo",
	"game.selectSeat": "Khethani tshidulo",
	"game.lifeState": "Tshiimo tsha vhutshilo .",
	"game.life.alive": "U a tshila",
	"game.life.deadVoteAvailable": "O fa – vouthu i hone .",
	"game.life.deadVoteSpent": "O fa – vouthu yo shumiswa .",
	"game.life.doubleDeadVoteAvailable": "Vhafu vhavhili – vouthu i hone .",
	"game.life.doubleDeadVoteSpent": "Vho fa luvhili – vouthu yo shumiswa .",
	"game.life.aliveShort": "U a tshila",
	"game.life.deadVoteAvailableShort": "O fa · vouthu i hone",
	"game.life.deadVoteSpentShort": "O fa · vouthu yo shumiswa",
	"game.life.doubleDeadVoteAvailableShort": "Vhafu vhavhili · vouthu i hone",
	"game.life.doubleDeadVoteSpentShort": "Vho fa luvhili · vouthu yo shumiswa",
	"game.noRole": "A hu na mushumo .",
	"game.team": "Tshigwada",
	"game.rolesWithoutTeam": "Hu si na thimu .",
	"game.role.actual": "Mushumo wa vhukuma .",
	"game.role.shown": "Mushumo wo sumbedzwaho .",
	"game.role.night": "Mushumo wa vhusiku .",
	"game.role.claimed": "Mushumo wo ṱoḓiwaho .",
	"game.statuses": "Zwiimo",
	"game.status": "Tshiimo",
	"game.statusDuration": "Night {from}–{until}",
	"game.openEnded": "vula",
	"game.newStatus": "Tshiimo tshiswa",
	"game.deletePlayer": "Phumula mutambi",
	"game.player": "Mutambi",
	"game.selectPlayer": "Khethani mutambi ...",
	"game.addPlayer": "+ Mutambi",
	"game.deleteEmptySeat": "Phumula tshidulo tshi si na tshithu",
	"game.emptySeat": "Tshidulo hetshi a tshi na muthu.",
	"game.selectSeatPrompt": "Khethani tshidulo.",
	"game.playerWithName": "Player: {name}",
	"game.deleteQuestion": "u phumula?",
	"game.newSeatAfter": "tshidulo tshiswa nga murahu ha .",
	"game.addQuestion": "engedza?",
	"game.seatActionCancel": "Khansela",
	"game.unsavedTitle": "Game a i athu vhulungwa.",
	"game.saveAndExit": "Save and exit game",
	"game.exitWithoutSaving": "Exit game without saving",
	"game.saveFailedTitle": "File could not be saved.",
	"game.targetExists": "A file with this name already exists.",
	"game.saveRecoveryQuestion":
		"Ndi zwifhio zwine na nga takalela u zwi ita nga ha mushumo wa u vhulunga wo kundelwaho?",
	"game.storageCommandInactive": "Ndaela ya u vhulunga a i tsha shuma.",
	"game.decideLater": "U dzhia tsheo nga murahu .",
	"game.setup": "U dzudzanya",
	"game.nightNumber": "Vhusiku {number}",
	"game.dayNumber": "Duvha {number}",
	"game.backToGame": "U vhuyelela kha mutambo .",
	"game.log.title": "Logo",
	"game.log.empty": "A hu athu u ṅwalwa kha ḽogo.",
	"game.log.timeAdvanced":
		"Tshifhinga tsho bvela phanḓa: {oldTime} → {newTime}.",
	"game.log.timeRewound":
		"Tshifhinga tsho vhuyedzedzwaho: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Tshiimo tsha vhutshilo ha {player}: {oldState} → {newState}.",
	"game.log.statusApplied":
		"Tshiimo tsho shumiswaho {status} u ya kha {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} mushumo wo phaḓaladzwaho nga u tou nanga.",
			other: "{count} mishumo yo phaḓaladzwaho nga u tou nanga.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} mushumo wo khethiwaho wo phaḓaladzwaho nga u tou nanga.",
			other: "{count} mishumo yo khethiwaho yo phaḓaladzwaho nga u tou nanga.",
		},
	},
	"game.log.seatMoved":
		"Ho sudzuluswa mutambi {playerName} u bva kha tshidulo tsha {fromSeat} u ya kha tshidulo tsha {toSeat}.",
	"game.log.seatsSwapped":
		"Ho tshintshiwa tshidulo tsha {seatA} na tshidulo tsha {seatB}.",
	"game.log.playerAppended":
		"Mutambi o vhewaho {playerName} kha tshidulo tsha {toSeat}.",
	"game.log.playerInserted":
		"Mutambi o dzheniswaho {playerName} kha tshidulo tsha {toSeat}.",
	"game.log.playerRemoved":
		"Ho bviswa mutambi {playerName} kha tshidulo tsha {fromSeat}.",
	"game.log.seatOrderChanged": "Oda ya u dzula yo shandukiswa.",
	"game.roleReveal.navigation": "Mushumo u dzumbululwa",
	"game.roleReveal.prompt":
		"Sumbedzani {player} (tshidulo {seat}) mushumo wavho. Kha vha dzumbulule.",
	"game.overview.seat": "Tshidulo",
	"game.overview.role": "Mushumo",
	"game.sourceAndTarget": "Tshisima/tshipikwa",
	"game.source": "Tshisima",
	"game.target": "Tshipikwa",
	"game.overview.playerAccessible": "{name}, tshidulo {seat}{marker}",
	"game.overview.shownRole": "Zwo sumbedzwa: {role}",
	"game.overview.nightRole": "Vhusiku: {role}",
	"game.night.noActiveRoles":
		"A hu na mishumo ya vhusiku-i shumaho ya vhusiku uhu.",
	"game.night.actionFor": "Nyito ya {player}",
	"game.night.action": "Nyito",
	"game.night.on": "nga",
	"game.night.targetPlayer": "Mutambi o livhiswaho",
	"game.night.noEffect": "Nyito yo vha i si na mvelelo.",
	"game.night.execute": "U vhulaha",
	"game.night.kill": "U vhulaha",
	"game.night.resurrect": "U vusa .",
	"game.action.kill": "vhulaha",
	"game.action.resurrect": "vuwa .",
	"game.action.applyStatus": "ita khumbelo ya tshiimo",
	"game.action.unknown": "nyito i sa ḓivhei (khoudu ya nga ngomu: {action})",
	"game.life.dead": "O fa",
	"game.warning.playerNotFound": "Mutambi “{playerId}” haho.",
	"game.warning.statusNotFound": "Tshiimo tsha “{statusId}” a tshiho.",
	"game.warning.actorNotFound": "Mutambi “{playerId}” haho.",
	"game.warning.targetNotFound": "Mutambi o livhiswaho “{playerId}” haho.",
	"game.warning.actualRoleNotFound":
		"A hu na mushumo wa vhukuma wo wanalaho wa mutambi “{playerId}”.",
	"game.warning.abilityAmbiguous":
		"Vhukoni ha mushumo “{roleName}” a vhu pfali.",
	"game.warning.statusAmbiguous": "Tshiimo tsha u ita khumbelo a tshi pfali.",
	"game.warning.voteAlreadySpent": "Vouthu ya tshipoko yo no fhela.",
	"game.warning.abilityNotAllowed":
		"Mushumo “{roleName}” a u tendeli nyito ya “{action}”.",
	"game.warning.statusNotAllowed":
		"Mushumo “{roleName}” u nga si shumise tshiimo tsha “{statusId}”.",
	"game.statusEditor.title": "Kha vha dzudzanye tshiimo",
	"game.statusEditor.status": "Tshiimo",
	"game.statusEditor.fromNight": "U bva vhusiku .",
	"game.statusEditor.untilNight": "U swika vhusiku .",
	"game.statusEditor.note": "á¹°hogomelani",
	"game.playerName": "Dzina ḽa mutambi",
	"recovery.kind.game": "mutambo wo vhulungwaho",
	"recovery.kind.template": "thempleithi",
	"recovery.kind.ruleSet": "mulayo wo vhewaho",
	"recovery.backupFile": "faila ya u vhulunga",
	"recovery.temporaryFile": "faila ya u vhuisa lwa tshifhinganyana",
	"recovery.incompleteSave": "Mushumo wa u vhulunga u songo fhelelaho",
	"recovery.openCount": "({count} vula)",
	"recovery.orphanedFile":
		"{recoveryFile} yo wanala, fhedzi faila i tshimbilelanaho na {kind} a iho.",
	"recovery.twoFiles":
		"Ho wanala faela ya kale na ine ya nga vha ntswa ya {kind} “{id}”.",
	"recovery.keepOld": "Vhulungani faila ya kale",
	"recovery.keepNew": "Vhulungani faila ntswa",
	"recovery.keepBothFiles": "Vhulungani faila dzoá¹±he .",
	"recovery.exportBrokenFile": "Rumela nnḓa faila yo tshinyalaho",
	"recovery.decideLater": "U dzhia tsheo nga murahu .",
	"recovery.invalidObjectTitle":
		"Tshithu tsho vhulungwaho tshi sa shumi tsho wanala",
	"recovery.affectedObject": "Tshithu tsho kwameaho ({kind}): “{reference}”",
	"recovery.file": "Faela",
	"recovery.suggestedFileName": "Dzina ḽa faela ḽo dzinginywaho",
	"recovery.repairObject": "Lugisani tshithu",
	"recovery.repairFileName": "Dzina ḽa faela ya u lugisa",
	"recovery.exportObject": "Tshithu tsha u rumela nnḓa",
	"recovery.deleteObject": "Phumula tshithu",
	"recovery.reason.invalidRuleSet":
		"Sethe ya mulayo wo vhulungwaho a i na tshivhumbeo tshi shumaho.",
	"recovery.reason.invalidFileName":
		"Faela ya JSON a i tevheli maitele a u ṋea madzina.",
	"recovery.reason.decodeFailed": "Faela a i nga koni u bviswa.",
	"recovery.reason.invalidJson": "Faela a i na JSON i shumaho.",
	"recovery.reason.invalidTemplate": "JSON a si thempleithi i shumaho.",
	"recovery.reason.invalidGame": "JSON a si mutambo wo vhulungwaho u shumaho.",
	"recovery.rememberDecision":
		"Humbulani tsheo iyi nahone ni i shumise kha vhukhakhi hoá¹±he ha lushaka luthihi .",
	"recovery.library.missing": "Laiburari a yo ngo wanala.",
	"recovery.library.orphanedTemporary":
		"Faela ya u vhuisa ya tshifhinganyana yo wanala, fhedzi ḽaiburari i tshimbilelanaho nayo a iho.",
	"recovery.library.orphanedBackup":
		"Faela ya u vhulunga yo wanala, fhedzi ḽaiburari i tshimbilelanaho nayo a iho.",
	"recovery.library.decodeFailed": "Faela ya ḽaiburari a yo ngo kona u bviswa.",
	"recovery.library.invalidJson": "Faela ya ḽaiburari a i na JSON i shumaho.",
	"recovery.library.invalidRuleSet":
		"Laiburari i na sethe ya mulayo i sa shumi.",
	"recovery.library.invalidDocument": "JSON a si laiburari i shumaho.",
	"recovery.library.title": "Laiburari a i nga vhaliwi .",
	"recovery.library.restoreBackup": "Vhuyedzedza bekhaphu",
	"recovery.library.repair": "Lugisani ḽaiburari .",
	"recovery.library.createEmpty": "Kha vha ite laiburari ntswa i si na tshithu",
	"recovery.library.export": "Laiburari ya u rumela nnḓa",
	"rolesForShowing.title": "Mishumo ine ya tea u sumbedzwa .",
	"rolesForShowing.closePreview": "Vhala mbonalo",
	"rolesForShowing.freeText": "Maá¹…walo a mahala",
	"rolesForShowing.roles": "Mishumo",
	"rolesForShowing.removeRole": "Kha vha bvise {name}",
	"rolesForShowing.empty": "A hu athu vha na mishumo yo khethiwaho.",
	"rolesForShowing.addRole": "+ Mushumo .",
	"rolesForShowing.showSymbol": "Sumbedzani tshiga tsha mushumo",
	"rolesForShowing.preview": "U vhona",
	"rolesForShowing.addRoleTitle": "Engedza mushumo",
	"roleDistribution.title": "U ṋea mishumo nga u tou nanga .",
	"roleDistribution.teamDistribution": "U phaḓaladzwa ha thimu .",
	"roleDistribution.roleSelection": "U nanga mushumo .",
	"roleDistribution.type": "Nḓila ya u phaḓaladza mushumo .",
	"roleDistribution.random.title":
		"U phaḓaladza mishumo yo khetheaho nga nḓila i songo lavhelelwaho .",
	"roleDistribution.random.detail":
		"Vheani vhuhulwane ha thimu na u ola mishumo .",
	"roleDistribution.selected.title":
		"U phaḓaladza mishumo yo khethiwaho nga u tou nanga .",
	"roleDistribution.selected.detail":
		"Khethani mishumo yo khetheaho nahone ni i ṋee nga u tou nanga .",
	"roleDistribution.manual.title": "U ṋea mishumo nga tshanḓa .",
	"roleDistribution.manual.detail":
		"Ṋeani mishumo nga murahu kha tshikirini tsha mutambo .",
	"roleDistribution.overwriteRunning":
		"Mutambo u khou tshimbila kale. Mishumo i re hone ya vhukuma, yo sumbedzwaho na ya vhusiku i ḓo ṅwalwa nga nṱha.",
	"roleDistribution.overwriteAssigned":
		"Mishumo yo no ṋewaho kale i ḓo ṅwalwa nga nnḓa.",
	"roleDistribution.redistribute": "U kovhekanya hafhu mishumo .",
	"roleDistribution.uniqueRoleMultiple":
		"Mushumo wo khetheaho wo khethiwaho lu fhiraho luthihi .",
	"roleDistribution.decrease": "U fhungudzwa {name}",
	"roleDistribution.count": "Vhalani kha {name}",
	"roleDistribution.increase": "U engedza {name}",
	"roleDistribution.freePlayers": "Vhatambi vha songo avhelwaho",
	"roleDistribution.distribute": "U phaḓaladza mishumo .",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: "U phaḓaladzwa ha mishumo zwo kundelwa: {count} mutambi o humbelwa kha thimu “{teamName}”, fhedzi thimu a i na mishumo.",
			other:
				"U phaḓaladzwa ha mishumo zwo kundelwa: {count} vhatambi vho humbelwa kha thimu “{teamName}”, fhedzi thimu a i na mishumo.",
		},
	},
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: "U phaḓaladzwa ha mishumo zwo kundelwa: {requestedCount} vhatambi vho humbelwa kha thimu “{teamName}”, fhedzi hu na mushumo wo fhambanaho wa {count} fhedzi nahone a hu na mushumo une wa nga dovhololwa.",
			other:
				"U phaḓaladzwa ha mishumo zwo kundelwa: {requestedCount} vhatambi vho humbelwa kha thimu “{teamName}”, fhedzi hu na mishumo yo fhambanaho ya {count} fhedzi nahone a hu na mushumo une wa nga dovhololwa.",
		},
	},
	"scenarioEditor.objectType": "Lushaka lwa tshithu",
	"scenarioEditor.teams": "Zwigwada",
	"scenarioEditor.roles": "Mishumo",
	"scenarioEditor.players": "Vhatambi .",
	"scenarioEditor.statuses": "Zwiimo",
	"scenarioEditor.readingDetails": "U vhala zwidodombedzwa ...",
	"scenarioEditor.create": "+ U sika .",
	"scenarioEditor.new.teams": "Thimu ntswa",
	"scenarioEditor.new.roles": "Mushumo muswa .",
	"scenarioEditor.new.players": "Mutambi muswa",
	"scenarioEditor.new.statuses": "Tshiimo tshiswa",
	"scenarioEditor.saveChange": "Vhulunga tshanduko",
	"scenarioEditor.saveAsNewRuleSet":
		"Vhulungani tshanduko sa mulayo muswa wo vhewaho .",
	"scenarioEditor.saveAsNewTemplate":
		"Vhulunga tshanduko sa thempleithi ntswa .",
	"scenarioEditor.newGameWithRuleSet":
		"Mutambo muswa une wa vha na mulayo uyu wo vhewaho .",
	"scenarioEditor.newGameFromTemplate":
		"Mutambo muswa u bva kha thempleithi iyi",
	"scenarioEditor.saveCopy": "Vhulungani sa khophi",
	"scenarioEditor.unsavedChanges": "Tshanduko a dzi athu vhulungwa.",
	"scenarioEditor.unsavedRuleSet": "Sethe ya milayo a i athu vhulungwa.",
	"scenarioEditor.unsavedTemplate": "Thempleithi a i athu vhulungwa.",
	"scenarioEditor.saveAndContinue": "Vhulungani ni bvele phanḓa",
	"scenarioEditor.continueWithoutSaving": "Bvelani phanḓa ni sa vhulungi .", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "Vhulungani ni bve .",
	"scenarioEditor.exitWithoutSaving": "U bva hu si na u vhulunga .",
	"scenarioEditor.editDetails": "Kha vha dzudzanye zwidodombedzwa",
	"scenarioEditor.closeDetails": "U vhona zwidodombedzwa zwa tsini",
	"scenarioEditor.displayName": "Dzina ḽa u sumbedza ({language})",
	"scenarioEditor.order": "oda",
	"scenarioEditor.teamOrder": "Oda ya thimu",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration":
		"Tshifhinga tsho vhewaho nga vhusiku (0 = tshi sa fheli)",
	"scenarioEditor.team": "Tshigwada",
	"scenarioEditor.firstNightOrder": "Oda nga vhusiku ha u thoma .",
	"scenarioEditor.otherNightOrder": "Oda ubva vhusiku ha vhuvhili .",
	"scenarioEditor.unique": "Zwo khetheaho?",
	"scenarioEditor.activeAbilities": "Vhukoni vhu shumaho .",
	"scenarioEditor.canKill": "I nga vhulaha .",
	"scenarioEditor.canResurrect": "U nga vusa .",
	"scenarioEditor.canApplyStatuses": "U nga shumisa zwiimo",
	"scenarioEditor.noStatuses": "A hu athu á¹±alutshedzwa zwiimo.",
	"scenarioEditor.unicodeSymbol": "Tshiga tsha Yunikhoudu",
	"scenarioEditor.unicodePreview": "Ṱhoḓisiso ya Unikhoudu",
	"scenarioEditor.useColor": "Shumisani muvhala .",
	"scenarioEditor.editColor": "Swaya muvhala",
	"scenarioEditor.colorPickerTitle": "Khethani muvhala .",
	"scenarioEditor.colorCode": "Khoudu ya hex ya RGB",
	"scenarioEditor.colorPreview": "U vhona phanḓa ha muvhala",
	"scenarioEditor.apply": "Kha vha ite khumbelo",
	"scenarioEditor.deleteQuestion": "Ngoho u phumula “{name}”?",
	"scenarioEditor.workingCopy": "Khophi i shumaho .",
	"app.closeError": "Mulaedza wa vhukhakhi wa u vala",
	"app.exited": "App yo bva.",
	"app.restart": "Thomani hafhu app",
	"appError.checkFiles": "Faele a dzi koni u sedzwa.",
	"appError.settingsUpdate": "Zwiá¹±irathedzhi a zwo ngo kona u shandukiswa.",
	"appError.settingsOpen": "Zwiá¹±irathedzhi a zwo ngo kona u vulwa.",
	"appError.continueLastGame":
		"Mutambo wa u fhedzisela wo vha u sa koni u bvela phanḓa.",
	"appError.continueGame": "Mutambo wo vha u sa koni u bvela phanḓa.",
	"appError.openPreparedGame":
		"Mutambo wo lugiselelwaho a wo ngo kona u vulwa.",
	"appError.restoreOldFile": "Faela ya kale a i nga koni u vhuyedzedzwa.",
	"appError.retryStorageCommand":
		"Ndaela ya u vhulunga a i nga lingedziwi hafhu.",
	"appError.finishStorageCommand": "Ndaela ya u vhulunga a i nga ḓo fhela.",
	"appError.continueStorageCommand":
		"Ndaela ya u vhulunga a i nga bveli phanḓa.",
	"appError.saveGamesUnavailable": "Mitambo yo vhulungwaho a i nga vhulungwi.",
	"appError.saveTemplatesUnavailable": "Thempleithi a dzi nga vhulungwi.",
	"appError.changeSeatOrder": "Ndaela ya u dzula a yo ngo kona u shandukiswa.",
	"appError.savePlayer": "Mutambi o vha a sa koni u tshidzwa.",
	"appError.deleteEmptySeat":
		"Tshidulo tshi si na tshithu a tsho ngo kona u bviswa.",
	"appError.deletePlayer": "Mutambi a nga si kone u bviswa.",
	"appError.advanceTime":
		"Tshifhinga tsha mutambo tsho vha tshi sa koni u bveledzwa phanḓa.",
	"appError.rewindTime":
		"Tshifhinga tsha mutambo tsho vha tshi sa koni u vhuyelela murahu.",
	"appError.applyGameChanges":
		"Tshanduko dza mutambo a dzo ngo kona u shumiswa.",
	"appError.distributeRoles": "Mishumo yo vha i sa koni u phaḓaladzwa.",
	"startup.initializeFiles": "Faele dza app a dzi koni u thomiwa.",
	"startup.repairFileNames":
		"Madzina a faila dza nga ngomu a nga si kone u lugiswa.",
	"startup.loadSettings":
		"Zwiṱirathedzhi a zwo ngo kona u ḓadzwa. Zwithu zwo ḓitikaho ngazwo zwi ḓo shumiswa.",
	"startup.rootMissing": "Tshipiḓa tsha HTML tshi re na ID “mudzi” a tshiho.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
