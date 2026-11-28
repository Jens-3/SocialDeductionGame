import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const tsongaGuiMessages = {
	"audio.title": "Audio",
	"audio.description":
		"Vuyimbeleri byo olova hi nkarhi wa nhlikanhi na vusiku, na mimpfumawulo yo koma loko swiyenge swi cinca.",
	"audio.music": "Vuyimbeleri bya le ndzhaku",
	"audio.effects": "Swiendliwa swa mpfumawulo",
	"audio.volume": "Vholumo",
	"audio.musicVolume": "Vholumo ya vuyimbeleri",
	"audio.effectsVolume": "Vholumo ya switandzhaku",
	"audio.start": "Ku sungula mpfumawulo",
	"audio.unavailable": "Audio a yi kumeki eka xitirhisiwa lexi.",
	"common.back": "Ku tlhelela endzhaku",
	"common.tutorial": "Tutorial",
	"common.cancel": "Khansela",
	"common.close": "Pfala",
	"common.later": "Endzhaku",
	"common.import": "Ku nghenisa etikweni",
	"common.export": "Ku rhumela ehandle",
	"common.share": "Ku avelana",
	"common.rename": "Hi vuntshwa vito",
	"common.duplicate": "Ku phindha-phindha",
	"common.delete": "Ku susa",
	"common.deletePermanently": "Susa hi laha ku nga heriki",
	"common.name": "Vito",
	"common.unknown": "a swi tiviwi",
	"common.detailsParenthetical": "(Vuxokoxoko) .",
	"common.schemaVersion": "Vuhundzuluxi bya xikimi",
	"common.actionsFor": "Swiendlo swa",
	"common.moreActionsFor": "Swiendlo swin'wana swa {name}",
	"common.cancelImport": "Khansela ku nghenisa",
	"common.tryRepair": "Ringeta ku lunghisa",
	"common.keepBoth": "Hlayisa swimbirhi",
	"common.restored": "Ku vuyisiwile {index}",
	"common.ok": "Swi lulamile",
	"common.next": "Lexi landzelaka",
	"common.save": "Hlayisa",
	"common.saving": "Ku hlayisa ...",
	"common.select": "Hlawula ...",
	"common.overwrite": "Ku tsala ehenhla",
	"common.retry": "Ringeta nakambe",
	"common.yes": "Ina",
	"common.no": "E-e",

	"emoji.search": "Lava ti-emoji",
	"emoji.search_label": "Ku lavisisa emoji",
	"emoji.pick": "Hlawula emoji",
	"emoji.no_results": "Ku hava ti-emojis leti fambelanaka leti kumiweke.",
	"emoji.clear_search": "Sula ndhawu yo lavisisa",
	"emoji.results": {
		plural: {
			one: "Mbuyelo wa vulavisisi byi ri {count}",
			other: "Mbuyelo wa vulavisisi byi ri {count}",
		},
	},
	"emoji.category_navigation": "Swiyenge swa emoji",
	"emoji.reactions": "Ku angula ka emoji",
	"emoji.expand_reactions": "Kombisa ti emojis hinkwato",
	"emoji.loading": "Ku layicha xihlawuri xa emoji ...",
	"emoji.loading_error": "Xihlawuri xa emoji a xi kotanga ku layicheriwa.",
	"emoji.retry_loading": "Ringeta nakambe ku layicha",
	"emoji.skinTone.neutral": "Muhlovo wa nhlonge: lowu nga riki na xihlawuhlawu",
	"emoji.skinTone.light": "Muhlovo wa nhlonge: wo olova",
	"emoji.skinTone.mediumLight": "Muhlovo wa nhlonge: ku vonakala ka le xikarhi",
	"emoji.skinTone.medium": "Muhlovo wa nhlonge: wa le xikarhi",
	"emoji.skinTone.mediumDark": "Muhlovo wa nhlonge: wa ntima wa le xikarhi",
	"emoji.skinTone.dark": "Muhlovo wa nhlonge: wa ntima",

	"emoji.category.smileys_people": "vanhu & miri",
	"emoji.category.animals_nature": "swiharhi & ntumbuluko",
	"emoji.category.food_drink": "swakudya & swakunwa",
	"emoji.category.travel_places": "maendzo & tindhawu",
	"emoji.category.activities": "migingiriko",
	"emoji.category.objects": "swilo",
	"emoji.category.symbols": "symbols", // Not translated yet
	"emoji.category.flags": "flags", // Not translated yet
	"emoji.category.suggested": "Swi Tirhisiwa Nkarhi Na Nkarhi",
	"emoji.category.custom": "Ti-Emoji ta ntolovelo",
	"emoji.category.suggested_recent": "Ku Tirhisiwa Sweswinyana",
	"emoji.category.preview_mood": "Xana mood ya wena yi njhani?",

	"home.eyebrow": "Mufambisi wa ntlangu",
	"home.mainMenu": "Menyu leyikulu",
	"home.continueGame": "Yana emahlweni na ntlangu",
	"home.latestSave": "Ntlangu wa sweswinyana lowu hlayisiweke",
	"home.noCurrentGame": "Ku hava ntlangu wa sweswi lowu kumekaka",
	"home.newGame": "Ntlangu lowuntshwa",
	"home.loadGame": "Ntlangu wa ku layicha",
	"home.manageScenarios": "Lawula swiyimo",
	"home.settings": "Switirhisiwa",
	"home.exitApp": "Ku huma eka app",
	"home.exitQuestion": "Ku huma eka app?",
	"home.exitConfirm": "Ku huma",
	"home.exitAnyway": "Huma hambi swi ri tano",
	"home.activeWrites": {
		plural: {
			one: "{count} ntirho wo hlayisa wa ha tirha.",
			other: "{count} matirhelo yo hlayisa ya ha tirha.",
		},
	},

	"newGame.title": "Ntlangu lowuntshwa",
	"newGame.startingPoint": "Ndhawu yo sungula",
	"newGame.useRuleSet": "Tirhisa sete ya milawu ({count}) .",
	"newGame.ruleSetDetail": "Hlawula nhlayo ya vatlangi leyintshwa na vito",
	"newGame.useTemplate": "Tirhisa xifaniso ({count}) .",
	"newGame.templateDetail": "Tirhisa xiyimiso xa ntlangu lexi lunghiseleriweke",
	"newGame.ruleSet": "Ku vekiwa ka milawu",
	"newGame.template": "Xifaniso xa xifaniso",
	"newGame.noEntries": "Ku hava swingheniso leswi kumekaka",
	"newGame.noRuleSets": "Ku hava tisethi ta milawu leti kumekaka.",
	"newGame.noTemplates": "Ku hava tithempleyiti leti kumekaka.",
	"newGame.playerCount": "Nhlayo ya vatlangi",
	"newGame.gameName": "Vito ra ntlangu",
	"newGame.generatedName": "Yi endliwe hi ku tisungulela",
	"newGame.prepare": "Lunghiselela ntlangu",
	"newGame.noRuleSetSelected": "Ku hava sete ya milawu leyi hlawuriweke.",
	"newGame.noTemplateSelected": "Ku hava xifaniso lexi hlawuriweke.",

	"loadGame.title": "Ntlangu wa ku layicha",
	"loadGame.search": "Ku lavisisa mintlangu leyi hlayisiweke",
	"loadGame.reading": "Ku hlaya mintlangu leyi hlayisiweke ...",
	"loadGame.repairImportQuestion": "Ku lunghisa fayili yo nghenisa?",
	"loadGame.alreadyExists": "Ntlangu lowu hlayisiweke se wu kona",
	"loadGame.existingFile": "Fayili leyi nga kona",
	"loadGame.importedFile": "Fayili leyi nghenisiweke",
	"loadGame.overwriteExisting": "Tsala ehenhla ka fayili leyi nga kona",
	"loadGame.renameToAvailableName": "Tlhelela vito ri va vito leri kumekaka",
	"loadGame.duplicateToAvailableName":
		"Endla khopi leyi nga na vito leri nga tirhisiwangiki",
	"loadGame.players": {
		plural: {
			one: "{count} mutlangi",
			other: "{count} wa vatlangi",
		},
	},
	"loadGame.loading": "Ku layicha ...",
	"loadGame.noMatches":
		"Ku hava mintlangu leyi hlayisiweke leyi fambelanaka leyi kumiweke.",
	"loadGame.deleteQuestion": "Hakunene u susa “{name}”?",
	"loadGame.setup": "Ku vekiwa ka swilo",
	"loadGame.night": "Vusiku bya {number}",
	"loadGame.day": "Siku ra {number}",
	"loadGame.readError": "Ntlangu lowu hlayisiweke a wu nga hlayiwi.",

	"scenarios.title": "Lawula swiyimo",
	"scenarios.filter": "Swiendlakalo swa ku sefa",
	"scenarios.filter.all": "Hinkwaswo",
	"scenarios.filter.ruleSets": "Switirhisiwa swa milawu",
	"scenarios.filter.templates": "Swifaniso swa swifaniso",
	"scenarios.ruleSet": "Ku vekiwa ka milawu",
	"scenarios.template": "Xifaniso xa xifaniso",
	"scenarios.reading": "Swiendlakalo swo hlaya ...",
	"scenarios.empty": "Ku hava swiendlakalo leswi kumekaka.",
	"scenarios.create": "Ku tumbuluxa",
	"scenarios.newRuleSet": "Seti ya milawu leyintshwa",
	"scenarios.invalidRuleSet": "Seti ya milawu leyi nga tirhiki",
	"scenarios.ruleSetVersion": "Vuhundzuluxeri bya {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} xipano",
			other: "swipano swa {count}",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} xiave",
			other: "swiave swa {count}",
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} xitulu · {ruleSet}",
			other: "{count} switulu · {ruleSet}",
		},
	},
	"scenarios.savedAt": "Ku hlayisiwile: {date}",
	"scenarios.newWorkingCopy": "Khopi leyintshwa yo tirha",
	"scenarios.duplicated": "Ku phindha-phindhiwa",
	"scenarios.detailsReading": "Vuxokoxoko byo hlaya ...",
	"scenarios.loadError": "Xiendlakalo a xi nga swi koti ku layicha.",
	"scenarios.exportUnsupported":
		"Vuhlayiselo bya sweswi a byi seketeli ku rhumela ematikweni mambe.",
	"scenarios.exported": "“{name}” yi rhumeriwile ehandle.",
	"scenarios.shared": "“{name}” yi avelanile.",
	"scenarios.copySaved": "Khopi leyintshwa yi hlayisiwile.",
	"scenarios.changesSaved": "Ku cinca ku hlayisiwile.",
	"scenarios.justSaved": "Ntsena ku hlayisiwile",
	"scenarios.detailExported": "Xiendlakalo lexi rhumeriweke ehandle.",
	"scenarios.detailShared": "Xiendlakalo lexi avelaniwa.",
	"scenarios.deleted": "“{name}” yi susiwile.",
	"scenarios.renamed": "Yi thyiwile vito lerintshwa ri va “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” yi phindhiwile.",
	"scenarios.restoredRestriction":
		"Xifaniso lexi vuyeleriweke xi nga phindha-phindhiwa ntsena kumbe ku rhumeriwa ematikweni mambe.",
	"scenarios.repairImportQuestion": "Ku lunghisa fayili yo nghenisa?",
	"scenarios.ruleSetExists": "Seti ya milawu se yi kona",
	"scenarios.templateExists": "Xifaniso se xi kona",
	"scenarios.existingObject": "Nchumu lowu nga kona",
	"scenarios.importedObject": "Nchumu lowu nghenisiweke",
	"scenarios.overwriteExisting": "Tsala ehenhla ka nchumu lowu nga kona",
	"scenarios.deleteQuestion": "Hakunene u susa “{name}”?",

	"settings.title": "Switirhisiwa",
	"settings.general": "Hi ku angarhela",
	"settings.language": "Ririmi",
	"settings.language.system": "Ririmi ra sisiteme",
	"settings.appearance": "Ku languteka",
	"settings.theme.system": "Endlelo",
	"settings.theme.light": "Ku vonakala",
	"settings.theme.dark": "Munyama",
	"settings.duringGame": "Hi nkarhi wa ntlangu",
	"settings.hideExpiredStatuses": "Fihla swiyimo leswi hundzeriweke hi nkarhi",
	"settings.seatCircleNorthFirst":
		"Veka xitulu xo sungula eka xiyimo xa awara ya 12 xa xirhendzevutana xa xitulu.",
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise":
		"Hlela switulu hi ndlela ya wachi ku rhendzela xirhendzevutana.",
	"settings.seatCircleCounterClockwise": "Hi ndlela leyi lwisanaka ni wachi",
	"settings.keepScreenAwake": "Hlayisa xikirini xi xalamukile",
	"settings.hapticFeedback": "Vuyelo bya haptic",
	"settings.autoRotate": "Ku rhendzeleka hi ku tisungulela",
	"settings.accessibility": "Ku fikelela",
	"settings.textSize": "Vukulu bya tsalwa",
	"settings.textSize.small": "Switsongo",
	"settings.textSize.standard": "Xiyimo xa le henhla",
	"settings.textSize.large": "Lexikulu",
	"settings.reduceMotion": "Ku hunguta ku famba-famba",
	"settings.data": "Datara",
	"settings.createBackup": "Endla vuhlayiselo",
	"settings.exportLibrary": "Layiburari yo rhumela ehandle",
	"settings.shareBackup": "Ku avelana vuhlayiselo",
	"settings.shareLibrary": "Rhumela layiburari hi ku tirhisa app yin’wana",
	"settings.backupShared": "Backup yi avelaniwa.",
	"settings.restoreLibrary": "Vuyisela layiburari",
	"settings.replaceLibrary": "Ku cinca layiburari",
	"settings.deleteAllData": "Susa datha hinkwayo",
	"settings.about": "Malunghana na",
	"settings.version": "Vuhundzuluxeri bya",
	"settings.licenseSummaryDisclaimer":
		"Xitiviso lexi i nkatsakanyo ntsena naswona a xi sivi tsalwa ra layisense leri heleleke. I tsalwa ra layisense leri heleleke ntsena leri nga ni vulawuri.",
	"settings.viewLicense": "Languta layisense",
	"settings.copyrightHolder": "Mukhomi wa mfanelo ya vutshila",
	"settings.feedback": "Mbuyelo",
	"settings.softwareLicense": "Layisense ya software",
	"settings.openSourceLicenses": "Tilayisense ta xihlovo lexi pfulekeke",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"Ku hava waranti leyi nyikiwaka. U nga tirhisa, u cinca, na ku hangalasa nakambe software leyi ehansi ka swipimelo swa AGPL-3.0-only.",
	"settings.backupCreated": "Vuhlayiselo bya layiburari byi endliwile.",
	"settings.restoreComplete": "Layiburari yi vuyeleriwile hi ku helela.",
	"settings.restoreDiscarded": {
		plural: {
			one: "Layiburari yi vuyeleriwile. {count} sete ya milawu leyi nga tirhiki yi lahliwile.",
			other:
				"Layiburari yi vuyeleriwile. {count} tisethi ta milawu leti nga tirhiki ti lahliwile.",
		},
	},
	"settings.replaceQuestion": "Ku cinca layiburari hinkwayo?",
	"settings.replaceDescription":
		"Layiburari ya sweswi yi ta siviwa hi “{fileName}”.",
	"settings.currentStorageVersion": "Vuhlayiselo bya sweswiVersion",
	"settings.importedStorageVersion": "Vuhlayiselo lebyi nghenisiwekeVersion",
	"settings.unknown": "a swi tiviwi",
	"settings.validRuleSets": "Tisethi ta milawu leti tirhaka",
	"settings.discardedRuleSets": "Nawu wu veka ku lahla",
	"settings.invalidRuleSetsDiscarded":
		"Tisethi ta milawu leti nga tirhiki ti ta lahliwa: {ids}",
	"settings.importValidOnly": "Ku nghenisa swi tirha ntsena",
	"settings.tryRepair": "Ringeta ku lunghisa",
	"settings.saveFailedTitle": "Switirhisiwa a swi nga hlayisiwi.",
	"settings.saveFailedQuestion": "Xana u nga tsakela ku ringeta nakambe?",

	"error.unknown": "Xihoxo lexi nga tiviwiki.",
	"error.technicalDetails": "Vuxokoxoko bya xithekiniki",
	"error.technicalInline": "Vuxokoxoko bya xithekiniki: {details}",
	"error.details.copy": "Vuxokoxoko bya kopa",
	"error.details.copied": "Ku kopiwile",
	"error.details.source": "Xihlovo",
	"error.details.operation": "Ku tirha",
	"error.details.subject": "Nhlokomhaka",
	"error.details.reason": "Xivangelo",
	"error.details.diagnostic": "Ku kamberiwa ka vuvabyi",
	"error.details.type": "Muxaka wa xihoxo",
	"error.details.message": "Rungula ra xihoxo",
	"error.details.cause": "Xivangelo",
	"error.details.stack": "Ku landzelerisa ka xithaki",
	"error.unexpected":
		"Xihoxo xa xitirhisiwa lexi nga languteriwangiki. Hi kombela u vika xihoxo lexi.",
	"error.dataNotFound": "Data leyi hlayisiweke a yi kumekanga.",
	"error.dataUnreadable": "Data leyi hlayisiweke a yi nge hlayiwi.",
	"error.storageUnavailable": "Vuhlayiselo a byi kumeki sweswi.",
	"error.diskFull":
		"Vuhlayiselo byi tele. Ntshunxa ndhawu yo karhi ivi u ringeta nakambe.",
	"error.writeFailed":
		"Data a yi swi kotanga ku hlayisiwa hi ndlela leyi hlayisekeke.",
	"error.targetExists": "Data se yi kona eka xikongomelo xa vuhlayiselo.",
	"error.invalidFileReference": "Xikombo xa fayili a xi tirhi.",
	"error.incompleteRecovery": "Data ya ku vuyisa a yi helelanga.",
	"error.invalidJson": "Fayili a yi na JSON leyi tirhaka.",
	"error.invalidDocument": "Fayili a yi na xivumbeko lexi tirhaka.",
	"error.unsupportedVersion": "Vuhundzuluxi bya fayili a byi seketeriwi.",
	"error.encodingFailed": "Ku khoda ka fayili a ku nga hlayiwi.",
	"error.invalidObject": "Nchumu lowu hlayisiweke a wu tirhi.",
	"error.repairFailed":
		"Nchumu lowu hlayisiweke a wu swi kotanga ku lunghisiwa.",
	"error.decisionExpired": "Xiboho lexi komberiweke a xa ha tirhi.",
	"error.decisionRequired":
		"Xiboho xa laveka ntirho lowu wu nga si ya emahlweni.",
	"error.invalidDecision": "Xiboho lexi a xi kumeki eka ntirho wa sweswi.",
	"error.wrongObjectKind":
		"Fayili leyi hlawuriweke a yi na muxaka wa nchumu lowu languteriweke.",
	"error.invalidValue": "Nhlayo ya ku nghenisa a yi tirhi.",
	"error.preconditionNotMet":
		"Vuhandzuri a byi nge endliwi eka xiyimo xa sweswi.",
	"error.protectedObject":
		"Nchumu lowu tirhisiwaka sweswi a wu nge cinciwi kumbe ku susiwa.",
	"error.entityNotFound": "Nchumu lowu komberiweke a wu kumeki.",
	"error.unsupportedMediaType":
		"Muxaka wa fayili lowu hlawuriweke a wu seketeriwi.",
	"error.invalidResourceSource": "Xihlovo xa xifaniso a xi tirhi.",
	"error.unsafeResourceSource":
		"Xihlovo xa xifaniso xi ariwile hikwalaho ka swivangelo swa vuhlayiseki.",
	"error.ruleSetInvalid":
		"Seti ya milawu leyi hlayisiweke a yi na xivumbeko lexi tirhaka.",
	"error.fileNameInvalid": "Vito ra fayili a ri tirhi.",
	"error.savedDataUnreadable": "Data leyi hlayisiweke a yi nga hlayiwi.",
	"error.savedDataInvalidJson":
		"Data leyi hlayisiweke a yi na JSON leyi tirhaka.",
	"error.savedObjectInvalid":
		"Nchumu lowu hlayisiweke a wu na xivumbeko lexi tirhaka.",
	"error.savedObjectUnsupportedVersion":
		"Vuhundzuluxi bya nchumu lowu hlayisiweke a byi seketeriwi.",
	"error.savedObjectEncodingFailed":
		"Ku khoda ka nchumu lowu hlayisiweke a ku nga hlayiwi.",
	"error.savedObjectProcessingFailed":
		"Nchumu lowu hlayisiweke a wu swi kotanga ku tirhisiwa.",
	"error.objectStoreMissing": "Xitolo xa swilo a xi kumekanga.",
	"error.objectStoreUnreadable": "Xitolo xa swilo a xi nga hlayiwi.",
	"error.objectStoreInvalidJson":
		"Vuhlayiselo bya swilo a byi na JSON leyi tirhaka.",
	"error.objectStoreInvalid": "Xitolo xa swilo a xi na xivumbeko lexi tirhaka.",
	"error.objectStoreUnsupportedVersion":
		"Vuhundzuluxi bya vuhlayiselo bya swilo a byi seketeriwi.",
	"error.objectStoreEncodingFailed":
		"Ku khoda ka xitolo xa swilo a ku nga hlayiwi.",
	"error.objectStoreProcessingFailed":
		"Vuhlayiselo bya swilo a byi nga ta endliwa.",
	"error.newFileMissing": "Fayili leyintshwa yi kayivela.",
	"error.incompleteWrite": "Ntirho wo hlayisa lowu nga helelangiki.",
	"error.ruleSetStoreInvalidJson":
		"Vhengele ra sete ya milawu a ri na JSON leyi tirhaka.",
	"error.ruleSetsUnreadable":
		"Tisethi ta milawu leti hlayisiweke a ti nga hlayiwi.",
	"error.ruleSetStoreInvalid":
		"Vhengele ra sete ya milawu a ri na xivumbeko lexi tirhaka.",
	"errorBoundary.eyebrow": "Xihoxo xa xikombelo",
	"errorBoundary.title": "Xihlanganisi a xi swi kotanga ku kombisiwa.",
	"errorBoundary.retry": "Ringeta nakambe",

	"success.imported.game": "Ntlangu lowu hlayisiweke “{name}” wu nghenisiwile.",
	"success.imported.template": "Xifaniso xa “{name}” xi nghenisiwile.",
	"success.imported.ruleSet": "Seti ya milawu “{name}” yi nghenisiwile.",
	"success.imported.library": "Layiburari yi nghenisiwile.",
	"success.recovered.game": "Ntlangu lowu hlayisiweke “{name}” wu vuyisiwile.",
	"success.recovered.template": "Xifaniso xa “{name}” xi vuyisiwile.",
	"success.recovered.ruleSet": "Nawu lowu vekiweke “{name}” wu vuyisiwile.",
	"success.recovered.library": "Layiburari yi vuyisiwile.",
	"success.restored.library":
		"Layiburari yi vuyisiwile ku suka eka vuhlayiselo.",
	"success.repaired.game": "Ntlangu lowu hlayisiweke “{name}” wu lunghisiwile.",
	"success.repaired.template": "Xifaniso xa “{name}” xi lunghisiwile.",
	"success.repaired.ruleSet": "Seti ya milawu “{name}” yi lunghisiwile.",
	"success.repaired.library": "Layiburari yi lunghisiwile.",

	"repairReport.title": "Layiburari yi lunghisiwile",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} sete ya milawu yi amukeriwile.",
			other: "{count} wa tisethi ta milawu ti amukeriwile.",
		},
	},
	"repairReport.removedRuleSets": "Tisethi ta milawu leti susiweke",
	"repairReport.removed.notAnObject":
		"Ku nghena ka sete ya milawu leyi hlayisiweke a hi nchumu.",
	"repairReport.removed.repairFailed":
		"Seti ya milawu a yi swi kotanga ku lunghisiwa.",
	"repairReport.change.missingStatusDefinitionAdded":
		"Seti ya milawu {ruleSetLabel}: ku engeteriwile nhlamuselo ya xiyimo lexi kayivelaka “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"Seti ya milawu {ruleSetLabel}: ku susiwile tinsimu leti nga tiviwiki ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"Xipano xa {index} eka {ruleSetLabel}: ku susiwile tinsimu leti nga tiviwiki ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"Ntirho {index} eka {ruleSetLabel}: ku susiwile tinsimu leti nga tiviwiki ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"Xiyimo xa {index} eka {ruleSetLabel}: ku susiwile tinsimu leti nga tiviwiki ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"Seti ya milawu {storedId}: yi cinciwile ID yo tlumbana ku va “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"Ku cinciwile ruleSetsById leyi kayivelaka kumbe leyi nga tirhiki hi xigwitsirisi lexi nga riki na nchumu.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"Layiburari: ku susiwile tinsimu leti nga tiviwiki ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"Ku nghenisiwile mfungho wa xikombo lowu kayivelaka eka xiyimo xa {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "Ku engeteriwe xisirhelelo xin’we xo pfala lexi kayivelaka.",
			other:
				"Ku engeteriwile {count} wa swisirhelelo swo pfala leswi kayivelaka.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "Ku engeteriwe xisirhelelo xin’we xo pfula lexi kayivelaka.",
			other:
				"Ku engeteriwile {count} wa swisirhelelo swo pfula leswi kayivelaka.",
		},
	},

	"game.menu.open": "Pfula menyu ya ntlangu",
	"game.menu.title": "Menyu ya ntlangu",
	"game.menu.actions": "Swiendlo swa ntlangu",
	"game.menu.save": "Hlayisa ntlangu",
	"game.menu.saveAs": "Hlayisa ntlangu tanihi",
	"game.menu.saveAsTemplate": "Hlayisa ntlangu tanihi xifaniso",
	"game.menu.exit": "Ku huma eka ntlangu",
	"game.menu.manageEntities": "Lawula swipano, mintirho na swiyimo",
	"game.menu.randomizeRoles": "Avela swiphemu hi ku landzelelana",
	"game.menu.shufflePlayers":
		"Hi ku landzelelana hlela vatlangi hi vuntshwa exikarhi ka switulu leswi tshamaka", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "Mintirho leyi nga ta kombisiwa",
	"game.menu.showLog": "Kombisa log",
	"game.menu.settings": "Switirhisiwa",
	"game.currentGame": "Ntlangu wa sweswi",
	"game.unlockSeatOrder": "Pfula oda ya switulu",
	"game.lockSeatOrder": "Ku khiya oda ya switulu",
	"game.playerOverview": "Nkatsakanyo wa mutlangi",
	"game.seatOrder": "Ku landzelelana ka switulu",
	"game.zoomControls": "Ku kurisa ka xirhendzevutana xa ku tshama",
	"game.zoomOut": "Zoom out ya xirhendzevutani xa switulu",
	"game.zoomIn": "Zoom eka xirhendzevutana xo tshama",
	"game.zoomLevel": "Xiyimo xa ku kurisa: {percent} wa tiphesente",
	"game.showSeatCircle": "Kombisa xirhendzevutana xo tshama",
	"game.showPlayerOverview": "Kombisa nkatsakanyo wa mutlangi",
	"game.seatAccessible": "Xitulu xa {seat}{marker}",
	"game.sourceAndTargetSuffix": ", xihlovo na xikongomelo",
	"game.sourceSuffix": ", xihlovo",
	"game.targetSuffix": ", xikongomelo",
	"game.deleteSeat": "Susa xitulu xa {seat}",
	"game.addPlayerAfterSeat": "Engetela mutlangi endzhaku ka xitulu {seat}",
	"game.flow": "Ku khuluka ka ntlangu",
	"game.showRoles": "Kombisa swiphemu",
	"game.nightList": "Nxaxamelo wa vusiku",
	"game.seat": "Xitulu xa {seat}",
	"game.details": "Vuxokoxoko",
	"game.actionsForSeat": "Swiendlo swa xitulu xa {seat}",
	"game.deleteSelectedSeat": "Susa xitulu lexi hlawuriweke {seat}",
	"game.addPlayerAfterSelectedSeat":
		"Engetela mutlangi endzhaku ka xitulu lexi hlawuriweke {seat}",
	"game.restoreSplitView": "Vuyisela xivono lexi avaneke",
	"game.showDetailsFullscreen": "Kombisa vuxokoxoko eka xikirini lexi heleleke",
	"game.manualSeat": "Nomboro ya xitulu",
	"game.selectSeat": "Hlawula xitulu",
	"game.lifeState": "Xiyimo xa vutomi",
	"game.life.alive": "Ku hanya",
	"game.life.deadVoteAvailable": "Va file – vhoti yi kumeka",
	"game.life.deadVoteSpent": "Va file – vhoti yi tirhisiwile",
	"game.life.doubleDeadVoteAvailable": "Double dead – vhoti ya kumeka",
	"game.life.doubleDeadVoteSpent": "Double dead – vhoti yi tirhisiwile",
	"game.life.aliveShort": "Ku hanya",
	"game.life.deadVoteAvailableShort": "Va file · vhoti yi kumeka",
	"game.life.deadVoteSpentShort": "Va file · vhoti leyi tirhisiweke",
	"game.life.doubleDeadVoteAvailableShort": "Double dead · vhoti yi kumeka",
	"game.life.doubleDeadVoteSpentShort":
		"Ku file kambirhi · vhoti leyi tirhisiweke",
	"game.noRole": "Ku hava xiave",
	"game.team": "Xipano",
	"game.rolesWithoutTeam": "Handle ka xipano",
	"game.role.actual": "Ntirho wa xiviri",
	"game.role.shown": "Xiave lexi kombisiweke",
	"game.role.night": "Xiphemu xa vusiku",
	"game.role.claimed": "Xiphemu lexi vuriwaka",
	"game.statuses": "Swiyimo",
	"game.status": "Xiyimo",
	"game.statusDuration": "Vusiku bya {from}–{until}",
	"game.openEnded": "yi pfulekile",
	"game.newStatus": "Xiyimo lexintshwa",
	"game.deletePlayer": "Ku susa mutlangi",
	"game.player": "Mutlangi",
	"game.selectPlayer": "Hlawula mutlangi ...",
	"game.addPlayer": "+ Mutlangi",
	"game.deleteEmptySeat": "Susa xitulu lexi nga riki na nchumu",
	"game.emptySeat": "Xitulu lexi a xi nga ri na nchumu.",
	"game.selectSeatPrompt": "Hlawula xitulu.",
	"game.playerWithName": "Mutlangi: {name}",
	"game.deleteQuestion": "ku susa?",
	"game.newSeatAfter": "xitulu lexintshwa endzhaku",
	"game.addQuestion": "engetela?",
	"game.seatActionCancel": "Khansela",
	"game.unsavedTitle": "Ntlangu a wu hlayisiwanga ku fikela sweswi.",
	"game.saveAndExit": "Hlayisa na ku huma eka ntlangu",
	"game.exitWithoutSaving": "Huma eka ntlangu handle ko hlayisa",
	"game.saveFailedTitle": "Fayili a yi swi kotanga ku hlayisiwa.",
	"game.targetExists": "Fayili leyi nga na vito leri se yi kona.",
	"game.saveRecoveryQuestion":
		"Xana u nga tsakela ku endla yini hi ntirho wo hlayisa lowu tsandzekeke?",
	"game.storageCommandInactive": "Xileriso xa vuhlayiselo a xa ha tirhi.",
	"game.decideLater": "Endla xiboho endzhaku",
	"game.setup": "Ku vekiwa ka swilo",
	"game.nightNumber": "Vusiku bya {number}",
	"game.dayNumber": "Siku ra {number}",
	"game.backToGame": "Ku tlhelela eka ntlangu",
	"game.log.title": "Ntsandze",
	"game.log.empty": "Ku hava ku nghenisiwa ka log ku fikela sweswi.",
	"game.log.timeAdvanced": "Nkarhi lowu yaka emahlweni: {oldTime} → {newTime}.",
	"game.log.timeRewound":
		"Nkarhi wo tlhela wu rhendzeleka: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"Xiyimo xa vutomi bya {player}: {oldState} → {newState}.",
	"game.log.statusApplied":
		"Xiyimo lexi tirhisiweke {status} ku ya eka {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} xiave lexi hangalasiweke hi ku landzelelana.",
			other: "{count} wa swiphemu leswi hangalasiweke hi ku landzelelana.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} xiave lexi hlawuriweke lexi hangalasiweke hi ku landzelelana.",
			other:
				"{count} swiphemu leswi hlawuriweke leswi hangalasiweke hi ku landzelelana.",
		},
	},
	"game.log.seatMoved":
		"U rhurhisile mutlangi {playerName} ku suka eka xitulu xa {fromSeat} ku ya eka xitulu xa {toSeat}.",
	"game.log.seatsSwapped":
		"Xitulu lexi cinciweke {seatA} na xitulu xa {seatB}.",
	"game.log.playerAppended":
		"Ku vekiwa mutlangi {playerName} eka xitulu xa {toSeat}.",
	"game.log.playerInserted":
		"Mutlangi loyi a nghenisiweke {playerName} eka xitulu xa {toSeat}.",
	"game.log.playerRemoved":
		"Ku susiwile mutlangi {playerName} eka xitulu xa {fromSeat}.",
	"game.log.seatOrderChanged": "Ku landzelelana ka switulu swi cinciwile.",
	"game.roleReveal.navigation": "Ntirho wo paluxa",
	"game.roleReveal.prompt":
		"Kombisa {player} (xitulu xa {seat}) xiave xa vona. Thepha ku paluxa.",
	"game.overview.seat": "Xitulu xa le henhla",
	"game.overview.role": "Ntirho",
	"game.sourceAndTarget": "Xihlovo/xikongomelo",
	"game.source": "Xihlovo",
	"game.target": "Xikongomiso",
	"game.overview.playerAccessible": "{name}, xitulu xa {seat}{marker}",
	"game.overview.shownRole": "Ku kombisiwile: {role}",
	"game.overview.nightRole": "Vusiku: {role}",
	"game.night.noActiveRoles":
		"Ku hava swiphemu leswi tirhaka vusiku bya vusiku lebyi.",
	"game.night.actionFor": "Goza ra {player}",
	"game.night.action": "Xiendlo",
	"game.night.on": "eka",
	"game.night.targetPlayer": "Mutlangi loyi a kongomisiweke",
	"game.night.noEffect": "Xiendlo lexi a xi nga ri na vuyelo.",
	"game.night.execute": "Ku hetisisa",
	"game.night.kill": "Ku dlaya",
	"game.night.resurrect": "Ku pfuxa eku feni",
	"game.action.kill": "ku dlaya",
	"game.action.resurrect": "ku pfuxa eku feni",
	"game.action.applyStatus": "ku tirhisa xiyimo",
	"game.action.unknown":
		"xiendlo lexi nga tiviwiki (khodi ya le ndzeni: {action}) .",
	"game.life.dead": "Va file",
	"game.warning.playerNotFound": "Mutlangi “{playerId}” a nga kona.",
	"game.warning.statusNotFound": "Xiyimo xa “{statusId}” a xi kona.",
	"game.warning.actorNotFound": "Mutlangi “{playerId}” a nga kona.",
	"game.warning.targetNotFound":
		"Mutlangi loyi a kongomisiweke “{playerId}” a nga kona.",
	"game.warning.actualRoleNotFound":
		"Ku hava xiave xa xiviri lexi kumiweke eka mutlangi “{playerId}”.",
	"game.warning.abilityAmbiguous":
		"Vuswikoti bya xiave xa “{roleName}” a byi twisiseki.",
	"game.warning.statusAmbiguous": "Xiyimo xo endla xikombelo a xi twisiseki.",
	"game.warning.voteAlreadySpent": "Vhoti ya xipoko se yi tirhisiwile.",
	"game.warning.abilityNotAllowed":
		"Ntirho wa “{roleName}” a wu pfumeleli xiendlo xa “{action}”.",
	"game.warning.statusNotAllowed":
		"Ntirho wa “{roleName}” wu nga ha tirha xiyimo xa “{statusId}”.",
	"game.statusEditor.title": "Xiyimo xa ku hlela",
	"game.statusEditor.status": "Xiyimo",
	"game.statusEditor.fromNight": "Ku sukela nivusiku",
	"game.statusEditor.untilNight": "Ku fikela nivusiku",
	"game.statusEditor.note": "Xiya",
	"game.playerName": "Vito ra mutlangi",
	"recovery.kind.game": "ntlangu lowu hlayisiweke",
	"recovery.kind.template": "xifaniso xa xifaniso",
	"recovery.kind.ruleSet": "ku vekiwa ka milawu",
	"recovery.backupFile": "fayili ya vuhlayiselo",
	"recovery.temporaryFile": "fayili ya ku vuyisa ya nkarhinyana",
	"recovery.incompleteSave": "Ntirho wo hlayisa lowu nga helelangiki",
	"recovery.openCount": "({count} yi pfulekile)",
	"recovery.orphanedFile":
		"Ku kumiwile {recoveryFile}, kambe fayili leyi fambelanaka ya {kind} a yi kona.",
	"recovery.twoFiles":
		"Fayili ya khale na leyi nga ha vaka leyintshwa yi kumiwile ya {kind} “{id}”.",
	"recovery.keepOld": "Hlayisa fayili ya khale",
	"recovery.keepNew": "Hlayisa fayili leyintshwa",
	"recovery.keepBothFiles": "Hlayisa tifayela leti hatimbirhi",
	"recovery.exportBrokenFile": "Rhumela ehandle fayili leyi onhakeke",
	"recovery.decideLater": "Endla xiboho endzhaku",
	"recovery.invalidObjectTitle":
		"Nchumu lowu hlayisiweke lowu nga tirhiki wu kumiwile",
	"recovery.affectedObject": "Nchumu lowu khumbekaka ({kind}): “{reference}” .",
	"recovery.file": "Fayili",
	"recovery.suggestedFileName": "Vito ra fayili leri ringanyetiweke",
	"recovery.repairObject": "Nchumu wo lunghisa",
	"recovery.repairFileName": "Ku lunghisa vito ra fayili",
	"recovery.exportObject": "Nchumu wo rhumela ehandle",
	"recovery.deleteObject": "Susa nchumu",
	"recovery.reason.invalidRuleSet":
		"Seti ya milawu leyi hlayisiweke a yi na xivumbeko lexi tirhaka.",
	"recovery.reason.invalidFileName":
		"Fayili ya JSON a yi landzeleli milawu ya ku thya mavito.",
	"recovery.reason.decodeFailed": "Fayili a yi swi kotanga ku decoded.",
	"recovery.reason.invalidJson": "Fayili a yi na JSON leyi tirhaka.",
	"recovery.reason.invalidTemplate": "JSON a hi xifaniso lexi tirhaka.",
	"recovery.reason.invalidGame":
		"JSON a hi ntlangu lowu hlayisiweke lowu tirhaka.",
	"recovery.rememberDecision":
		"Tsundzuka xiboho lexi naswona u xi tirhisa eka swihoxo hinkwaswo swa muxaka wun’we",
	"recovery.library.missing": "Layiburari a yi kumekanga.",
	"recovery.library.orphanedTemporary":
		"Fayili yo vuyisa ya nkarhinyana yi kumiwile, kambe layiburari leyi fambelanaka na yona ya kayivela.",
	"recovery.library.orphanedBackup":
		"Fayili ya vuhlayiselo yi kumiwile, kambe layiburari leyi fambelanaka na yona ya kayivela.",
	"recovery.library.decodeFailed":
		"Fayili ya layiburari a yi swi kotanga ku decoded.",
	"recovery.library.invalidJson":
		"Fayili ya layiburari a yi na JSON leyi tirhaka.",
	"recovery.library.invalidRuleSet":
		"Layiburari yi na sete ya milawu leyi nga tirhiki.",
	"recovery.library.invalidDocument": "JSON a hi layiburari leyi tirhaka.",
	"recovery.library.title": "Layiburari a yi nge hlayiwi",
	"recovery.library.restoreBackup": "Vuyisela vuhlayiselo",
	"recovery.library.repair": "Layiburari yo lunghisa",
	"recovery.library.createEmpty":
		"Endla layiburari leyintshwa leyi nga riki na nchumu",
	"recovery.library.export": "Layiburari yo rhumela ehandle",
	"rolesForShowing.title": "Mintirho leyi nga ta kombisiwa",
	"rolesForShowing.closePreview": "Pfala xivono xa le mahlweni",
	"rolesForShowing.freeText": "Tsalwa ra mahala",
	"rolesForShowing.roles": "Mintirho",
	"rolesForShowing.removeRole": "Susa {name}",
	"rolesForShowing.empty":
		"Ku hava swiphemu leswi hlawuriweke ku fikela sweswi.",
	"rolesForShowing.addRole": "+ Xiphemu xa ntirho",
	"rolesForShowing.showSymbol": "Kombisa xikombiso xa xiave",
	"rolesForShowing.preview": "Xikombiso xa le mahlweni",
	"rolesForShowing.addRoleTitle": "Ku engetela xiave",
	"roleDistribution.title": "Avela swiphemu hi ku landzelelana",
	"roleDistribution.teamDistribution": "Ku hangalasiwa ka xipano",
	"roleDistribution.roleSelection": "Ku hlawuriwa ka xiave",
	"roleDistribution.type": "Ndlela yo hangalasa xiave",
	"roleDistribution.random.title":
		"Ku hangalasa swiphemu swa xitshuketa hi ku landzelelana",
	"roleDistribution.random.detail":
		"Veka vukulu bya swipano na ku dirowa swiphemu",
	"roleDistribution.selected.title":
		"Hlanganisa swiphemu leswi hlawuriweke hi ku landzelelana",
	"roleDistribution.selected.detail":
		"Hlawula swiphemu swo karhi ivi u swi avela hi ku landzelelana",
	"roleDistribution.manual.title": "Avela swiphemu hi voko",
	"roleDistribution.manual.detail":
		"Avela swiphemu endzhaku eka xikirini xa ntlangu",
	"roleDistribution.overwriteRunning":
		"Ntlangu se wu le ku fambeni. Mintirho ya xiviri, leyi kombisiweke na ya vusiku leyi nga kona yi ta tsariwa ehenhla.",
	"roleDistribution.overwriteAssigned":
		"Mintirho leyi se yi averiweke yi ta tsariwa ehenhla.",
	"roleDistribution.redistribute": "Ku hangalasa nakambe swiphemu",
	"roleDistribution.uniqueRoleMultiple":
		"Ntirho wo hlawuleka lowu hlawuriweke ku tlula kan’we",
	"roleDistribution.decrease": "Ku hunguta {name}",
	"roleDistribution.count": "Hlaya ya {name}",
	"roleDistribution.increase": "Ku engetela {name}",
	"roleDistribution.freePlayers": "Vatlangi lava nga aviwangiki",
	"roleDistribution.distribute": "Ku hangalasa swiphemu",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: "Ku hangalasiwa ka swiphemu ku tsandzekile: {count} mutlangi u komberiwile eka xipano xa “{teamName}”, kambe xipano a xi na swiphemu.",
			other:
				"Ku hangalasiwa ka swiphemu ku tsandzekile: {count} vatlangi va komberiwile eka xipano xa “{teamName}”, kambe xipano a xi na swiphemu.",
		},
	},
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: "Ku hangalasiwa ka swiphemu ku tsandzekile: {requestedCount} vatlangi va komberiwile eka xipano xa “{teamName}”, kambe ku na {count} ntsena xiave lexi hambaneke naswona ku hava xiave lexi phindha-phindhiwaka.",
			other:
				"Ku hangalasiwa ka swiphemu ku tsandzekile: {requestedCount} vatlangi va komberiwile eka xipano xa “{teamName}”, kambe ku na {count} ntsena swiphemu leswi hambaneke naswona ku hava xiave lexi phindha-phindhiwaka.",
		},
	},
	"scenarioEditor.objectType": "Muxaka wa nchumu",
	"scenarioEditor.teams": "Swipano",
	"scenarioEditor.roles": "Mintirho",
	"scenarioEditor.players": "Vatlangi",
	"scenarioEditor.statuses": "Swiyimo",
	"scenarioEditor.readingDetails": "Vuxokoxoko byo hlaya ...",
	"scenarioEditor.create": "+ Ku tumbuluxa",
	"scenarioEditor.new.teams": "Xipano lexintshwa",
	"scenarioEditor.new.roles": "Xiphemu lexintshwa",
	"scenarioEditor.new.players": "Mutlangi lontshwa",
	"scenarioEditor.new.statuses": "Xiyimo lexintshwa",
	"scenarioEditor.saveChange": "Hlayisa ku cinca",
	"scenarioEditor.saveAsNewRuleSet":
		"Hlayisa ku cinca tanihi sete ya milawu leyintshwa",
	"scenarioEditor.saveAsNewTemplate":
		"Hlayisa ku cinca tanihi xifaniso lexintshwa",
	"scenarioEditor.newGameWithRuleSet":
		"Ntlangu lowuntshwa lowu nga na milawu leyi vekiweke",
	"scenarioEditor.newGameFromTemplate":
		"Ntlangu lowuntshwa ku suka eka xifaniso lexi",
	"scenarioEditor.saveCopy": "Hlayisa tanihi khopi",
	"scenarioEditor.unsavedChanges":
		"Ku cinca a ku hlayisiwanga ku fikela sweswi.",
	"scenarioEditor.unsavedRuleSet":
		"Seti ya milawu a yi hlayisiwanga ku fikela sweswi.",
	"scenarioEditor.unsavedTemplate": "Xifaniso a xi si hlayisiwa.",
	"scenarioEditor.saveAndContinue": "Hlayisa & ya emahlweni",
	"scenarioEditor.continueWithoutSaving": "Yana emahlweni handle ko hlayisa", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "Hlayisa u huma",
	"scenarioEditor.exitWithoutSaving": "Huma handle ko hlayisa",
	"scenarioEditor.editDetails": "Hlela vuxokoxoko",
	"scenarioEditor.closeDetails": "Pfala xivono xa vuxokoxoko",
	"scenarioEditor.displayName": "Vito ra nkombiso ({language}) .",
	"scenarioEditor.order": "Xileriso",
	"scenarioEditor.teamOrder": "Xileriso xa xipano",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration":
		"Nkarhi wa ntolovelo hi vusiku (0 = lowu nga heriki) .",
	"scenarioEditor.team": "Xipano",
	"scenarioEditor.firstNightOrder": "Oda hi vusiku byo sungula",
	"scenarioEditor.otherNightOrder": "Oda ku sukela vusiku bya vumbirhi",
	"scenarioEditor.unique": "Swi hlawulekile?",
	"scenarioEditor.activeAbilities": "Vuswikoti lebyi tirhaka",
	"scenarioEditor.canKill": "A nga dlaya",
	"scenarioEditor.canResurrect": "A nga pfuxa eku feni",
	"scenarioEditor.canApplyStatuses": "A nga tirhisa swiyimo",
	"scenarioEditor.noStatuses":
		"Ku hava swiyimo leswi hlamuseriweke ku fikela sweswi.",
	"scenarioEditor.unicodeSymbol": "Xikombiso xa Unicode",
	"scenarioEditor.unicodePreview": "Xikombiso xa Unicode",
	"scenarioEditor.useColor": "Tirhisa muvala",
	"scenarioEditor.editColor": "Hlela muvala",
	"scenarioEditor.colorPickerTitle": "Hlawula muvala",
	"scenarioEditor.colorCode": "Khodi ya hex ya RGB",
	"scenarioEditor.colorPreview": "Xikombiso xa mihlovo",
	"scenarioEditor.apply": "Endla xikombelo",
	"scenarioEditor.deleteQuestion": "Hakunene u susa “{name}”?",
	"scenarioEditor.workingCopy": "Khopi yo tirha",
	"app.closeError": "Pfala rungula ra xihoxo",
	"app.exited": "App yi humile.",
	"app.restart": "Sungula app nakambe",
	"appError.checkFiles": "Tifayili a ti swi kotanga ku kamberiwa.",
	"appError.settingsUpdate": "Switirhisiwa a swi nga cinciwanga.",
	"appError.settingsOpen": "Switirhisiwa a swi nga pfuriwi.",
	"appError.continueLastGame":
		"Ntlangu wo hetelela a wu swi kotanga ku yisiwa emahlweni.",
	"appError.continueGame": "Ntlangu a wu nga swi koti ku yisiwa emahlweni.",
	"appError.openPreparedGame":
		"Ntlangu lowu lunghiseleriweke a wu swi kotanga ku pfuriwa.",
	"appError.restoreOldFile": "Fayili ya khale a yi swi kotanga ku vuyiseriwa.",
	"appError.retryStorageCommand":
		"Xileriso xa vuhlayiselo a xi nge ringetiwi nakambe.",
	"appError.finishStorageCommand": "Xileriso xa vuhlayiselo a xi nge hetiseki.",
	"appError.continueStorageCommand":
		"Xileriso xa vuhlayiselo a xi nge yi emahlweni.",
	"appError.saveGamesUnavailable":
		"Mintlangu leyi hlayisiweke a yi nge hlayisiwi.",
	"appError.saveTemplatesUnavailable": "Tithempleyiti a ti nge hlayisiwi.",
	"appError.changeSeatOrder": "Xileriso xa ku tshama a xi nga cinciwanga.",
	"appError.savePlayer": "Mutlangi a nga swi kotanga ku ponisiwa.",
	"appError.deleteEmptySeat":
		"Xitulu lexi nga riki na nchumu a xi nga ta susiwa.",
	"appError.deletePlayer": "Mutlangi a nga swi kotanga ku susiwa.",
	"appError.advanceTime": "Nkarhi wa ntlangu a wu nga ta yisiwa emahlweni.",
	"appError.rewindTime":
		"Nkarhi wa ntlangu a wu swi kotanga ku tlheriseriwa endzhaku.",
	"appError.applyGameChanges": "Ku cinca ka ntlangu a ku nga ta tirhisiwa.",
	"appError.distributeRoles": "Mintirho a yi nga ta hangalasiwa.",
	"startup.initializeFiles": "Tifayili ta app a ti swi kotanga ku sunguriwa.",
	"startup.repairFileNames":
		"Mavito ya tifayela ta le ndzeni a ma swi kotanga ku lunghisiwa.",
	"startup.loadSettings":
		"Switirhisiwa a swi swi kotanga ku layicha. Mimpimo ya ntolovelo yi ta tirhisiwa.",
	"startup.rootMissing":
		"Xiphemu xa HTML lexi nga na ID ya “rimitsu” xi kayivela.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
