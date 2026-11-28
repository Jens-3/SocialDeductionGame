import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const nafusiGuiMessages = {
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
	"common.back": "وغال",
	"common.tutorial": "Tutorial",
	"common.cancel": "سەفسەخ",
	"common.close": "مدەل",
	"common.later": "ار تيشكي",
	"common.import": "سسەكشەم",
	"common.export": "سسوففەغ",
	"common.share": "بضو",
	"common.rename": "بەددەل يسەم",
	"common.duplicate": "سنولفو انغال",
	"common.delete": "ككەس",
	"common.deletePermanently": "ككەس ي لەبدا",
	"common.name": "يسەم",
	"common.unknown": "اروسسين",
	"common.detailsParenthetical": "(تالقايت)",
	"common.schemaVersion": "لقەم ن سشهەما",
	"common.actionsFor": "تيگاوين ي",
	"common.moreActionsFor": "وگار ن تيگاوين ي {name}",
	"common.cancelImport": "سەفسەخ سسەكشەم",
	"common.tryRepair": "ەعرەض صەگگەم",
	"common.keepBoth": "حرەز سين",
	"common.restored": "يەتتوارراد {index}",
	"common.ok": "يه",
	"common.next": "وضفير",
	"common.save": "سەكلەس",
	"common.saving": "اسسەكلەس …",
	"common.select": "فرەن …",
	"common.overwrite": "ارو فەلل-اس",
	"common.retry": "ەعرەض تيككەلت نيضەن",
	"common.yes": "يه",
	"common.no": "وهو",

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

	"home.eyebrow": "امسەدداي ن ورار",
	"home.mainMenu": "وموغ اگەجدان",
	"home.continueGame": "كەممەل ورار",
	"home.latestSave": "لاتەست ورار يەتتواسكەلسەن",
	"home.noCurrentGame": "وهو ن تورا ورار يەللا",
	"home.newGame": "ورار اماينو",
	"home.loadGame": "سالي ورار",
	"home.manageScenarios": "سەدداي سشەناريوس",
	"home.settings": "يغەووارەن",
	"home.exitApp": "ففەغ سەگ وسناس",
	"home.exitQuestion": "ەخيت اپپ?",
	"home.exitConfirm": "ففەغ",
	"home.exitAnyway": "ەخيت انيواي",
	"home.activeWrites": {
		plural: {
			one: "{count} سەكلەس تامهەلت د سول ورميد.",
			other: "{count} سەكلەس وپەراتيونس د سول ورميد.",
		},
	},

	"newGame.title": "ورار اماينو",
	"newGame.startingPoint": "امكان ن تازوارا",
	"newGame.useRuleSet": "سەقدەش تاگرومما ن يلوگان ({count})",
	"newGame.ruleSetDetail": "فرەن يان امورار اماينو امضان د يسەم",
	"newGame.useTemplate": "سەقدەش تالغا ({count})",
	"newGame.templateDetail": "سەقدەش يان پرەپارەد ورار اسبادو",
	"newGame.ruleSet": "تاگرومما ن يلوگان",
	"newGame.template": "تالغا",
	"newGame.noEntries": "وهو ەنتريەس يەللا",
	"newGame.noRuleSets": "وهو تيگرومميوين ن يلوگان د يەللا.",
	"newGame.noTemplates": "وهو تيلغيوين د يەللا.",
	"newGame.playerCount": "امضان ن يمورارەن",
	"newGame.gameName": "يسەم ن ورار",
	"newGame.generatedName": "گەنەراتەد س وودەم اوورمان",
	"newGame.prepare": "سەوجەد ورار",
	"newGame.noRuleSetSelected": "وهو تاگرومما ن يلوگان يەتتوافەرنەن.",
	"newGame.noTemplateSelected": "وهو تالغا يەتتوافەرنەن.",

	"loadGame.title": "سالي ورار",
	"loadGame.search": "نادي يرارەن يەتتواسكەلسەن",
	"loadGame.reading": "تيغري يرارەن يەتتواسكەلسەن …",
	"loadGame.repairImportQuestion": "صەگگەم سسەكشەم افايلو?",
	"loadGame.alreadyExists": "ورار يەتتواسكەلسەن ياكان ەخيستس",
	"loadGame.existingFile": "ەخيستينگ افايلو",
	"loadGame.importedFile": "يەتتوسسەكشەم افايلو",
	"loadGame.overwriteExisting": "ارو ەخيستينگ افايلو",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} امورار",
			other: "{count} يمورارەن",
		},
	},
	"loadGame.loading": "اسالي …",
	"loadGame.noMatches": "وهو ماتشهينگ يرارەن يەتتواسكەلسەن فووند.",
	"loadGame.deleteQuestion": "رەاللي ككەس “{name}”?",
	"loadGame.setup": "اسبادو",
	"loadGame.night": "يض {number}",
	"loadGame.day": "اسس {number}",
	"loadGame.readError": "ورار يەتتواسكەلسەن يزمەر ور يلي غەر.",

	"scenarios.title": "سەدداي سشەناريوس",
	"scenarios.filter": "ستەي سشەناريوس",
	"scenarios.filter.all": "اككو",
	"scenarios.filter.ruleSets": "تيگرومميوين ن يلوگان",
	"scenarios.filter.templates": "تيلغيوين",
	"scenarios.ruleSet": "تاگرومما ن يلوگان",
	"scenarios.template": "تالغا",
	"scenarios.reading": "تيغري سشەناريوس …",
	"scenarios.empty": "وهو سشەناريوس يەللا.",
	"scenarios.create": "سنولفو",
	"scenarios.newRuleSet": "تاگرومما تاماينوت ن يلوگان",
	"scenarios.invalidRuleSet": "ارامەغتو تاگرومما ن يلوگان",
	"scenarios.ruleSetVersion": "لقەم {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} تيروباع", // Machine translation not verified; existing wording retained.
			other: "{count} تيروباع", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} تيووريوين", // Machine translation not verified; existing wording retained.
			other: "{count} تيووريوين", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} امكان · {ruleSet}",
			other: "{count} يموكان · {ruleSet}",
		},
	},
	"scenarios.savedAt": "ساڤەد: {date}",
	"scenarios.newWorkingCopy": "اماينو يانغال ن وماهيل",
	"scenarios.duplicated": "دوپليشاتەد",
	"scenarios.detailsReading": "تيغري تالقايت …",
	"scenarios.loadError": "سشەناريو يزمەر ور يلي لوادەد.",
	"scenarios.exportUnsupported": "ن تورا احراز دوەس ور سوپپورت سسوففەغ.",
	"scenarios.exported": "“{name}” يەتتوسسوففەغ.",
	"scenarios.shared": "“{name}” يەتتوابضا.",
	"scenarios.copySaved": "اماينو انغال ساڤەد.",
	"scenarios.changesSaved": "يبەدديلەن ساڤەد.",
	"scenarios.justSaved": "جوست ساڤەد",
	"scenarios.detailExported": "سشەناريو يەتتوسسوففەغ.",
	"scenarios.detailShared": "سشەناريو يەتتوابضا.",
	"scenarios.deleted": "“{name}” دەلەتەد.",
	"scenarios.renamed": "رەنامەد غەر “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” دوپليشاتەد.",
	"scenarios.restoredRestriction":
		"يان يەتتوارراد تالغا يزمەر كان يلي دوپليشاتەد نەغ يەتتوسسوففەغ.",
	"scenarios.repairImportQuestion": "صەگگەم سسەكشەم افايلو?",
	"scenarios.ruleSetExists": "تاگرومما ن يلوگان ياكان ەخيستس",
	"scenarios.templateExists": "تالغا ياكان ەخيستس",
	"scenarios.existingObject": "ەخيستينگ تاغاوسا",
	"scenarios.importedObject": "يەتتوسسەكشەم تاغاوسا",
	"scenarios.overwriteExisting": "ارو ەخيستينگ تاغاوسا",
	"scenarios.deleteQuestion": "رەاللي ككەس “{name}”?",

	"settings.title": "يغەووارەن",
	"settings.general": "اماتو",
	"settings.language": "توتلايت",
	"settings.language.system": "توتلايت ن وناگراو",
	"settings.appearance": "اسەكنو",
	"settings.theme.system": "اناگراو",
	"settings.theme.light": "تافات",
	"settings.theme.dark": "تيللەست",
	"settings.duringGame": "دورينگ ورار",
	"settings.hideExpiredStatuses": "ففەر يەمموت اددادەن",
	"settings.seatCircleNorthFirst": "Orient first seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Clockwise", // This value isn't accurate translated, yet.
	"settings.seatCircleCounterClockwise": "Counterclockwise", // This value isn't accurate translated, yet.
	"settings.keepScreenAwake": "حرەز اگراو اواكە",
	"settings.hapticFeedback": "هاپتيش فەەدباشك",
	"settings.autoRotate": "اوتو-روتاتە",
	"settings.accessibility": "تادوكلي ن ونەكشوم",
	"settings.textSize": "تيددي ن وضريس",
	"settings.textSize.small": "امەشطوح",
	"settings.textSize.standard": "اسلوگان",
	"settings.textSize.large": "امققران",
	"settings.reduceMotion": "سيمەشطي اموسسو",
	"settings.data": "يسەفكا",
	"settings.createBackup": "سنولفو انغال ن وحراز",
	"settings.exportLibrary": "سسوففەغ تامكارضيت",
	"settings.shareBackup": "بضو انغال ن وحراز",
	"settings.shareLibrary": "سەند تامكارضيت اسەقداش انوتهەر اپپ",
	"settings.backupShared": "انغال ن وحراز يەتتوابضا.",
	"settings.restoreLibrary": "رر تامكارضيت",
	"settings.replaceLibrary": "رەپلاشە تامكارضيت",
	"settings.deleteAllData": "ككەس اككو يسەفكا",
	"settings.about": "غەف",
	"settings.version": "لقەم",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "View license", // This value isn't accurate translated, yet.
	"settings.copyrightHolder": "Copyright holder", // This value isn't accurate translated, yet.
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Software license", // This value isn't accurate translated, yet.
	"settings.openSourceLicenses": "وپەن-سوورشە توراگين",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.", // This value isn't accurate translated, yet.
	"settings.backupCreated": "تامكارضيت انغال ن وحراز يەتتوسنولفا.",
	"settings.restoreComplete": "تامكارضيت يەتتوارراد شومپلەتەلي.",
	"settings.restoreDiscarded": {
		plural: {
			one: "تامكارضيت يەتتوارراد. {count} ارامەغتو تاگرومما ن يلوگان يللا ديسشاردەد.",
			other:
				"تامكارضيت يەتتوارراد. {count} ارامەغتو تيگرومميوين ن يلوگان للان ديسشاردەد.",
		},
	},
	"settings.replaceQuestion": "رەپلاشە ەنتيرە تامكارضيت?",
	"settings.replaceDescription":
		"ن تورا تامكارضيت راد يلي رەپلاشەد س “{fileName}”.",
	"settings.currentStorageVersion": "ن تورا storageVersion",
	"settings.importedStorageVersion": "يەتتوسسەكشەم storageVersion",
	"settings.unknown": "اروسسين",
	"settings.validRuleSets": "امەغتو تيگرومميوين ن يلوگان",
	"settings.discardedRuleSets": "تيگرومميوين ن يلوگان غەر ديسشارد",
	"settings.invalidRuleSetsDiscarded":
		"ارامەغتو تيگرومميوين ن يلوگان راد يلي ديسشاردەد: {ids}",
	"settings.importValidOnly": "سسەكشەم امەغتو كان",
	"settings.tryRepair": "ەعرەض صەگگەم",
	"settings.saveFailedTitle": "يغەووارەن يزمەر ور يلي ساڤەد.",
	"settings.saveFailedQuestion": "راد يوو ليكە غەر ەعرەض تيككەلت نيضەن?",

	"error.unknown": "اروسسين توششضا.",
	"error.technicalDetails": "تالقايت تاتيكنيكيت",
	"error.technicalInline": "تالقايت تاتيكنيكيت: {details}",
	"error.details.copy": "انغال تالقايت",
	"error.details.copied": "شوپيەد",
	"error.details.source": "اغبالو",
	"error.details.operation": "تامهەلت",
	"error.details.subject": "سوبجەشت",
	"error.details.reason": "تاغڕا",
	"error.details.diagnostic": "اسلەض",
	"error.details.type": "اناو ن توششضا",
	"error.details.message": "يزەن ن توششضا",
	"error.details.cause": "سەببا",
	"error.details.stack": "Stack trace",
	"error.unexpected":
		"ونەخپەشتەد اپپليشاتيون توششضا. ما ولاش اغيليف رەپورت اد توششضا.",
	"error.dataNotFound": "ساڤەد يسەفكا يزمەر ور يلي فووند.",
	"error.dataUnreadable": "ساڤەد يسەفكا ور يزمير يلي غەر.",
	"error.storageUnavailable": "احراز د شوررەنتلي ور يەللا.",
	"error.diskFull": "احراز د يششور. يلەللي سومە امكان د ەعرەض تيككەلت نيضەن.",
	"error.writeFailed": "يسەفكا يزمەر ور يلي ساڤەد س تغەلليست.",
	"error.targetExists": "يسەفكا ياكان ەخيستس دەگ احراز انيشان.",
	"error.invalidFileReference": "افايلو امسەلغو د ارامەغتو.",
	"error.incompleteRecovery": "تيريريت يسەفكا د ور ومميد.",
	"error.invalidJson": "افايلو دوەس ور شونتاين امەغتو JSON.",
	"error.invalidDocument": "افايلو دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"error.unsupportedVersion": "افايلو لقەم د ور سوپپورتەد.",
	"error.encodingFailed": "افايلو encoding يزمەر ور يلي غەر.",
	"error.invalidObject": "ساڤەد تاغاوسا د ارامەغتو.",
	"error.repairFailed": "ساڤەد تاغاوسا يزمەر ور يلي رەپايرەد.",
	"error.decisionExpired": "رەقوەستەد تانضا د وهو لونگەر ورميد.",
	"error.decisionRequired":
		"يان تانضا د يەتتواسرا دات اد تامهەلت يزمەر شونتينوە.",
	"error.invalidDecision": "اد تانضا د ور يەللا ي ن تورا تامهەلت.",
	"error.wrongObjectKind":
		"يەتتوافەرنەن افايلو دوەس ور شونتاين ەخپەشتەد تاغاوسا اناو.",
	"error.invalidValue": "يان ينپوت ازال د ارامەغتو.",
	"error.preconditionNotMet":
		"تامهەلت ور يزمير يلي پەرفورمەد دەگ ن تورا ستاتە.",
	"error.protectedObject":
		"تاغاوسا شوررەنتلي دەگ سەقدەش ور يزمير يلي يەتتوابەددەل نەغ دەلەتەد.",
	"error.entityNotFound": "رەقوەستەد تاغاوسا يزمەر ور يلي فووند.",
	"error.unsupportedMediaType": "يەتتوافەرنەن افايلو اناو د ور سوپپورتەد.",
	"error.invalidResourceSource": "توگنا اغبالو د ارامەغتو.",
	"error.unsafeResourceSource":
		"توگنا اغبالو يللا رەجەشتەد ي سەشوريتي رەاسونس.",
	"error.ruleSetInvalid":
		"ساڤەد تاگرومما ن يلوگان دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"error.fileNameInvalid": "يسەم ن وفايلو د ارامەغتو.",
	"error.savedDataUnreadable": "ساڤەد يسەفكا يزمەر ور يلي غەر.",
	"error.savedDataInvalidJson": "ساڤەد يسەفكا دوەس ور شونتاين امەغتو JSON.",
	"error.savedObjectInvalid":
		"ساڤەد تاغاوسا دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"error.savedObjectUnsupportedVersion": "ساڤەد تاغاوسا لقەم د ور سوپپورتەد.",
	"error.savedObjectEncodingFailed":
		"ساڤەد تاغاوسا'س encoding يزمەر ور يلي غەر.",
	"error.savedObjectProcessingFailed": "ساڤەد تاغاوسا يزمەر ور يلي پروشەسسەد.",
	"error.objectStoreMissing": "امماس ن تغاوسيوين يزمەر ور يلي فووند.",
	"error.objectStoreUnreadable": "امماس ن تغاوسيوين يزمەر ور يلي غەر.",
	"error.objectStoreInvalidJson":
		"امماس ن تغاوسيوين دوەس ور شونتاين امەغتو JSON.",
	"error.objectStoreInvalid":
		"امماس ن تغاوسيوين دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"error.objectStoreUnsupportedVersion":
		"امماس ن تغاوسيوين لقەم د ور سوپپورتەد.",
	"error.objectStoreEncodingFailed":
		"امماس ن تغاوسيوين encoding يزمەر ور يلي غەر.",
	"error.objectStoreProcessingFailed":
		"امماس ن تغاوسيوين يزمەر ور يلي پروشەسسەد.",
	"error.newFileMissing": "اماينو افايلو د يخصصا.",
	"error.incompleteWrite": "ور ومميد سەكلەس تامهەلت.",
	"error.ruleSetStoreInvalidJson":
		"تاگرومما ن يلوگان امماس دوەس ور شونتاين امەغتو JSON.",
	"error.ruleSetsUnreadable": "ساڤەد تيگرومميوين ن يلوگان يزمەر ور يلي غەر.",
	"error.ruleSetStoreInvalid":
		"تاگرومما ن يلوگان امماس دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"errorBoundary.eyebrow": "اپپليشاتيون توششضا",
	"errorBoundary.title": "اگرودەم يزمەر ور يلي ديسپلايەد.",
	"errorBoundary.retry": "ەعرەض تيككەلت نيضەن",

	"success.imported.game": "ورار يەتتواسكەلسەن “{name}” يەتتوسسەكشەم.",
	"success.imported.template": "تالغا “{name}” يەتتوسسەكشەم.",
	"success.imported.ruleSet": "تاگرومما ن يلوگان “{name}” يەتتوسسەكشەم.",
	"success.imported.library": "تامكارضيت يەتتوسسەكشەم.",
	"success.recovered.game": "ورار يەتتواسكەلسەن “{name}” يەتتوارراد.",
	"success.recovered.template": "تالغا “{name}” يەتتوارراد.",
	"success.recovered.ruleSet": "تاگرومما ن يلوگان “{name}” يەتتوارراد.",
	"success.recovered.library": "تامكارضيت يەتتوارراد.",
	"success.restored.library": "تامكارضيت يەتتوارراد سەگ انغال ن وحراز.",
	"success.repaired.game": "ورار يەتتواسكەلسەن “{name}” رەپايرەد.",
	"success.repaired.template": "تالغا “{name}” رەپايرەد.",
	"success.repaired.ruleSet": "تاگرومما ن يلوگان “{name}” رەپايرەد.",
	"success.repaired.library": "تامكارضيت رەپايرەد.",

	"repairReport.title": "تامكارضيت رەپايرەد",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} تاگرومما ن يلوگان يللا يەتتواقبەل.",
			other: "{count} تيگرومميوين ن يلوگان للان يەتتواقبەل.",
		},
	},
	"repairReport.removedRuleSets": "يەتتواككەس تيگرومميوين ن يلوگان",
	"repairReport.removed.notAnObject":
		"ستورەد تاگرومما ن يلوگان ەنتري د ور يان تاغاوسا.",
	"repairReport.removed.repairFailed":
		"تاگرومما ن يلوگان يزمەر ور يلي رەپايرەد.",
	"repairReport.change.missingStatusDefinitionAdded":
		"تاگرومما ن يلوگان {ruleSetLabel}: يەتتوارنا يخصصا ادداد دەفينيتيون “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"تاگرومما ن يلوگان {ruleSetLabel}: يەتتواككەس اروسسين يگران ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"تارباعت {index} دەگ {ruleSetLabel}: يەتتواككەس اروسسين يگران ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"تاووري {index} دەگ {ruleSetLabel}: يەتتواككەس اروسسين يگران ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"ادداد {index} دەگ {ruleSetLabel}: يەتتواككەس اروسسين يگران ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"تاگرومما ن يلوگان {storedId}: يەتتوابەددەل شولليدينگ ID غەر “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"رەپلاشەد يخصصا نەغ ارامەغتو ruleSetsById س يان يلەم شونتاينەر.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"تامكارضيت: يەتتواككەس اروسسين يگران ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"يەتتوارنا يان يخصصا قووتاتيون مارك دەگ امكان {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "يەتتوارنا ونە يخصصا امدول براشە.",
			other: "يەتتوارنا {count} يخصصا امدول براشە.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "يەتتوارنا ونە يخصصا الدي براشە.",
			other: "يەتتوارنا {count} يخصصا الدي براشە.",
		},
	},

	"game.menu.open": "لدي ورار وموغ",
	"game.menu.title": "وموغ ن ورار",
	"game.menu.actions": "ورار تيگاوين",
	"game.menu.save": "سەكلەس ورار",
	"game.menu.saveAs": "سەكلەس ورار اس",
	"game.menu.saveAsTemplate": "سەكلەس ورار اس تالغا",
	"game.menu.exit": "ەخيت ورار",
	"game.menu.manageEntities": "سەدداي تيروباع, تيووريوين د اددادەن",
	"game.menu.randomizeRoles": "اسسيگن تيووريوين س وگاشور",
	"game.menu.shufflePlayers": "Shuffle players", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "تيووريوين غەر يلي يەتتواسكانەن",
	"game.menu.showLog": "سكەن يانغميس",
	"game.menu.settings": "يغەووارەن",
	"game.currentGame": "ورار ن تورا",
	"game.unlockSeatOrder": "ونلوشك سەاتينگ اميززوەر",
	"game.lockSeatOrder": "لوشك سەاتينگ اميززوەر",
	"game.playerOverview": "اگزول ن يمورارەن",
	"game.seatOrder": "سەاتينگ اميززوەر",
	"game.zoomControls": "سەاتينگ تاويناست زووم",
	"game.zoomOut": "Zoom ووت ن سەاتينگ تاويناست",
	"game.zoomIn": "Zoom ينتو سەاتينگ تاويناست",
	"game.zoomLevel": "Zoom لەڤەل: {percent} پەرشەنت",
	"game.showSeatCircle": "سكەن سەاتينگ تاويناست",
	"game.showPlayerOverview": "سكەن اگزول ن يمورارەن",
	"game.seatAccessible": "امكان {seat}{marker}",
	"game.sourceAndTargetSuffix": ", اغبالو د انيشان",
	"game.sourceSuffix": ", اغبالو",
	"game.targetSuffix": ", انيشان",
	"game.deleteSeat": "ككەس امكان {seat}",
	"game.addPlayerAfterSeat": "رنو امورار دەففير امكان {seat}",
	"game.flow": "ورار فلوو",
	"game.showRoles": "سكەن تيووريوين",
	"game.nightList": "تابدارت ن ييض",
	"game.seat": "امكان {seat}",
	"game.details": "تالقايت",
	"game.actionsForSeat": "تيگاوين ي امكان {seat}",
	"game.deleteSelectedSeat": "ككەس يەتتوافەرنەن امكان {seat}",
	"game.addPlayerAfterSelectedSeat":
		"رنو امورار دەففير يەتتوافەرنەن امكان {seat}",
	"game.restoreSplitView": "رر سپليت ڤيەو",
	"game.showDetailsFullscreen": "سكەن تالقايت دەگ يششور اگراو",
	"game.manualSeat": "وططون ن ومكان",
	"game.selectSeat": "فرەن امكان",
	"game.lifeState": "تودەرت ادداد",
	"game.life.alive": "يەددەر",
	"game.life.deadVoteAvailable": "يەمموت – اسوتي يەللا",
	"game.life.deadVoteSpent": "يەمموت – اسوتي يەتتواسەقدەش",
	"game.life.doubleDeadVoteAvailable": "دووبلە يەمموت – اسوتي يەللا",
	"game.life.doubleDeadVoteSpent": "دووبلە يەمموت – اسوتي يەتتواسەقدەش",
	"game.life.aliveShort": "يەددەر",
	"game.life.deadVoteAvailableShort": "يەمموت · اسوتي يەللا",
	"game.life.deadVoteSpentShort": "يەمموت · اسوتي يەتتواسەقدەش",
	"game.life.doubleDeadVoteAvailableShort": "دووبلە يەمموت · اسوتي يەللا",
	"game.life.doubleDeadVoteSpentShort": "دووبلە يەمموت · اسوتي يەتتواسەقدەش",
	"game.noRole": "وهو تاووري",
	"game.team": "تارباعت",
	"game.rolesWithoutTeam": "وار تارباعت",
	"game.role.actual": "تاووري تاماتوت",
	"game.role.shown": "تاووري يەتتواسكانەن",
	"game.role.night": "تاووري ن ييض",
	"game.role.claimed": "يەتتواننا تاووري",
	"game.statuses": "اددادەن",
	"game.status": "ادداد",
	"game.statusDuration": "يض {from}–{until}",
	"game.openEnded": "لدي",
	"game.newStatus": "ادداد اماينو",
	"game.deletePlayer": "ككەس امورار",
	"game.player": "امورار",
	"game.selectPlayer": "فرەن امورار …",
	"game.addPlayer": "+ امورار",
	"game.deleteEmptySeat": "ككەس يلەم امكان",
	"game.emptySeat": "اد امكان د يلەم.",
	"game.selectSeatPrompt": "فرەن يان امكان.",
	"game.playerWithName": "امورار: {name}",
	"game.deleteQuestion": "ككەس?",
	"game.newSeatAfter": "اماينو امكان دەففير",
	"game.addQuestion": "رنو?",
	"game.seatActionCancel": "سەفسەخ",
	"game.unsavedTitle": "ورار ور ساڤەد يەت.",
	"game.saveAndExit": "سەكلەس ساكين ففەغ ورار",
	"game.exitWithoutSaving": "ەخيت ورار وار اسەكلەس",
	"game.saveFailedTitle": "افايلو يزمەر ور يلي ساڤەد.",
	"game.targetExists": "يان افايلو س اد يسەم ياكان ەخيستس.",
	"game.saveRecoveryQuestion":
		"ما راد يوو ليكە غەر دو س ور يەددي سەكلەس تامهەلت?",
	"game.storageCommandInactive": "تالادنا ن وحراز د وهو لونگەر ورميد.",
	"game.decideLater": "نض تيشكي",
	"game.setup": "اسبادو",
	"game.nightNumber": "يض {number}",
	"game.dayNumber": "اسس {number}",
	"game.backToGame": "وغال غەر ورار",
	"game.log.title": "اغميس",
	"game.log.empty": "وهو اغميس ەنتريەس يەت.",
	"game.log.timeAdvanced": "اكود ادڤانشەد: {oldTime} → {newTime}.",
	"game.log.timeRewound": "اكود رەوووند: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"تودەرت ادداد ن {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "اپپليەد ادداد {status} غەر {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} تاووري يەتتوابضا س وگاشور.",
			other: "{count} تيووريوين يەتتوابضا س وگاشور.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} يەتتوافەرنەن تاووري يەتتوابضا س وگاشور.",
			other: "{count} تيووريوين يەتتوافەرنەن يەتتوابضا س وگاشور.",
		},
	},
	"game.log.seatMoved":
		"يەتتواسموتتي امورار {playerName} سەگ امكان {fromSeat} غەر امكان {toSeat}.",
	"game.log.seatsSwapped": "يەتتوابەددەل امكان {seatA} د امكان {seatB}.",
	"game.log.playerAppended": "پلاشەد امورار {playerName} دەگ امكان {toSeat}.",
	"game.log.playerInserted":
		"يەتتوارنا امورار {playerName} دەگ امكان {toSeat}.",
	"game.log.playerRemoved":
		"يەتتواككەس امورار {playerName} سەگ امكان {fromSeat}.",
	"game.log.seatOrderChanged": "سەاتينگ اميززوەر يەتتوابەددەل.",
	"game.roleReveal.navigation": "تاووري سكەن",
	"game.roleReveal.prompt":
		"سكەن {player} (امكان {seat}) تهەير تاووري. تاپ غەر سكەن.",
	"game.overview.seat": "امكان",
	"game.overview.role": "تاووري",
	"game.sourceAndTarget": "اغبالو/انيشان",
	"game.source": "اغبالو",
	"game.target": "انيشان",
	"game.overview.playerAccessible": "{name}, امكان {seat}{marker}",
	"game.overview.shownRole": "يەتتواسكانەن: {role}",
	"game.overview.nightRole": "يض: {role}",
	"game.night.noActiveRoles": "وهو نيگهت-اشتيڤە تيووريوين ي اد يض.",
	"game.night.actionFor": "تيگاوت ي {player}",
	"game.night.action": "تيگاوت",
	"game.night.on": "غەف",
	"game.night.targetPlayer": "امورار انيشان",
	"game.night.noEffect": "تيگاوت هاد وهو اسەمدو.",
	"game.night.execute": "سەلكەم",
	"game.night.kill": "كيللس",
	"game.night.resurrect": "رەسوررەشتس",
	"game.action.kill": "نغ",
	"game.action.resurrect": "سيدەر",
	"game.action.applyStatus": "سنەس ادداد",
	"game.action.unknown": "اروسسين تيگاوت (اگەنسو تانگالت: {action})",
	"game.life.dead": "يەمموت",
	"game.warning.playerNotFound": "امورار “{playerId}” دوەس ور ەخيست.",
	"game.warning.statusNotFound": "ادداد “{statusId}” دوەس ور ەخيست.",
	"game.warning.actorNotFound": "امورار “{playerId}” دوەس ور ەخيست.",
	"game.warning.targetNotFound": "امورار انيشان “{playerId}” دوەس ور ەخيست.",
	"game.warning.actualRoleNotFound":
		"وهو تاووري تاماتوت يللا فووند ي امورار “{playerId}”.",
	"game.warning.abilityAmbiguous": "تازمەرت ن تاووري “{roleName}” د ور يبين.",
	"game.warning.statusAmbiguous": "ادداد غەر سنەس د ور يبين.",
	"game.warning.voteAlreadySpent": "گهوست اسوتي هاس ياكان يللا يەتتواسەقدەش.",
	"game.warning.abilityNotAllowed":
		"تاووري “{roleName}” دوەس ور اللوو تيگاوت “{action}”.",
	"game.warning.statusNotAllowed":
		"تاووري “{roleName}” ماي ور سنەس ادداد “{statusId}”.",
	"game.statusEditor.title": "ظرەگ ادداد",
	"game.statusEditor.status": "ادداد",
	"game.statusEditor.fromNight": "سەگ يض",
	"game.statusEditor.untilNight": "ونتيل يض",
	"game.statusEditor.note": "تازميلت",
	"game.playerName": "امورار يسەم",
	"recovery.kind.game": "ورار يەتتواسكەلسەن",
	"recovery.kind.template": "تالغا",
	"recovery.kind.ruleSet": "تاگرومما ن يلوگان",
	"recovery.backupFile": "افايلو ن ونغال ن وحراز",
	"recovery.temporaryFile": "اكودان تيريريت افايلو",
	"recovery.incompleteSave": "ور ومميد سەكلەس تامهەلت",
	"recovery.openCount": "({count} لدي)",
	"recovery.orphanedFile":
		"يان {recoveryFile} يللا فووند, بوت شوررەسپوندينگ افايلو ي {kind} د يخصصا.",
	"recovery.twoFiles":
		"يان اقبور د يان پوتەنتياللي اماينو افايلو للان فووند ي {kind} “{id}”.",
	"recovery.keepOld": "حرەز اقبور افايلو",
	"recovery.keepNew": "حرەز اماينو افايلو",
	"recovery.keepBothFiles": "حرەز سين يفويلا",
	"recovery.exportBrokenFile": "سسوففەغ داماگەد افايلو",
	"recovery.decideLater": "نض تيشكي",
	"recovery.invalidObjectTitle": "ارامەغتو ساڤەد تاغاوسا دەتەشتەد",
	"recovery.affectedObject": "يەتتواحزا تاغاوسا ({kind}): “{reference}”",
	"recovery.file": "افايلو",
	"recovery.suggestedFileName": "يەتتوسومەر يسەم ن وفايلو",
	"recovery.repairObject": "صەگگەم تاغاوسا",
	"recovery.repairFileName": "صەگگەم يسەم ن وفايلو",
	"recovery.exportObject": "سسوففەغ تاغاوسا",
	"recovery.deleteObject": "ككەس تاغاوسا",
	"recovery.reason.invalidRuleSet":
		"ساڤەد تاگرومما ن يلوگان دوەس ور هاڤە يان امەغتو ستروشتورە.",
	"recovery.reason.invalidFileName":
		"JSON افايلو دوەس ور فوللوو نامينگ شونڤەنتيونس.",
	"recovery.reason.decodeFailed": "افايلو يزمەر ور يلي decodeد.",
	"recovery.reason.invalidJson": "افايلو دوەس ور شونتاين امەغتو JSON.",
	"recovery.reason.invalidTemplate": "JSON د ور يان امەغتو تالغا.",
	"recovery.reason.invalidGame": "JSON د ور يان امەغتو ورار يەتتواسكەلسەن.",
	"recovery.rememberDecision":
		"مەكتي اد تانضا د سنەس يت غەر اككو توششضيوين ن سامە اناو",
	"recovery.library.missing": "تامكارضيت يزمەر ور يلي فووند.",
	"recovery.library.orphanedTemporary":
		"يان اكودان تيريريت افايلو يللا فووند, بوت شوررەسپوندينگ تامكارضيت د يخصصا.",
	"recovery.library.orphanedBackup":
		"يان افايلو ن ونغال ن وحراز يللا فووند, بوت شوررەسپوندينگ تامكارضيت د يخصصا.",
	"recovery.library.decodeFailed": "تامكارضيت افايلو يزمەر ور يلي decodeد.",
	"recovery.library.invalidJson":
		"تامكارضيت افايلو دوەس ور شونتاين امەغتو JSON.",
	"recovery.library.invalidRuleSet":
		"تامكارضيت شونتاينس يان ارامەغتو تاگرومما ن يلوگان.",
	"recovery.library.invalidDocument": "JSON د ور يان امەغتو تامكارضيت.",
	"recovery.library.title": "تامكارضيت ور يزمير يلي غەر",
	"recovery.library.restoreBackup": "رر انغال ن وحراز",
	"recovery.library.repair": "صەگگەم تامكارضيت",
	"recovery.library.createEmpty": "سنولفو اماينو يلەم تامكارضيت",
	"recovery.library.export": "سسوففەغ تامكارضيت",
	"rolesForShowing.title": "تيووريوين غەر يلي يەتتواسكانەن",
	"rolesForShowing.closePreview": "مدەل تاسكانت",
	"rolesForShowing.freeText": "يلەللي اضريس",
	"rolesForShowing.roles": "تيووريوين",
	"rolesForShowing.removeRole": "ككەس {name}",
	"rolesForShowing.empty": "وهو تيووريوين يەتتوافەرنەن يەت.",
	"rolesForShowing.addRole": "＋ تاووري",
	"rolesForShowing.showSymbol": "سكەن تاووري سيمبول",
	"rolesForShowing.preview": "تاسكانت",
	"rolesForShowing.addRoleTitle": "رنو تاووري",
	"roleDistribution.title": "اسسيگن تيووريوين س وگاشور",
	"roleDistribution.teamDistribution": "ابضو ن تيروباع",
	"roleDistribution.roleSelection": "افران ن تيووريوين",
	"roleDistribution.type": "ابضو ن تيووريوين مەتهود",
	"roleDistribution.random.title": "ديستريبوتە تيووريوين ن وگاشور س وگاشور",
	"roleDistribution.random.detail": "تاگرومما تارباعت سيزەس د دراو تيووريوين",
	"roleDistribution.selected.title":
		"ديستريبوتە تيووريوين يەتتوافەرنەن س وگاشور",
	"roleDistribution.selected.detail":
		"فرەن سپەشيفيش تيووريوين د اسسيگن تهەم س وگاشور",
	"roleDistribution.manual.title": "اسسيگن تيووريوين س وفوس",
	"roleDistribution.manual.detail": "اسسيگن تيووريوين تيشكي غەف ورار اگراو",
	"roleDistribution.overwriteRunning":
		"ورار د ياكان روننينگ. ەخيستينگ اماتو, يەتتواسكانەن د يض تيووريوين راد يلي وڤەروريتتەن.",
	"roleDistribution.overwriteAssigned":
		"تيووريوين نني هاڤە ياكان يللا اسسيگنەد راد يلي وڤەروريتتەن.",
	"roleDistribution.redistribute": "رەديستريبوتە تيووريوين",
	"roleDistribution.uniqueRoleMultiple":
		"اسوف تاووري يەتتوافەرنەن وگار تهان ونشە",
	"roleDistribution.decrease": "دەشرەاسە {name}",
	"roleDistribution.count": "امضان ي {name}",
	"roleDistribution.increase": "ينشرەاسە {name}",
	"roleDistribution.freePlayers": "ور يەتتوابضا يمورارەن",
	"roleDistribution.distribute": "ديستريبوتە تيووريوين",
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
	"scenarioEditor.objectType": "اناو ن تغاوسا",
	"scenarioEditor.teams": "تيروباع",
	"scenarioEditor.roles": "تيووريوين",
	"scenarioEditor.players": "يمورارەن",
	"scenarioEditor.statuses": "اددادەن",
	"scenarioEditor.readingDetails": "تيغري تالقايت …",
	"scenarioEditor.create": "＋ سنولفو",
	"scenarioEditor.new.teams": "تارباعت تاماينوت",
	"scenarioEditor.new.roles": "تاووري تاماينوت",
	"scenarioEditor.new.players": "امورار اماينو",
	"scenarioEditor.new.statuses": "ادداد اماينو",
	"scenarioEditor.saveChange": "سەكلەس بەددەل",
	"scenarioEditor.saveAsNewRuleSet":
		"سەكلەس بەددەل اس يان تاگرومما تاماينوت ن يلوگان",
	"scenarioEditor.saveAsNewTemplate": "سەكلەس بەددەل اس يان تالغيان تاماينوت",
	"scenarioEditor.newGameWithRuleSet": "اماينو ورار س اد تاگرومما ن يلوگان",
	"scenarioEditor.newGameFromTemplate": "اماينو ورار سەگ اد تالغا",
	"scenarioEditor.saveCopy": "سەكلەس ام انغال",
	"scenarioEditor.unsavedChanges": "يبەدديلەن هاڤە ور يللا ساڤەد يەت.",
	"scenarioEditor.unsavedRuleSet": "تاگرومما ن يلوگان هاس ور يللا ساڤەد يەت.",
	"scenarioEditor.unsavedTemplate": "تالغا هاس ور يللا ساڤەد يەت.",
	"scenarioEditor.saveAndContinue": "Save & continue", // This value isn't accurate translated, yet.
	"scenarioEditor.continueWithoutSaving": "Continue without saving", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "سەكلەس ساكين ففەغ",
	"scenarioEditor.exitWithoutSaving": "ففەغ وار اسەكلەس",
	"scenarioEditor.editDetails": "ظرەگ تالقايت",
	"scenarioEditor.closeDetails": "مدەل دەتايل ڤيەو",
	"scenarioEditor.displayName": "يسەم ن وسكان ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "اميززوەر ن تيروباع",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration": "امەزوەر انزاي دەگ نيگهتس (0 = ينفينيتە)",
	"scenarioEditor.team": "تارباعت",
	"scenarioEditor.firstNightOrder": "اميززوەر غەف يض امەزوارو",
	"scenarioEditor.otherNightOrder": "اميززوەر سەگ يض ويس سين",
	"scenarioEditor.unique": "اسوف?",
	"scenarioEditor.activeAbilities": "ورميد تيزەممار",
	"scenarioEditor.canKill": "يزمەر نغ",
	"scenarioEditor.canResurrect": "يزمەر سيدەر",
	"scenarioEditor.canApplyStatuses": "يزمەر سنەس اددادەن",
	"scenarioEditor.noStatuses": "وهو اددادەن هاڤە يللا دەفينەد يەت.",
	"scenarioEditor.unicodeSymbol": "Unicode سيمبول",
	"scenarioEditor.unicodePreview": "Unicode تاسكانت",
	"scenarioEditor.useColor": "سەقدەش يني",
	"scenarioEditor.editColor": "ظرەگ يني",
	"scenarioEditor.colorPickerTitle": "فرەن يني",
	"scenarioEditor.colorCode": "RGB هەخ تانگالت",
	"scenarioEditor.colorPreview": "تاسكانت ن ييني",
	"scenarioEditor.apply": "سنەس",
	"scenarioEditor.deleteQuestion": "رەاللي ككەس “{name}”?",
	"scenarioEditor.workingCopy": "انغال ن وماهيل",
	"app.closeError": "مدەل يزەن ن توششضيان",
	"app.exited": "اپپ هاس ەخيتەد.",
	"app.restart": "الەس اسەنكەر اپپ",
	"appError.checkFiles": "يفويلا يزمەر ور يلي شهەشكەد.",
	"appError.settingsUpdate": "يغەووارەن يزمەر ور يلي يەتتوابەددەل.",
	"appError.settingsOpen": "يغەووارەن يزمەر ور يلي وپەنەد.",
	"appError.continueLastGame": "لاست ورار يزمەر ور يلي شونتينوەد.",
	"appError.continueGame": "ورار يزمەر ور يلي شونتينوەد.",
	"appError.openPreparedGame": "پرەپارەد ورار يزمەر ور يلي وپەنەد.",
	"appError.restoreOldFile": "اقبور افايلو يزمەر ور يلي يەتتوارراد.",
	"appError.retryStorageCommand": "تالادنا ن وحراز ور يزمير يلي رەتريەد.",
	"appError.finishStorageCommand": "تالادنا ن وحراز ور يزمير يلي شومپلەتەد.",
	"appError.continueStorageCommand": "تالادنا ن وحراز ور يزمير يلي شونتينوەد.",
	"appError.saveGamesUnavailable": "يرارەن يەتتواسكەلسەن ور يزمير يلي ساڤەد.",
	"appError.saveTemplatesUnavailable": "تيلغيوين ور يزمير يلي ساڤەد.",
	"appError.changeSeatOrder": "سەاتينگ اميززوەر يزمەر ور يلي يەتتوابەددەل.",
	"appError.savePlayer": "امورار يزمەر ور يلي ساڤەد.",
	"appError.deleteEmptySeat": "يلەم امكان يزمەر ور يلي دەلەتەد.",
	"appError.deletePlayer": "امورار يزمەر ور يلي دەلەتەد.",
	"appError.advanceTime": "اكود ن ورار يزمەر ور يلي ادڤانشەد.",
	"appError.rewindTime": "اكود ن ورار يزمەر ور يلي رەوووند.",
	"appError.applyGameChanges": "ورار يبەدديلەن يزمەر ور يلي اپپليەد.",
	"appError.distributeRoles": "تيووريوين يزمەر ور يلي يەتتوابضا.",
	"startup.initializeFiles": "اپپ يفويلا يزمەر ور يلي ينيتياليزەد.",
	"startup.repairFileNames": "اگەنسو افايلو نامەس يزمەر ور يلي رەپايرەد.",
	"startup.loadSettings":
		"يغەووارەن يزمەر ور يلي لوادەد. امەزوەر ازالەن راد يلي وسەد.",
	"startup.rootMissing": "HTML element س ID “root” د يخصصا.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
