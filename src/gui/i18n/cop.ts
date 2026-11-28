import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const copticGuiMessages = {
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
	"common.back": "ⲉⲫⲁϩⲟⲩ",
	"common.tutorial": "Tutorial",
	"common.cancel": "ⲃⲱⲗ ⲉⲃⲟⲗ",
	"common.close": "ϣⲑⲁⲙ",
	"common.later": "ⲙⲉⲛⲉⲛⲥⲁ ⲛⲁⲓ",
	"common.import": "ⲓⲙⲡⲟⲣⲧ",
	"common.export": "ⲉⲝⲡⲟⲣⲧ",
	"common.share": "ⲙⲉⲧⲉⲭⲉ",
	"common.rename": "ϣⲉⲃⲓⲱ ⲙ̀ⲫⲣⲁⲛ",
	"common.duplicate": "ⲑⲁⲙⲓⲟ ⲛ̀ⲟⲩⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ",
	"common.delete": "ⲱⲗⲓ ⲉⲃⲟⲗ",
	"common.deletePermanently": "ⲱⲗⲓ ⲉⲃⲟⲗ ϣⲁ ⲉⲛⲉϩ",
	"common.name": "ⲣⲁⲛ",
	"common.unknown": "ⲁⲧⲥⲟⲩⲱⲛϥ",
	"common.detailsParenthetical": "(ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ)",
	"common.schemaVersion": "ⲟⲩⲉⲣⲥⲓⲟⲛ ⲛ̀ⲥⲭⲏⲙⲁ",
	"common.actionsFor": "ⲛⲓⲉⲛⲉⲣⲅⲓⲁ ⲉⲑⲃⲉ",
	"common.moreActionsFor": "ⲛⲓⲉⲛⲉⲣⲅⲓⲁ ⲉ̀ⲙⲁϣⲱ ⲉⲑⲃⲉ {name}",
	"common.cancelImport": "ⲃⲱⲗ ⲓⲙⲡⲟⲣⲧ",
	"common.tryRepair": "ⲉⲣⲡⲓⲣⲁ ⲧⲁⲗϭⲟ",
	"common.keepBoth": "ⲁⲣⲉϩ ⲡⲓⲥ̀ⲛⲁⲩ",
	"common.restored": "ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ {index}",
	"common.ok": "ⲛⲁⲛⲉ",
	"common.next": "ⲫⲏ ⲉⲑⲛⲏⲟⲩ",
	"common.save": "ⲁⲣⲉϩ",
	"common.saving": "ⲥⲉⲁⲣⲉϩ …",
	"common.select": "ⲥⲱⲧⲡ …",
	"common.overwrite": "ⲥϧⲁⲓ ⲉ̀ϫⲉⲛ",
	"common.retry": "ⲉⲣⲡⲓⲣⲁ ⲛ̀ⲕⲉⲥⲟⲡ",
	"common.yes": "ⲟⲩⲟϩ",
	"common.no": "ⲙ̀ⲙⲟⲛ",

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

	"home.eyebrow": "ⲡⲓⲕⲩⲃⲉⲣⲛⲏⲧⲏⲥ ⲛ̀ⲧⲉ ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"home.mainMenu": "ⲡⲓⲙⲉⲛⲟⲩ ⲛ̀ⲁⲣⲭⲏ",
	"home.continueGame": "ⲙⲟϣⲓ ⲉ̀ϧⲟⲩⲛ ϧⲉⲛ ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"home.latestSave": "ⲗⲁⲧⲉⲥⲧ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ",
	"home.noCurrentGame": "ⲙ̀ⲙⲟⲛ ⲧⲉⲛⲟⲩ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲙⲁⲩ",
	"home.newGame": "ⲟⲩⲡⲁⲓⲅⲛⲓⲟⲛ ⲙ̀ⲃⲉⲣⲓ",
	"home.loadGame": "ⲗⲟⲇ ⲙ̀ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"home.manageScenarios": "ⲙⲁⲛⲁⲅⲉ ⲥⲕⲉⲛⲁⲣⲓⲟⲥ",
	"home.settings": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ",
	"home.exitApp": "ⲓ ⲉⲃⲟⲗ ϩⲓ ⲡⲓⲁⲡⲡ",
	"home.exitQuestion": "ⲉⲝⲓⲧ ⲁⲡⲡ?",
	"home.exitConfirm": "ⲓ ⲉⲃⲟⲗ",
	"home.exitAnyway": "ⲉⲝⲓⲧ ⲁⲛⲓⲟⲩⲁⲓ",
	"home.activeWrites": {
		plural: {
			one: "{count} ⲁⲣⲉϩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ ⲡⲉ ⲥⲧⲓⲗⲗ ⲉⲛⲉⲣⲅⲟⲥ.",
			other: "{count} ⲁⲣⲉϩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛⲥ ⲛⲉ ⲥⲧⲓⲗⲗ ⲉⲛⲉⲣⲅⲟⲥ.",
		},
	},

	"newGame.title": "ⲟⲩⲡⲁⲓⲅⲛⲓⲟⲛ ⲙ̀ⲃⲉⲣⲓ",
	"newGame.startingPoint": "ⲡⲓⲙⲁ ⲛ̀ⲁⲣⲭⲏ",
	"newGame.useRuleSet": "ⲩⲥⲉ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ({count})",
	"newGame.ruleSetDetail": "ⲕϩⲟⲟⲥⲉ ⲟⲩ ⲙ̀ⲃⲉⲣⲓ ⲡⲁⲓⲕⲧⲏⲥ ⲧⲏⲡⲓ ⲛⲉⲙ ⲣⲁⲛ",
	"newGame.useTemplate": "ⲩⲥⲉ ⲧⲩⲡⲟⲥ ({count})",
	"newGame.templateDetail": "ⲩⲥⲉ ⲟⲩ ⲡⲣⲉⲡⲁⲣⲉⲇ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲥⲉⲧⲩⲡ",
	"newGame.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"newGame.template": "ⲧⲩⲡⲟⲥ",
	"newGame.noEntries": "ⲙ̀ⲙⲟⲛ ⲉⲛⲧⲣⲓⲉⲥ ⲙⲁⲩ",
	"newGame.noRuleSets": "ⲙ̀ⲙⲟⲛ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲙⲁⲩ.",
	"newGame.noTemplates": "ⲙ̀ⲙⲟⲛ ⲛⲓⲧⲩⲡⲟⲥ ⲛⲉ ⲙⲁⲩ.",
	"newGame.playerCount": "ⲧⲏⲡⲓ ⲛ̀ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
	"newGame.gameName": "ⲡⲓⲣⲁⲛ ⲛ̀ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"newGame.generatedName": "ⲅⲉⲛⲉⲣⲁⲧⲉⲇ ⲁⲩⲧⲟⲙⲁⲧⲓⲕⲁⲗⲗⲓ",
	"newGame.prepare": "ⲥⲟⲃϯ ⲙ̀ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"newGame.noRuleSetSelected": "ⲙ̀ⲙⲟⲛ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲉⲧⲁⲩⲥⲱⲧⲡ.",
	"newGame.noTemplateSelected": "ⲙ̀ⲙⲟⲛ ⲧⲩⲡⲟⲥ ⲉⲧⲁⲩⲥⲱⲧⲡ.",

	"loadGame.title": "ⲗⲟⲇ ⲙ̀ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"loadGame.search": "ϣⲓⲛⲓ ϧⲉⲛ ⲛⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ",
	"loadGame.reading": "ⲉⲩⲱϣ ⲛⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ …",
	"loadGame.repairImportQuestion": "ⲧⲁⲗϭⲟ ⲓⲙⲡⲟⲣⲧ ⲫⲁⲓⲗ?",
	"loadGame.alreadyExists": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ ⲁⲗⲣⲉⲁⲇⲓ ⲉⲝⲓⲥⲧⲥ",
	"loadGame.existingFile": "ⲉⲝⲓⲥⲧⲓⲛⲅ ⲫⲁⲓⲗ",
	"loadGame.importedFile": "ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ ⲫⲁⲓⲗ",
	"loadGame.overwriteExisting": "ⲟⲃⲉⲣⲟⲩⲣⲓⲧⲉ ⲉⲝⲓⲥⲧⲓⲛⲅ ⲫⲁⲓⲗ",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} ⲡⲁⲓⲕⲧⲏⲥ",
			other: "{count} ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
		},
	},
	"loadGame.loading": "ⲉⲩⲗⲟⲇ …",
	"loadGame.noMatches": "ⲙ̀ⲙⲟⲛ ⲙⲁⲧⲕϩⲓⲛⲅ ⲛⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ ϥⲟⲩⲛⲇ.",
	"loadGame.deleteQuestion": "ⲣⲉⲁⲗⲗⲓ ⲱⲗⲓ “{name}”?",
	"loadGame.setup": "ⲣⲩⲑⲙⲓⲥⲓⲥ",
	"loadGame.night": "ⲉϫⲱⲣϩ {number}",
	"loadGame.day": "ⲉϩⲟⲟⲩ {number}",
	"loadGame.readError": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",

	"scenarios.title": "ⲙⲁⲛⲁⲅⲉ ⲥⲕⲉⲛⲁⲣⲓⲟⲥ",
	"scenarios.filter": "ϥⲓⲗⲧⲉⲣ ⲥⲕⲉⲛⲁⲣⲓⲟⲥ",
	"scenarios.filter.all": "ⲧⲏⲣⲟⲩ",
	"scenarios.filter.ruleSets": "ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarios.filter.templates": "ⲛⲓⲧⲩⲡⲟⲥ",
	"scenarios.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarios.template": "ⲧⲩⲡⲟⲥ",
	"scenarios.reading": "ⲉⲩⲱϣ ⲥⲕⲉⲛⲁⲣⲓⲟⲥ …",
	"scenarios.empty": "ⲙ̀ⲙⲟⲛ ⲥⲕⲉⲛⲁⲣⲓⲟⲥ ⲙⲁⲩ.",
	"scenarios.create": "ⲑⲁⲙⲓⲟ",
	"scenarios.newRuleSet": "ⲙ̀ⲃⲉⲣⲓ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarios.invalidRuleSet": "ⲓⲛⲃⲁⲗⲓⲇ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarios.ruleSetVersion": "ⲟⲩⲉⲣⲥⲓⲟⲛ {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} ⲛⲓⲟⲙⲁⲥ", // Machine translation not verified; existing wording retained.
			other: "{count} ⲛⲓⲟⲙⲁⲥ", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} ⲛⲓⲣⲟⲗ", // Machine translation not verified; existing wording retained.
			other: "{count} ⲛⲓⲣⲟⲗ", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} ⲙⲁⲛϩⲙⲟⲥ · {ruleSet}",
			other: "{count} ⲛⲓⲙⲁⲛϩⲙⲟⲥ · {ruleSet}",
		},
	},
	"scenarios.savedAt": "ⲉⲧⲁⲩⲁⲣⲉϩ: {date}",
	"scenarios.newWorkingCopy": "ⲙ̀ⲃⲉⲣⲓ ⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ ⲛ̀ⲉⲣⲅⲁⲥⲓⲁ",
	"scenarios.duplicated": "ⲇⲩⲡⲗⲓⲕⲁⲧⲉⲇ",
	"scenarios.detailsReading": "ⲉⲩⲱϣ ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ …",
	"scenarios.loadError": "ⲥⲕⲉⲛⲁⲣⲓⲟ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲗⲟⲁⲇⲉⲇ.",
	"scenarios.exportUnsupported": "ⲧⲉⲛⲟⲩ ⲥⲧⲟⲣⲁϫ ⲇⲟⲉⲥ ⲁⲛ ⲥⲩⲡⲡⲟⲣⲧ ⲉⲝⲡⲟⲣⲧ.",
	"scenarios.exported": "“{name}” ⲉⲧⲁⲩⲉⲝⲡⲟⲣⲧ.",
	"scenarios.shared": "“{name}” ⲉⲧⲁⲩⲙⲉⲧⲉⲭⲉ.",
	"scenarios.copySaved": "ⲙ̀ⲃⲉⲣⲓ ⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"scenarios.changesSaved": "ⲕϩⲁⲛⲅⲉⲥ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"scenarios.justSaved": "ϫⲩⲥⲧ ⲉⲧⲁⲩⲁⲣⲉϩ",
	"scenarios.detailExported": "ⲥⲕⲉⲛⲁⲣⲓⲟ ⲉⲧⲁⲩⲉⲝⲡⲟⲣⲧ.",
	"scenarios.detailShared": "ⲥⲕⲉⲛⲁⲣⲓⲟ ⲉⲧⲁⲩⲙⲉⲧⲉⲭⲉ.",
	"scenarios.deleted": "“{name}” ⲉⲧⲁⲩⲱⲗⲓ.",
	"scenarios.renamed": "ⲣⲉⲛⲁⲙⲉⲇ ⲉ̀ “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” ⲇⲩⲡⲗⲓⲕⲁⲧⲉⲇ.",
	"scenarios.restoredRestriction":
		"ⲟⲩ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ ⲧⲩⲡⲟⲥ ⲟⲩⲟⲛϣϫⲟⲙ ⲙ̀ⲙⲁⲩⲁⲧ ϣⲱⲡⲓ ⲇⲩⲡⲗⲓⲕⲁⲧⲉⲇ ⲓⲉ ⲉⲧⲁⲩⲉⲝⲡⲟⲣⲧ.",
	"scenarios.repairImportQuestion": "ⲧⲁⲗϭⲟ ⲓⲙⲡⲟⲣⲧ ⲫⲁⲓⲗ?",
	"scenarios.ruleSetExists": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲁⲗⲣⲉⲁⲇⲓ ⲉⲝⲓⲥⲧⲥ",
	"scenarios.templateExists": "ⲧⲩⲡⲟⲥ ⲁⲗⲣⲉⲁⲇⲓ ⲉⲝⲓⲥⲧⲥ",
	"scenarios.existingObject": "ⲉⲝⲓⲥⲧⲓⲛⲅ ⲟⲃϫⲉⲕⲧ",
	"scenarios.importedObject": "ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ ⲟⲃϫⲉⲕⲧ",
	"scenarios.overwriteExisting": "ⲟⲃⲉⲣⲟⲩⲣⲓⲧⲉ ⲉⲝⲓⲥⲧⲓⲛⲅ ⲟⲃϫⲉⲕⲧ",
	"scenarios.deleteQuestion": "ⲣⲉⲁⲗⲗⲓ ⲱⲗⲓ “{name}”?",

	"settings.title": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ",
	"settings.general": "ⲕⲁⲑⲟⲗⲓⲕⲟⲛ",
	"settings.language": "ⲁⲥⲡⲓ",
	"settings.language.system": "ⲧⲁⲥⲡⲓ ⲛ̀ⲧⲉ ⲡⲓⲥⲩⲥⲧⲏⲙⲁ",
	"settings.appearance": "ⲟⲩⲟⲛϩ ⲉⲃⲟⲗ",
	"settings.theme.system": "ⲥⲩⲥⲧⲏⲙⲁ",
	"settings.theme.light": "ⲟⲩⲱⲓⲛⲓ",
	"settings.theme.dark": "ⲭⲁⲕⲓ",
	"settings.duringGame": "ⲇⲩⲣⲓⲛⲅ ⲡⲁⲓⲅⲛⲓⲟⲛ",
	"settings.hideExpiredStatuses": "ϩⲱⲡ ⲉⲝⲡⲓⲣⲉⲇ ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"settings.seatCircleNorthFirst": "Orient first seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Clockwise", // This value isn't accurate translated, yet.
	"settings.seatCircleCounterClockwise": "Counterclockwise", // This value isn't accurate translated, yet.
	"settings.keepScreenAwake": "ⲁⲣⲉϩ ⲥⲕⲣⲓⲛ ⲁⲟⲩⲁⲕⲉ",
	"settings.hapticFeedback": "ϩⲁⲡⲧⲓⲕ ϥⲉⲉⲇⲃⲁⲕⲕ",
	"settings.autoRotate": "ⲁⲩⲧⲟ-ⲣⲟⲧⲁⲧⲉ",
	"settings.accessibility": "ⲁⲕⲥⲉⲥⲥⲓⲃⲓⲗⲓⲧⲏ",
	"settings.textSize": "ⲡⲓⲙⲉⲧⲣⲟⲛ ⲛ̀ⲧⲉ ⲡⲓⲥⲁϫⲓ",
	"settings.textSize.small": "ⲕⲟⲩϫⲓ",
	"settings.textSize.standard": "ⲕⲁⲛⲱⲛⲓⲕⲟⲛ",
	"settings.textSize.large": "ⲛⲓϣϯ",
	"settings.reduceMotion": "ⲣⲉⲇⲩⲕⲉ ⲙⲟⲧⲓⲟⲛ",
	"settings.data": "ⲇⲁⲧⲁ",
	"settings.createBackup": "ⲑⲁⲙⲓⲟ ⲃⲁⲕⲁⲡ",
	"settings.exportLibrary": "ⲉⲝⲡⲟⲣⲧ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"settings.shareBackup": "ⲙⲉⲧⲉⲭⲉ ⲃⲁⲕⲁⲡ",
	"settings.shareLibrary": "ⲥⲉⲛⲇ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲩⲥⲓⲛⲅ ⲁⲛⲟⲧϩⲉⲣ ⲁⲡⲡ",
	"settings.backupShared": "ⲃⲁⲕⲁⲡ ⲉⲧⲁⲩⲙⲉⲧⲉⲭⲉ.",
	"settings.restoreLibrary": "ⲧⲟⲩⲛⲟⲥ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"settings.replaceLibrary": "ⲣⲉⲡⲗⲁⲕⲉ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"settings.deleteAllData": "ⲱⲗⲓ ⲧⲏⲣⲟⲩ ⲇⲁⲧⲁ",
	"settings.about": "ⲉⲑⲃⲉ",
	"settings.version": "ⲟⲩⲉⲣⲥⲓⲟⲛ",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "View license", // This value isn't accurate translated, yet.
	"settings.copyrightHolder": "Copyright holder", // This value isn't accurate translated, yet.
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Software license", // This value isn't accurate translated, yet.
	"settings.openSourceLicenses": "ⲟⲩⲱⲛ-ⲃⲟⲗ ⲗⲓⲕⲉⲛⲥⲉⲥ",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.", // This value isn't accurate translated, yet.
	"settings.backupCreated": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲃⲁⲕⲁⲡ ⲉⲧⲁⲩⲑⲁⲙⲓⲟϥ.",
	"settings.restoreComplete": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ ⲕⲟⲙⲡⲗⲉⲧⲉⲗⲓ.",
	"settings.restoreDiscarded": {
		plural: {
			one: "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ. {count} ⲓⲛⲃⲁⲗⲓⲇ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲇⲓⲥⲕⲁⲣⲇⲉⲇ.",
			other:
				"ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ. {count} ⲓⲛⲃⲁⲗⲓⲇ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲇⲓⲥⲕⲁⲣⲇⲉⲇ.",
		},
	},
	"settings.replaceQuestion": "ⲣⲉⲡⲗⲁⲕⲉ ⲉⲛⲧⲓⲣⲉ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ?",
	"settings.replaceDescription":
		"ⲧⲉⲛⲟⲩ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲛⲁ ϣⲱⲡⲓ ⲣⲉⲡⲗⲁⲕⲉⲇ ϩⲓⲧⲉⲛ “{fileName}”.",
	"settings.currentStorageVersion": "ⲧⲉⲛⲟⲩ storageVersion",
	"settings.importedStorageVersion": "ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ storageVersion",
	"settings.unknown": "ⲁⲧⲥⲟⲩⲱⲛϥ",
	"settings.validRuleSets": "ⲃⲁⲗⲓⲇ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"settings.discardedRuleSets": "ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲉ̀ ⲇⲓⲥⲕⲁⲣⲇ",
	"settings.invalidRuleSetsDiscarded":
		"ⲓⲛⲃⲁⲗⲓⲇ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲁ ϣⲱⲡⲓ ⲇⲓⲥⲕⲁⲣⲇⲉⲇ: {ids}",
	"settings.importValidOnly": "ⲓⲙⲡⲟⲣⲧ ⲃⲁⲗⲓⲇ ⲙ̀ⲙⲁⲩⲁⲧ",
	"settings.tryRepair": "ⲉⲣⲡⲓⲣⲁ ⲧⲁⲗϭⲟ",
	"settings.saveFailedTitle": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"settings.saveFailedQuestion": "ⲛⲁ ⲓⲟⲩ ⲗⲓⲕⲉ ⲉ̀ ⲉⲣⲡⲓⲣⲁ ⲛ̀ⲕⲉⲥⲟⲡ?",

	"error.unknown": "ⲁⲧⲥⲟⲩⲱⲛϥ ⲥⲫⲁⲗⲙⲁ.",
	"error.technicalDetails": "ⲛⲓⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ ⲛ̀ⲧⲉⲭⲛⲓⲕⲟⲛ",
	"error.technicalInline": "ⲛⲓⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ ⲛ̀ⲧⲉⲭⲛⲓⲕⲟⲛ: {details}",
	"error.details.copy": "ⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ",
	"error.details.copied": "ⲕⲟⲡⲓⲉⲇ",
	"error.details.source": "ⲡⲓⲃⲟⲗ",
	"error.details.operation": "ⲉⲛⲉⲣⲅⲓⲁ",
	"error.details.subject": "ⲥⲩⲃϫⲉⲕⲧ",
	"error.details.reason": "ⲗⲱⲓϫⲓ",
	"error.details.diagnostic": "ⲇⲓⲁⲅⲛⲱⲥⲓⲥ",
	"error.details.type": "ⲡⲓⲧⲩⲡⲟⲥ ⲛ̀ⲥⲫⲁⲗⲙⲁ",
	"error.details.message": "ⲡⲓⲁⲅⲅⲉⲗⲙⲁ ⲛ̀ⲥⲫⲁⲗⲙⲁ",
	"error.details.cause": "ⲗⲱⲓϫⲓ",
	"error.details.stack": "Stack trace",
	"error.unexpected":
		"ⲩⲛⲉⲝⲡⲉⲕⲧⲉⲇ ⲁⲡⲡⲗⲓⲕⲁⲧⲓⲟⲛ ⲥⲫⲁⲗⲙⲁ. ⲡⲗⲉⲁⲥⲉ ⲣⲉⲡⲟⲣⲧ ⲫⲁⲓ ⲥⲫⲁⲗⲙⲁ.",
	"error.dataNotFound": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲇⲁⲧⲁ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ϥⲟⲩⲛⲇ.",
	"error.dataUnreadable": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲇⲁⲧⲁ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲱϣ.",
	"error.storageUnavailable": "ⲥⲧⲟⲣⲁϫ ⲡⲉ ⲕⲩⲣⲣⲉⲛⲧⲗⲓ ⲁⲧⲙⲁⲩ.",
	"error.diskFull": "ⲥⲧⲟⲣⲁϫ ⲡⲉ ϥⲩⲗⲗ. ϥⲣⲉⲉ ⲥⲟⲙⲉ ⲥⲡⲁⲕⲉ ⲛⲉⲙ ⲉⲣⲡⲓⲣⲁ ⲛ̀ⲕⲉⲥⲟⲡ.",
	"error.writeFailed": "ⲇⲁⲧⲁ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ ⲥⲁϥⲉⲗⲓ.",
	"error.targetExists": "ⲇⲁⲧⲁ ⲁⲗⲣⲉⲁⲇⲓ ⲉⲝⲓⲥⲧⲥ ϧⲉⲛ ⲥⲧⲟⲣⲁϫ ⲥⲧⲟⲭⲟⲥ.",
	"error.invalidFileReference": "ⲫⲁⲓⲗ ⲣⲉϥⲉⲣⲉⲛⲕⲉ ⲡⲉ ⲓⲛⲃⲁⲗⲓⲇ.",
	"error.incompleteRecovery": "ⲣⲉⲕⲟⲃⲉⲣⲓ ⲇⲁⲧⲁ ⲡⲉ ⲁⲧⲙⲟⲕϩ.",
	"error.invalidJson": "ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"error.invalidDocument": "ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"error.unsupportedVersion": "ⲫⲁⲓⲗ ⲟⲩⲉⲣⲥⲓⲟⲛ ⲡⲉ ⲁⲛ ⲥⲩⲡⲡⲟⲣⲧⲉⲇ.",
	"error.encodingFailed": "ⲫⲁⲓⲗ encoding ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.invalidObject": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲡⲉ ⲓⲛⲃⲁⲗⲓⲇ.",
	"error.repairFailed": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"error.decisionExpired": "ⲣⲉⲕⲩⲉⲥⲧⲉⲇ ⲇⲉⲕⲓⲥⲓⲟⲛ ⲡⲉ ⲙ̀ⲙⲟⲛ ⲗⲟⲛⲅⲉⲣ ⲉⲛⲉⲣⲅⲟⲥ.",
	"error.decisionRequired":
		"ⲟⲩ ⲇⲉⲕⲓⲥⲓⲟⲛ ⲡⲉ ⲣⲉⲕⲩⲓⲣⲉⲇ ⲃⲉϥⲟⲣⲉ ⲫⲁⲓ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ ⲟⲩⲟⲛϣϫⲟⲙ ⲕⲟⲛⲧⲓⲛⲩⲉ.",
	"error.invalidDecision": "ⲫⲁⲓ ⲇⲉⲕⲓⲥⲓⲟⲛ ⲡⲉ ⲁⲛ ⲙⲁⲩ ⲉⲑⲃⲉ ⲧⲉⲛⲟⲩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ.",
	"error.wrongObjectKind":
		"ⲉⲧⲁⲩⲥⲱⲧⲡ ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲉⲝⲡⲉⲕⲧⲉⲇ ⲟⲃϫⲉⲕⲧ ⲧⲩⲡⲟⲥ.",
	"error.invalidValue": "ⲟⲩ ⲓⲛⲡⲩⲧ ⲃⲁⲗⲩⲉ ⲡⲉ ⲓⲛⲃⲁⲗⲓⲇ.",
	"error.preconditionNotMet":
		"ⲟⲡⲉⲣⲁⲧⲓⲟⲛ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲡⲉⲣϥⲟⲣⲙⲉⲇ ϧⲉⲛ ⲧⲉⲛⲟⲩ ⲥⲧⲁⲧⲉ.",
	"error.protectedObject":
		"ⲟⲃϫⲉⲕⲧ ⲕⲩⲣⲣⲉⲛⲧⲗⲓ ϧⲉⲛ ⲩⲥⲉ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲁϥϣⲓⲃϯ ⲓⲉ ⲉⲧⲁⲩⲱⲗⲓ.",
	"error.entityNotFound": "ⲣⲉⲕⲩⲉⲥⲧⲉⲇ ⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ϥⲟⲩⲛⲇ.",
	"error.unsupportedMediaType": "ⲉⲧⲁⲩⲥⲱⲧⲡ ⲫⲁⲓⲗ ⲧⲩⲡⲟⲥ ⲡⲉ ⲁⲛ ⲥⲩⲡⲡⲟⲣⲧⲉⲇ.",
	"error.invalidResourceSource": "ⲓⲙⲁⲅⲉ ⲃⲟⲗ ⲡⲉ ⲓⲛⲃⲁⲗⲓⲇ.",
	"error.unsafeResourceSource": "ⲓⲙⲁⲅⲉ ⲃⲟⲗ ⲛⲉ ⲣⲉϫⲉⲕⲧⲉⲇ ⲉⲑⲃⲉ ⲥⲉⲕⲩⲣⲓⲧⲓ ⲣⲉⲁⲥⲟⲛⲥ.",
	"error.ruleSetInvalid":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"error.fileNameInvalid": "ⲡⲓⲣⲁⲛ ⲛ̀ⲫⲁⲓⲗ ⲡⲉ ⲓⲛⲃⲁⲗⲓⲇ.",
	"error.savedDataUnreadable": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲇⲁⲧⲁ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.savedDataInvalidJson": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲇⲁⲧⲁ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"error.savedObjectInvalid":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"error.savedObjectUnsupportedVersion":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲟⲩⲉⲣⲥⲓⲟⲛ ⲡⲉ ⲁⲛ ⲥⲩⲡⲡⲟⲣⲧⲉⲇ.",
	"error.savedObjectEncodingFailed":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ'ⲥ encoding ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.savedObjectProcessingFailed":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲡⲣⲟⲕⲉⲥⲥⲉⲇ.",
	"error.objectStoreMissing": "ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ϥⲟⲩⲛⲇ.",
	"error.objectStoreUnreadable": "ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.objectStoreInvalidJson":
		"ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"error.objectStoreInvalid":
		"ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"error.objectStoreUnsupportedVersion":
		"ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲟⲩⲉⲣⲥⲓⲟⲛ ⲡⲉ ⲁⲛ ⲥⲩⲡⲡⲟⲣⲧⲉⲇ.",
	"error.objectStoreEncodingFailed":
		"ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ encoding ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.objectStoreProcessingFailed":
		"ⲡⲓⲥⲧⲟⲣ ⲛ̀ⲛⲓⲟⲃϫⲉⲕⲧ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲡⲣⲟⲕⲉⲥⲥⲉⲇ.",
	"error.newFileMissing": "ⲙ̀ⲃⲉⲣⲓ ⲫⲁⲓⲗ ⲡⲉ ⲉⲧⲥⲱⲣⲉⲙ.",
	"error.incompleteWrite": "ⲁⲧⲙⲟⲕϩ ⲁⲣⲉϩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ.",
	"error.ruleSetStoreInvalidJson":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲥⲧⲟⲣⲉ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"error.ruleSetsUnreadable": "ⲉⲧⲁⲩⲁⲣⲉϩ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲱϣ.",
	"error.ruleSetStoreInvalid":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲥⲧⲟⲣⲉ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"errorBoundary.eyebrow": "ⲁⲡⲡⲗⲓⲕⲁⲧⲓⲟⲛ ⲥⲫⲁⲗⲙⲁ",
	"errorBoundary.title": "ⲓⲛⲧⲉⲣϥⲁⲕⲉ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲇⲓⲥⲡⲗⲁⲓⲉⲇ.",
	"errorBoundary.retry": "ⲉⲣⲡⲓⲣⲁ ⲛ̀ⲕⲉⲥⲟⲡ",

	"success.imported.game": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ “{name}” ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ.",
	"success.imported.template": "ⲧⲩⲡⲟⲥ “{name}” ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ.",
	"success.imported.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ “{name}” ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ.",
	"success.imported.library": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲓⲙⲡⲟⲣⲧ.",
	"success.recovered.game": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ “{name}” ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ.",
	"success.recovered.template": "ⲧⲩⲡⲟⲥ “{name}” ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ.",
	"success.recovered.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ “{name}” ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ.",
	"success.recovered.library": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ.",
	"success.restored.library": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ ⲉⲃⲟⲗ ϩⲓ ⲃⲁⲕⲁⲡ.",
	"success.repaired.game": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ “{name}” ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"success.repaired.template": "ⲧⲩⲡⲟⲥ “{name}” ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"success.repaired.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ “{name}” ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"success.repaired.library": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",

	"repairReport.title": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲁⲕⲕⲉⲡⲧⲉⲇ.",
			other: "{count} ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲁⲕⲕⲉⲡⲧⲉⲇ.",
		},
	},
	"repairReport.removedRuleSets": "ⲉⲧⲁⲩⲱⲗⲓ ⲛⲓⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"repairReport.removed.notAnObject":
		"ⲥⲧⲟⲣⲉⲇ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲉⲛⲧⲣⲓ ⲡⲉ ⲁⲛ ⲟⲩ ⲟⲃϫⲉⲕⲧ.",
	"repairReport.removed.repairFailed":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"repairReport.change.missingStatusDefinitionAdded":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ {ruleSetLabel}: ⲁⲩⲟⲩⲁϩ ⲉⲧⲥⲱⲣⲉⲙ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ ⲇⲉϥⲓⲛⲓⲧⲓⲟⲛ “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ {ruleSetLabel}: ⲉⲧⲁⲩⲱⲗⲓ ⲁⲧⲥⲟⲩⲱⲛϥ ϥⲓⲉⲗⲇⲥ ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"ⲟⲙⲁⲥ {index} ϧⲉⲛ {ruleSetLabel}: ⲉⲧⲁⲩⲱⲗⲓ ⲁⲧⲥⲟⲩⲱⲛϥ ϥⲓⲉⲗⲇⲥ ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"ⲣⲟⲗ {index} ϧⲉⲛ {ruleSetLabel}: ⲉⲧⲁⲩⲱⲗⲓ ⲁⲧⲥⲟⲩⲱⲛϥ ϥⲓⲉⲗⲇⲥ ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ {index} ϧⲉⲛ {ruleSetLabel}: ⲉⲧⲁⲩⲱⲗⲓ ⲁⲧⲥⲟⲩⲱⲛϥ ϥⲓⲉⲗⲇⲥ ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ {storedId}: ⲁϥϣⲓⲃϯ ⲕⲟⲗⲗⲓⲇⲓⲛⲅ ID ⲉ̀ “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"ⲣⲉⲡⲗⲁⲕⲉⲇ ⲉⲧⲥⲱⲣⲉⲙ ⲓⲉ ⲓⲛⲃⲁⲗⲓⲇ ruleSetsById ⲛⲉⲙ ⲟⲩ ⲥ̀ϣⲟⲩⲓⲧ ⲕⲟⲛⲧⲁⲓⲛⲉⲣ.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ: ⲉⲧⲁⲩⲱⲗⲓ ⲁⲧⲥⲟⲩⲱⲛϥ ϥⲓⲉⲗⲇⲥ ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"ⲓⲛⲥⲉⲣⲧⲉⲇ ⲟⲩ ⲉⲧⲥⲱⲣⲉⲙ ⲕⲩⲟⲧⲁⲧⲓⲟⲛ ⲙⲁⲣⲕ ϧⲉⲛ ⲡⲟⲥⲓⲧⲓⲟⲛ {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "ⲁⲩⲟⲩⲁϩ ⲟⲛⲉ ⲉⲧⲥⲱⲣⲉⲙ ⲕⲗⲟⲥⲓⲛⲅ ⲃⲣⲁⲕⲉ.",
			other: "ⲁⲩⲟⲩⲁϩ {count} ⲉⲧⲥⲱⲣⲉⲙ ⲕⲗⲟⲥⲓⲛⲅ ⲃⲣⲁⲕⲉⲥ.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "ⲁⲩⲟⲩⲁϩ ⲟⲛⲉ ⲉⲧⲥⲱⲣⲉⲙ ⲟⲡⲉⲛⲓⲛⲅ ⲃⲣⲁⲕⲉ.",
			other: "ⲁⲩⲟⲩⲁϩ {count} ⲉⲧⲥⲱⲣⲉⲙ ⲟⲡⲉⲛⲓⲛⲅ ⲃⲣⲁⲕⲉⲥ.",
		},
	},

	"game.menu.open": "ⲟⲩⲱⲛ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲙⲉⲛⲟⲩ",
	"game.menu.title": "ⲡⲓⲙⲉⲛⲟⲩ ⲛ̀ⲧⲉ ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ",
	"game.menu.actions": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲓⲉⲛⲉⲣⲅⲓⲁ",
	"game.menu.save": "ⲁⲣⲉϩ ⲡⲁⲓⲅⲛⲓⲟⲛ",
	"game.menu.saveAs": "ⲁⲣⲉϩ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲁⲥ",
	"game.menu.saveAsTemplate": "ⲁⲣⲉϩ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲁⲥ ⲧⲩⲡⲟⲥ",
	"game.menu.exit": "ⲉⲝⲓⲧ ⲡⲁⲓⲅⲛⲓⲟⲛ",
	"game.menu.manageEntities": "ⲙⲁⲛⲁⲅⲉ ⲛⲓⲟⲙⲁⲥ, ⲛⲓⲣⲟⲗ ⲛⲉⲙ ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.menu.randomizeRoles": "ⲁⲥⲥⲓⲅⲛ ⲛⲓⲣⲟⲗ ⲣⲁⲛⲇⲟⲙⲗⲓ",
	"game.menu.shufflePlayers": "Shuffle players", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "ⲛⲓⲣⲟⲗ ⲉ̀ ϣⲱⲡⲓ ⲉⲧⲁⲩⲟⲩⲟⲛϩϥ",
	"game.menu.showLog": "ⲟⲩⲟⲛϩ ⲗⲟⲅ",
	"game.menu.settings": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ",
	"game.currentGame": "ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲛ̀ⲧⲉⲛⲟⲩ",
	"game.unlockSeatOrder": "ⲩⲛⲗⲟⲕⲕ ⲥⲉⲁⲧⲓⲛⲅ ⲧⲁⲝⲓⲥ",
	"game.lockSeatOrder": "ⲗⲟⲕⲕ ⲥⲉⲁⲧⲓⲛⲅ ⲧⲁⲝⲓⲥ",
	"game.playerOverview": "ⲟⲩⲥⲩⲛⲟⲯⲓⲥ ⲛ̀ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
	"game.seatOrder": "ⲥⲉⲁⲧⲓⲛⲅ ⲧⲁⲝⲓⲥ",
	"game.zoomControls": "ⲥⲉⲁⲧⲓⲛⲅ ⲕⲓⲣⲕⲗⲉ ⲍⲟⲟⲙ",
	"game.zoomOut": "Zoom ⲟⲩⲧ ⲛ̀ⲧⲉ ⲥⲉⲁⲧⲓⲛⲅ ⲕⲓⲣⲕⲗⲉ",
	"game.zoomIn": "Zoom ⲓⲛⲧⲟ ⲥⲉⲁⲧⲓⲛⲅ ⲕⲓⲣⲕⲗⲉ",
	"game.zoomLevel": "Zoom ⲗⲉⲃⲉⲗ: {percent} ⲡⲉⲣⲕⲉⲛⲧ",
	"game.showSeatCircle": "ⲟⲩⲟⲛϩ ⲥⲉⲁⲧⲓⲛⲅ ⲕⲓⲣⲕⲗⲉ",
	"game.showPlayerOverview": "ⲟⲩⲟⲛϩ ⲟⲩⲥⲩⲛⲟⲯⲓⲥ ⲛ̀ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
	"game.seatAccessible": "ⲙⲁⲛϩⲙⲟⲥ {seat}{marker}",
	"game.sourceAndTargetSuffix": ", ⲃⲟⲗ ⲛⲉⲙ ⲥⲧⲟⲭⲟⲥ",
	"game.sourceSuffix": ", ⲃⲟⲗ",
	"game.targetSuffix": ", ⲥⲧⲟⲭⲟⲥ",
	"game.deleteSeat": "ⲱⲗⲓ ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.addPlayerAfterSeat": "ⲟⲩⲁϩ ⲡⲁⲓⲕⲧⲏⲥ ⲁϥⲧⲉⲣ ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.flow": "ⲡⲁⲓⲅⲛⲓⲟⲛ ϥⲗⲟⲟⲩ",
	"game.showRoles": "ⲟⲩⲟⲛϩ ⲛ̀ⲛⲓⲣⲟⲗ",
	"game.nightList": "ⲡⲓⲗⲓⲥⲧⲁ ⲛ̀ⲧⲉ ⲡⲓⲉϫⲱⲣϩ",
	"game.seat": "ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.details": "ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ",
	"game.actionsForSeat": "ⲛⲓⲉⲛⲉⲣⲅⲓⲁ ⲉⲑⲃⲉ ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.deleteSelectedSeat": "ⲱⲗⲓ ⲉⲧⲁⲩⲥⲱⲧⲡ ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.addPlayerAfterSelectedSeat":
		"ⲟⲩⲁϩ ⲡⲁⲓⲕⲧⲏⲥ ⲁϥⲧⲉⲣ ⲉⲧⲁⲩⲥⲱⲧⲡ ⲙⲁⲛϩⲙⲟⲥ {seat}",
	"game.restoreSplitView": "ⲧⲟⲩⲛⲟⲥ ⲥⲡⲗⲓⲧ ⲃⲓⲉⲟⲩ",
	"game.showDetailsFullscreen": "ⲟⲩⲟⲛϩ ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ ϧⲉⲛ ϥⲩⲗⲗ ⲥⲕⲣⲓⲛ",
	"game.manualSeat": "ⲡⲓⲛⲟⲩⲙⲉⲣⲟⲥ ⲛ̀ⲧⲉ ⲡⲓⲙⲁⲛϩⲙⲟⲥ",
	"game.selectSeat": "ⲥⲱⲧⲡ ⲙ̀ⲡⲓⲙⲁⲛϩⲙⲟⲥ",
	"game.lifeState": "ⲱⲛϧ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.life.alive": "ⲟⲛϧ",
	"game.life.deadVoteAvailable": "ⲙⲱⲟⲩⲧ – ⲯⲏⲫⲟⲥ ⲙⲁⲩ",
	"game.life.deadVoteSpent": "ⲙⲱⲟⲩⲧ – ⲯⲏⲫⲟⲥ ⲁϥϣⲉ",
	"game.life.doubleDeadVoteAvailable": "ⲇⲟⲩⲃⲗⲉ ⲙⲱⲟⲩⲧ – ⲯⲏⲫⲟⲥ ⲙⲁⲩ",
	"game.life.doubleDeadVoteSpent": "ⲇⲟⲩⲃⲗⲉ ⲙⲱⲟⲩⲧ – ⲯⲏⲫⲟⲥ ⲁϥϣⲉ",
	"game.life.aliveShort": "ⲟⲛϧ",
	"game.life.deadVoteAvailableShort": "ⲙⲱⲟⲩⲧ · ⲯⲏⲫⲟⲥ ⲙⲁⲩ",
	"game.life.deadVoteSpentShort": "ⲙⲱⲟⲩⲧ · ⲯⲏⲫⲟⲥ ⲁϥϣⲉ",
	"game.life.doubleDeadVoteAvailableShort": "ⲇⲟⲩⲃⲗⲉ ⲙⲱⲟⲩⲧ · ⲯⲏⲫⲟⲥ ⲙⲁⲩ",
	"game.life.doubleDeadVoteSpentShort": "ⲇⲟⲩⲃⲗⲉ ⲙⲱⲟⲩⲧ · ⲯⲏⲫⲟⲥ ⲁϥϣⲉ",
	"game.noRole": "ⲙ̀ⲙⲟⲛ ⲣⲟⲗ",
	"game.team": "ⲟⲙⲁⲥ",
	"game.rolesWithoutTeam": "ⲁϭⲛⲓ ⲟⲙⲁⲥ",
	"game.role.actual": "ⲡⲓⲣⲟⲗ ⲙ̀ⲙⲏⲓ",
	"game.role.shown": "ⲡⲓⲣⲟⲗ ⲉⲧⲁⲩⲟⲩⲟⲛϩϥ",
	"game.role.night": "ⲡⲓⲣⲟⲗ ⲛ̀ⲧⲉ ⲡⲓⲉϫⲱⲣϩ",
	"game.role.claimed": "ⲕⲗⲁⲓⲙⲉⲇ ⲣⲟⲗ",
	"game.statuses": "ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.status": "ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.statusDuration": "ⲉϫⲱⲣϩ {from}–{until}",
	"game.openEnded": "ⲟⲩⲱⲛ",
	"game.newStatus": "ⲙ̀ⲃⲉⲣⲓ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.deletePlayer": "ⲱⲗⲓ ⲡⲁⲓⲕⲧⲏⲥ",
	"game.player": "ⲡⲁⲓⲕⲧⲏⲥ",
	"game.selectPlayer": "ⲥⲱⲧⲡ ⲡⲁⲓⲕⲧⲏⲥ …",
	"game.addPlayer": "+ ⲡⲁⲓⲕⲧⲏⲥ",
	"game.deleteEmptySeat": "ⲱⲗⲓ ⲥ̀ϣⲟⲩⲓⲧ ⲙⲁⲛϩⲙⲟⲥ",
	"game.emptySeat": "ⲫⲁⲓ ⲙⲁⲛϩⲙⲟⲥ ⲡⲉ ⲥ̀ϣⲟⲩⲓⲧ.",
	"game.selectSeatPrompt": "ⲥⲱⲧⲡ ⲟⲩ ⲙⲁⲛϩⲙⲟⲥ.",
	"game.playerWithName": "ⲡⲁⲓⲕⲧⲏⲥ: {name}",
	"game.deleteQuestion": "ⲱⲗⲓ?",
	"game.newSeatAfter": "ⲙ̀ⲃⲉⲣⲓ ⲙⲁⲛϩⲙⲟⲥ ⲁϥⲧⲉⲣ",
	"game.addQuestion": "ⲟⲩⲁϩ?",
	"game.seatActionCancel": "ⲃⲱⲗ ⲉⲃⲟⲗ",
	"game.unsavedTitle": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲁⲛ ⲉⲧⲁⲩⲁⲣⲉϩ ⲓⲉⲧ.",
	"game.saveAndExit": "ⲁⲣⲉϩ ⲛⲉⲙ ⲉⲝⲓⲧ ⲡⲁⲓⲅⲛⲓⲟⲛ",
	"game.exitWithoutSaving": "ⲉⲝⲓⲧ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲁϭⲛⲓ ⲉⲩⲁⲣⲉϩ",
	"game.saveFailedTitle": "ⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"game.targetExists": "ⲟⲩ ⲫⲁⲓⲗ ⲛⲉⲙ ⲫⲁⲓ ⲣⲁⲛ ⲁⲗⲣⲉⲁⲇⲓ ⲉⲝⲓⲥⲧⲥ.",
	"game.saveRecoveryQuestion":
		"ⲟⲩϩⲁⲧ ⲛⲁ ⲓⲟⲩ ⲗⲓⲕⲉ ⲉ̀ ⲇⲟ ⲛⲉⲙ ϥⲁⲓⲗⲉⲇ ⲁⲣⲉϩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ?",
	"game.storageCommandInactive": "ⲡⲓⲕⲉⲗⲉⲩⲥⲙⲁ ⲛ̀ⲥⲧⲟⲣⲁϫ ⲡⲉ ⲙ̀ⲙⲟⲛ ⲗⲟⲛⲅⲉⲣ ⲉⲛⲉⲣⲅⲟⲥ.",
	"game.decideLater": "ⲇⲉⲕⲓⲇⲉ ⲙⲉⲛⲉⲛⲥⲁ",
	"game.setup": "ⲣⲩⲑⲙⲓⲥⲓⲥ",
	"game.nightNumber": "ⲉϫⲱⲣϩ {number}",
	"game.dayNumber": "ⲉϩⲟⲟⲩ {number}",
	"game.backToGame": "ⲉⲫⲁϩⲟⲩ ⲉ̀ ⲡⲁⲓⲅⲛⲓⲟⲛ",
	"game.log.title": "ⲗⲟⲅ",
	"game.log.empty": "ⲙ̀ⲙⲟⲛ ⲗⲟⲅ ⲉⲛⲧⲣⲓⲉⲥ ⲓⲉⲧ.",
	"game.log.timeAdvanced": "ⲭⲣⲟⲛⲟⲥ ⲁⲇⲃⲁⲛⲕⲉⲇ: {oldTime} → {newTime}.",
	"game.log.timeRewound": "ⲭⲣⲟⲛⲟⲥ ⲣⲉⲟⲩⲟⲩⲛⲇ: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"ⲱⲛϧ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ ⲛ̀ⲧⲉ {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "ⲁⲩⲭⲣⲱ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ {status} ⲉ̀ {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} ⲣⲟⲗ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉⲇ ⲣⲁⲛⲇⲟⲙⲗⲓ.",
			other: "{count} ⲛⲓⲣⲟⲗ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉⲇ ⲣⲁⲛⲇⲟⲙⲗⲓ.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} ⲉⲧⲁⲩⲥⲱⲧⲡ ⲣⲟⲗ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉⲇ ⲣⲁⲛⲇⲟⲙⲗⲓ.",
			other: "{count} ⲉⲧⲁⲩⲥⲱⲧⲡ ⲛⲓⲣⲟⲗ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉⲇ ⲣⲁⲛⲇⲟⲙⲗⲓ.",
		},
	},
	"game.log.seatMoved":
		"ⲁⲩⲕⲓⲙ ⲡⲁⲓⲕⲧⲏⲥ {playerName} ⲉⲃⲟⲗ ϩⲓ ⲙⲁⲛϩⲙⲟⲥ {fromSeat} ⲉ̀ ⲙⲁⲛϩⲙⲟⲥ {toSeat}.",
	"game.log.seatsSwapped": "ⲁⲩϣⲓⲃϯ ⲙⲁⲛϩⲙⲟⲥ {seatA} ⲛⲉⲙ ⲙⲁⲛϩⲙⲟⲥ {seatB}.",
	"game.log.playerAppended":
		"ⲡⲗⲁⲕⲉⲇ ⲡⲁⲓⲕⲧⲏⲥ {playerName} ϧⲉⲛ ⲙⲁⲛϩⲙⲟⲥ {toSeat}.",
	"game.log.playerInserted":
		"ⲓⲛⲥⲉⲣⲧⲉⲇ ⲡⲁⲓⲕⲧⲏⲥ {playerName} ϧⲉⲛ ⲙⲁⲛϩⲙⲟⲥ {toSeat}.",
	"game.log.playerRemoved":
		"ⲉⲧⲁⲩⲱⲗⲓ ⲡⲁⲓⲕⲧⲏⲥ {playerName} ⲉⲃⲟⲗ ϩⲓ ⲙⲁⲛϩⲙⲟⲥ {fromSeat}.",
	"game.log.seatOrderChanged": "ⲥⲉⲁⲧⲓⲛⲅ ⲧⲁⲝⲓⲥ ⲁϥϣⲓⲃϯ.",
	"game.roleReveal.navigation": "ⲣⲟⲗ ⲣⲉⲃⲉⲁⲗ",
	"game.roleReveal.prompt":
		"ⲟⲩⲟⲛϩ {player} (ⲙⲁⲛϩⲙⲟⲥ {seat}) ⲧϩⲉⲓⲣ ⲣⲟⲗ. ⲧⲁⲡ ⲉ̀ ⲣⲉⲃⲉⲁⲗ.",
	"game.overview.seat": "ⲙⲁⲛϩⲙⲟⲥ",
	"game.overview.role": "ⲣⲟⲗ",
	"game.sourceAndTarget": "ⲃⲟⲗ/ⲥⲧⲟⲭⲟⲥ",
	"game.source": "ⲡⲓⲃⲟⲗ",
	"game.target": "ⲥⲧⲟⲭⲟⲥ",
	"game.overview.playerAccessible": "{name}, ⲙⲁⲛϩⲙⲟⲥ {seat}{marker}",
	"game.overview.shownRole": "ⲉⲧⲁⲩⲟⲩⲟⲛϩϥ: {role}",
	"game.overview.nightRole": "ⲉϫⲱⲣϩ: {role}",
	"game.night.noActiveRoles": "ⲙ̀ⲙⲟⲛ ⲉϫⲱⲣϩ-ⲉⲛⲉⲣⲅⲟⲥ ⲛⲓⲣⲟⲗ ⲉⲑⲃⲉ ⲫⲁⲓ ⲉϫⲱⲣϩ.",
	"game.night.actionFor": "ⲉⲛⲉⲣⲅⲓⲁ ⲉⲑⲃⲉ {player}",
	"game.night.action": "ⲉⲛⲉⲣⲅⲓⲁ",
	"game.night.on": "ϩⲓϫⲉⲛ",
	"game.night.targetPlayer": "ⲡⲓⲡⲁⲓⲕⲧⲏⲥ ⲛ̀ⲥⲧⲟⲭⲟⲥ",
	"game.night.noEffect": "ⲉⲛⲉⲣⲅⲓⲁ ϩⲁⲇ ⲙ̀ⲙⲟⲛ ⲉϥϥⲉⲕⲧ.",
	"game.night.execute": "ⲁⲣⲓ",
	"game.night.kill": "ⲕⲓⲗⲗⲥ",
	"game.night.resurrect": "ⲣⲉⲥⲩⲣⲣⲉⲕⲧⲥ",
	"game.action.kill": "ϧⲱⲧⲉⲃ",
	"game.action.resurrect": "ⲧⲟⲩⲛⲟⲥ",
	"game.action.applyStatus": "ⲭⲣⲱ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.action.unknown": "ⲁⲧⲥⲟⲩⲱⲛϥ ⲉⲛⲉⲣⲅⲓⲁ (ⲓⲛⲧⲉⲣⲛⲁⲗ ⲕⲟⲇⲉ: {action})",
	"game.life.dead": "ⲙⲱⲟⲩⲧ",
	"game.warning.playerNotFound": "ⲡⲁⲓⲕⲧⲏⲥ “{playerId}” ⲇⲟⲉⲥ ⲁⲛ ⲉⲝⲓⲥⲧ.",
	"game.warning.statusNotFound": "ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ “{statusId}” ⲇⲟⲉⲥ ⲁⲛ ⲉⲝⲓⲥⲧ.",
	"game.warning.actorNotFound": "ⲡⲁⲓⲕⲧⲏⲥ “{playerId}” ⲇⲟⲉⲥ ⲁⲛ ⲉⲝⲓⲥⲧ.",
	"game.warning.targetNotFound":
		"ⲡⲓⲡⲁⲓⲕⲧⲏⲥ ⲛ̀ⲥⲧⲟⲭⲟⲥ “{playerId}” ⲇⲟⲉⲥ ⲁⲛ ⲉⲝⲓⲥⲧ.",
	"game.warning.actualRoleNotFound":
		"ⲙ̀ⲙⲟⲛ ⲡⲓⲣⲟⲗ ⲙ̀ⲙⲏⲓ ⲛⲉ ϥⲟⲩⲛⲇ ⲉⲑⲃⲉ ⲡⲁⲓⲕⲧⲏⲥ “{playerId}”.",
	"game.warning.abilityAmbiguous": "ⲁⲃⲓⲗⲓⲧⲓ ⲛ̀ⲧⲉ ⲣⲟⲗ “{roleName}” ⲡⲉ ⲁⲙⲃⲓⲅⲩⲟⲩⲥ.",
	"game.warning.statusAmbiguous": "ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ ⲉ̀ ⲭⲣⲱ ⲡⲉ ⲁⲙⲃⲓⲅⲩⲟⲩⲥ.",
	"game.warning.voteAlreadySpent": "ⲅϩⲟⲥⲧ ⲯⲏⲫⲟⲥ ϩⲁⲥ ⲁⲗⲣⲉⲁⲇⲓ ϣⲱⲡⲓ ⲁϥϣⲉ.",
	"game.warning.abilityNotAllowed":
		"ⲣⲟⲗ “{roleName}” ⲇⲟⲉⲥ ⲁⲛ ⲁⲗⲗⲟⲟⲩ ⲉⲛⲉⲣⲅⲓⲁ “{action}”.",
	"game.warning.statusNotAllowed":
		"ⲣⲟⲗ “{roleName}” ⲙⲁⲓ ⲁⲛ ⲭⲣⲱ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ “{statusId}”.",
	"game.statusEditor.title": "ⲉⲇⲓⲧ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.statusEditor.status": "ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"game.statusEditor.fromNight": "ⲉⲃⲟⲗ ϩⲓ ⲉϫⲱⲣϩ",
	"game.statusEditor.untilNight": "ⲩⲛⲧⲓⲗ ⲉϫⲱⲣϩ",
	"game.statusEditor.note": "ⲙⲉⲩⲓ",
	"game.playerName": "ⲡⲁⲓⲕⲧⲏⲥ ⲣⲁⲛ",
	"recovery.kind.game": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ",
	"recovery.kind.template": "ⲧⲩⲡⲟⲥ",
	"recovery.kind.ruleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"recovery.backupFile": "ⲫⲁⲓⲗ ⲛ̀ⲃⲁⲕⲁⲡ",
	"recovery.temporaryFile": "ⲧⲉⲙⲡⲟⲣⲁⲣⲓ ⲣⲉⲕⲟⲃⲉⲣⲓ ⲫⲁⲓⲗ",
	"recovery.incompleteSave": "ⲁⲧⲙⲟⲕϩ ⲁⲣⲉϩ ⲟⲡⲉⲣⲁⲧⲓⲟⲛ",
	"recovery.openCount": "({count} ⲟⲩⲱⲛ)",
	"recovery.orphanedFile":
		"ⲟⲩ {recoveryFile} ⲛⲉ ϥⲟⲩⲛⲇ, ⲃⲩⲧ ⲕⲟⲣⲣⲉⲥⲡⲟⲛⲇⲓⲛⲅ ⲫⲁⲓⲗ ⲉⲑⲃⲉ {kind} ⲡⲉ ⲉⲧⲥⲱⲣⲉⲙ.",
	"recovery.twoFiles":
		"ⲟⲩ ⲁⲡⲁⲥ ⲛⲉⲙ ⲟⲩ ⲡⲟⲧⲉⲛⲧⲓⲁⲗⲗⲓ ⲙ̀ⲃⲉⲣⲓ ⲫⲁⲓⲗ ⲛⲉ ϥⲟⲩⲛⲇ ⲉⲑⲃⲉ {kind} “{id}”.",
	"recovery.keepOld": "ⲁⲣⲉϩ ⲁⲡⲁⲥ ⲫⲁⲓⲗ",
	"recovery.keepNew": "ⲁⲣⲉϩ ⲙ̀ⲃⲉⲣⲓ ⲫⲁⲓⲗ",
	"recovery.keepBothFiles": "ⲁⲣⲉϩ ⲡⲓⲥ̀ⲛⲁⲩ ⲛⲓⲫⲁⲓⲗ",
	"recovery.exportBrokenFile": "ⲉⲝⲡⲟⲣⲧ ⲇⲁⲙⲁⲅⲉⲇ ⲫⲁⲓⲗ",
	"recovery.decideLater": "ⲇⲉⲕⲓⲇⲉ ⲙⲉⲛⲉⲛⲥⲁ",
	"recovery.invalidObjectTitle": "ⲓⲛⲃⲁⲗⲓⲇ ⲉⲧⲁⲩⲁⲣⲉϩ ⲟⲃϫⲉⲕⲧ ⲇⲉⲧⲉⲕⲧⲉⲇ",
	"recovery.affectedObject": "ⲁϥϥⲉⲕⲧⲉⲇ ⲟⲃϫⲉⲕⲧ ({kind}): “{reference}”",
	"recovery.file": "ⲫⲁⲓⲗ",
	"recovery.suggestedFileName": "ⲥⲩⲅⲅⲉⲥⲧⲉⲇ ⲡⲓⲣⲁⲛ ⲛ̀ⲫⲁⲓⲗ",
	"recovery.repairObject": "ⲧⲁⲗϭⲟ ⲟⲃϫⲉⲕⲧ",
	"recovery.repairFileName": "ⲧⲁⲗϭⲟ ⲡⲓⲣⲁⲛ ⲛ̀ⲫⲁⲓⲗ",
	"recovery.exportObject": "ⲉⲝⲡⲟⲣⲧ ⲟⲃϫⲉⲕⲧ",
	"recovery.deleteObject": "ⲱⲗⲓ ⲟⲃϫⲉⲕⲧ",
	"recovery.reason.invalidRuleSet":
		"ⲉⲧⲁⲩⲁⲣⲉϩ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ⲇⲟⲉⲥ ⲁⲛ ϩⲁⲃⲉ ⲟⲩ ⲃⲁⲗⲓⲇ ⲥⲧⲣⲩⲕⲧⲩⲣⲉ.",
	"recovery.reason.invalidFileName":
		"JSON ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ϥⲟⲗⲗⲟⲟⲩ ⲛⲁⲙⲓⲛⲅ ⲕⲟⲛⲃⲉⲛⲧⲓⲟⲛⲥ.",
	"recovery.reason.decodeFailed": "ⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ decodeⲇ.",
	"recovery.reason.invalidJson": "ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"recovery.reason.invalidTemplate": "JSON ⲡⲉ ⲁⲛ ⲟⲩ ⲃⲁⲗⲓⲇ ⲧⲩⲡⲟⲥ.",
	"recovery.reason.invalidGame": "JSON ⲡⲉ ⲁⲛ ⲟⲩ ⲃⲁⲗⲓⲇ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"recovery.rememberDecision":
		"ⲣⲉⲙⲉⲙⲃⲉⲣ ⲫⲁⲓ ⲇⲉⲕⲓⲥⲓⲟⲛ ⲛⲉⲙ ⲭⲣⲱ ⲓⲧ ⲉ̀ ⲧⲏⲣⲟⲩ ⲛⲓⲥⲫⲁⲗⲙⲁ ⲛ̀ⲧⲉ ⲥⲁⲙⲉ ⲧⲩⲡⲟⲥ",
	"recovery.library.missing": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ϥⲟⲩⲛⲇ.",
	"recovery.library.orphanedTemporary":
		"ⲟⲩ ⲧⲉⲙⲡⲟⲣⲁⲣⲓ ⲣⲉⲕⲟⲃⲉⲣⲓ ⲫⲁⲓⲗ ⲛⲉ ϥⲟⲩⲛⲇ, ⲃⲩⲧ ⲕⲟⲣⲣⲉⲥⲡⲟⲛⲇⲓⲛⲅ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲡⲉ ⲉⲧⲥⲱⲣⲉⲙ.",
	"recovery.library.orphanedBackup":
		"ⲟⲩ ⲫⲁⲓⲗ ⲛ̀ⲃⲁⲕⲁⲡ ⲛⲉ ϥⲟⲩⲛⲇ, ⲃⲩⲧ ⲕⲟⲣⲣⲉⲥⲡⲟⲛⲇⲓⲛⲅ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲡⲉ ⲉⲧⲥⲱⲣⲉⲙ.",
	"recovery.library.decodeFailed":
		"ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ decodeⲇ.",
	"recovery.library.invalidJson": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲫⲁⲓⲗ ⲇⲟⲉⲥ ⲁⲛ ⲕⲟⲛⲧⲁⲓⲛ ⲃⲁⲗⲓⲇ JSON.",
	"recovery.library.invalidRuleSet":
		"ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲕⲟⲛⲧⲁⲓⲛⲥ ⲟⲩ ⲓⲛⲃⲁⲗⲓⲇ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ.",
	"recovery.library.invalidDocument": "JSON ⲡⲉ ⲁⲛ ⲟⲩ ⲃⲁⲗⲓⲇ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ.",
	"recovery.library.title": "ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲱϣ",
	"recovery.library.restoreBackup": "ⲧⲟⲩⲛⲟⲥ ⲃⲁⲕⲁⲡ",
	"recovery.library.repair": "ⲧⲁⲗϭⲟ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"recovery.library.createEmpty": "ⲑⲁⲙⲓⲟ ⲙ̀ⲃⲉⲣⲓ ⲥ̀ϣⲟⲩⲓⲧ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"recovery.library.export": "ⲉⲝⲡⲟⲣⲧ ⲃⲓⲃⲗⲓⲟⲑⲏⲕⲏ",
	"rolesForShowing.title": "ⲛⲓⲣⲟⲗ ⲉ̀ ϣⲱⲡⲓ ⲉⲧⲁⲩⲟⲩⲟⲛϩϥ",
	"rolesForShowing.closePreview": "ϣⲑⲁⲙ ⲡⲣⲟⲃⲓⲟⲩ",
	"rolesForShowing.freeText": "ϥⲣⲉⲉ ⲥⲁϫⲓ",
	"rolesForShowing.roles": "ⲛⲓⲣⲟⲗ",
	"rolesForShowing.removeRole": "ⲱⲗⲓ {name}",
	"rolesForShowing.empty": "ⲙ̀ⲙⲟⲛ ⲛⲓⲣⲟⲗ ⲉⲧⲁⲩⲥⲱⲧⲡ ⲓⲉⲧ.",
	"rolesForShowing.addRole": "＋ ⲣⲟⲗ",
	"rolesForShowing.showSymbol": "ⲟⲩⲟⲛϩ ⲣⲟⲗ ⲥⲓⲙⲃⲟⲗ",
	"rolesForShowing.preview": "ⲡⲣⲟⲃⲓⲟⲩ",
	"rolesForShowing.addRoleTitle": "ⲟⲩⲁϩ ⲣⲟⲗ",
	"roleDistribution.title": "ⲁⲥⲥⲓⲅⲛ ⲛⲓⲣⲟⲗ ⲣⲁⲛⲇⲟⲙⲗⲓ",
	"roleDistribution.teamDistribution": "ⲟⲙⲁⲥ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲓⲟⲛ",
	"roleDistribution.roleSelection": "ⲣⲟⲗ ⲥⲉⲗⲉⲕⲧⲓⲟⲛ",
	"roleDistribution.type": "ⲣⲟⲗ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲓⲟⲛ ⲙⲉⲧϩⲟⲇ",
	"roleDistribution.random.title": "ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉ ⲣⲁⲛⲇⲟⲙ ⲛⲓⲣⲟⲗ ⲣⲁⲛⲇⲟⲙⲗⲓ",
	"roleDistribution.random.detail": "ⲥⲱⲟⲩϩ ⲟⲙⲁⲥ ⲥⲓⲍⲉⲥ ⲛⲉⲙ ⲇⲣⲁⲟⲩ ⲛⲓⲣⲟⲗ",
	"roleDistribution.selected.title": "ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉ ⲉⲧⲁⲩⲥⲱⲧⲡ ⲛⲓⲣⲟⲗ ⲣⲁⲛⲇⲟⲙⲗⲓ",
	"roleDistribution.selected.detail":
		"ⲥⲱⲧⲡ ⲥⲡⲉⲕⲓϥⲓⲕ ⲛⲓⲣⲟⲗ ⲛⲉⲙ ⲁⲥⲥⲓⲅⲛ ⲧϩⲉⲙ ⲣⲁⲛⲇⲟⲙⲗⲓ",
	"roleDistribution.manual.title": "ⲁⲥⲥⲓⲅⲛ ⲛⲓⲣⲟⲗ ⲙⲁⲛⲩⲁⲗⲗⲓ",
	"roleDistribution.manual.detail": "ⲁⲥⲥⲓⲅⲛ ⲛⲓⲣⲟⲗ ⲙⲉⲛⲉⲛⲥⲁ ϩⲓϫⲉⲛ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲥⲕⲣⲓⲛ",
	"roleDistribution.overwriteRunning":
		"ⲡⲁⲓⲅⲛⲓⲟⲛ ⲡⲉ ⲁⲗⲣⲉⲁⲇⲓ ⲣⲩⲛⲛⲓⲛⲅ. ⲉⲝⲓⲥⲧⲓⲛⲅ ⲁⲕⲧⲩⲁⲗ, ⲉⲧⲁⲩⲟⲩⲟⲛϩϥ ⲛⲉⲙ ⲉϫⲱⲣϩ ⲛⲓⲣⲟⲗ ⲛⲁ ϣⲱⲡⲓ ⲟⲃⲉⲣⲟⲩⲣⲓⲧⲧⲉⲛ.",
	"roleDistribution.overwriteAssigned":
		"ⲛⲓⲣⲟⲗ ⲫⲏ ϩⲁⲃⲉ ⲁⲗⲣⲉⲁⲇⲓ ϣⲱⲡⲓ ⲁⲥⲥⲓⲅⲛⲉⲇ ⲛⲁ ϣⲱⲡⲓ ⲟⲃⲉⲣⲟⲩⲣⲓⲧⲧⲉⲛ.",
	"roleDistribution.redistribute": "ⲣⲉⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉ ⲛⲓⲣⲟⲗ",
	"roleDistribution.uniqueRoleMultiple": "ⲩⲛⲓⲕⲩⲉ ⲣⲟⲗ ⲉⲧⲁⲩⲥⲱⲧⲡ ⲉ̀ⲙⲁϣⲱ ⲧϩⲁⲛ ⲟⲛⲕⲉ",
	"roleDistribution.decrease": "ⲇⲉⲕⲣⲉⲁⲥⲉ {name}",
	"roleDistribution.count": "ⲧⲏⲡⲓ ⲉⲑⲃⲉ {name}",
	"roleDistribution.increase": "ⲓⲛⲕⲣⲉⲁⲥⲉ {name}",
	"roleDistribution.freePlayers": "ⲩⲛⲁⲥⲥⲓⲅⲛⲉⲇ ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
	"roleDistribution.distribute": "ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉ ⲛⲓⲣⲟⲗ",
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
	"scenarioEditor.objectType": "ⲡⲓⲧⲩⲡⲟⲥ ⲛ̀ⲧⲉ ⲡⲓⲟⲃϫⲉⲕⲧ",
	"scenarioEditor.teams": "ⲛⲓⲟⲙⲁⲥ",
	"scenarioEditor.roles": "ⲛⲓⲣⲟⲗ",
	"scenarioEditor.players": "ⲛⲓⲡⲁⲓⲕⲧⲏⲥ",
	"scenarioEditor.statuses": "ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"scenarioEditor.readingDetails": "ⲉⲩⲱϣ ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ …",
	"scenarioEditor.create": "＋ ⲑⲁⲙⲓⲟ",
	"scenarioEditor.new.teams": "ⲙ̀ⲃⲉⲣⲓ ⲟⲙⲁⲥ",
	"scenarioEditor.new.roles": "ⲙ̀ⲃⲉⲣⲓ ⲣⲟⲗ",
	"scenarioEditor.new.players": "ⲙ̀ⲃⲉⲣⲓ ⲡⲁⲓⲕⲧⲏⲥ",
	"scenarioEditor.new.statuses": "ⲙ̀ⲃⲉⲣⲓ ⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"scenarioEditor.saveChange": "ⲁⲣⲉϩ ϣⲉⲃⲓⲱ",
	"scenarioEditor.saveAsNewRuleSet": "ⲁⲣⲉϩ ϣⲉⲃⲓⲱ ⲁⲥ ⲟⲩ ⲙ̀ⲃⲉⲣⲓ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarioEditor.saveAsNewTemplate": "ⲁⲣⲉϩ ϣⲉⲃⲓⲱ ⲁⲥ ⲟⲩ ⲙ̀ⲃⲉⲣⲓ ⲧⲩⲡⲟⲥ",
	"scenarioEditor.newGameWithRuleSet": "ⲙ̀ⲃⲉⲣⲓ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉⲙ ⲫⲁⲓ ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ",
	"scenarioEditor.newGameFromTemplate": "ⲙ̀ⲃⲉⲣⲓ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲃⲟⲗ ϩⲓ ⲫⲁⲓ ⲧⲩⲡⲟⲥ",
	"scenarioEditor.saveCopy": "ⲁⲣⲉϩ ⲁⲥ ⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ",
	"scenarioEditor.unsavedChanges": "ⲕϩⲁⲛⲅⲉⲥ ϩⲁⲃⲉ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ ⲓⲉⲧ.",
	"scenarioEditor.unsavedRuleSet": "ⲥⲱⲟⲩϩ ⲛ̀ⲕⲁⲛⲱⲛ ϩⲁⲥ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ ⲓⲉⲧ.",
	"scenarioEditor.unsavedTemplate": "ⲧⲩⲡⲟⲥ ϩⲁⲥ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ ⲓⲉⲧ.",
	"scenarioEditor.saveAndContinue": "Save & continue", // This value isn't accurate translated, yet.
	"scenarioEditor.continueWithoutSaving": "Continue without saving", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "ⲁⲣⲉϩ ⲛⲉⲙ ⲉⲝⲓⲧ",
	"scenarioEditor.exitWithoutSaving": "ⲉⲝⲓⲧ ⲁϭⲛⲓ ⲉⲩⲁⲣⲉϩ",
	"scenarioEditor.editDetails": "ⲉⲇⲓⲧ ⲗⲉⲡⲧⲟⲙⲉⲣⲓⲁ",
	"scenarioEditor.closeDetails": "ϣⲑⲁⲙ ⲇⲉⲧⲁⲓⲗ ⲃⲓⲉⲟⲩ",
	"scenarioEditor.displayName": "ⲇⲓⲥⲡⲗⲁⲓ ⲣⲁⲛ ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "ⲟⲙⲁⲥ ⲧⲁⲝⲓⲥ",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration":
		"ⲇⲉϥⲁⲩⲗⲧ ⲇⲩⲣⲁⲧⲓⲟⲛ ϧⲉⲛ ⲛⲓⲅϩⲧⲥ (0 = ⲓⲛϥⲓⲛⲓⲧⲉ)",
	"scenarioEditor.team": "ⲟⲙⲁⲥ",
	"scenarioEditor.firstNightOrder": "ⲧⲁⲝⲓⲥ ϩⲓϫⲉⲛ ⲡⲓϩⲟⲩⲓⲧ ⲛ̀ⲉϫⲱⲣϩ",
	"scenarioEditor.otherNightOrder": "ⲧⲁⲝⲓⲥ ⲉⲃⲟⲗ ϩⲓ ⲡⲓⲙⲁϩⲃ ⲛ̀ⲉϫⲱⲣϩ",
	"scenarioEditor.unique": "ⲩⲛⲓⲕⲩⲉ?",
	"scenarioEditor.activeAbilities": "ⲉⲛⲉⲣⲅⲟⲥ ⲁⲃⲓⲗⲓⲧⲓⲉⲥ",
	"scenarioEditor.canKill": "ⲟⲩⲟⲛϣϫⲟⲙ ϧⲱⲧⲉⲃ",
	"scenarioEditor.canResurrect": "ⲟⲩⲟⲛϣϫⲟⲙ ⲧⲟⲩⲛⲟⲥ",
	"scenarioEditor.canApplyStatuses": "ⲟⲩⲟⲛϣϫⲟⲙ ⲭⲣⲱ ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ",
	"scenarioEditor.noStatuses": "ⲙ̀ⲙⲟⲛ ⲛⲓⲕⲁⲧⲁⲥⲧⲁⲥⲓⲥ ϩⲁⲃⲉ ϣⲱⲡⲓ ⲇⲉϥⲓⲛⲉⲇ ⲓⲉⲧ.",
	"scenarioEditor.unicodeSymbol": "Unicode ⲥⲓⲙⲃⲟⲗ",
	"scenarioEditor.unicodePreview": "Unicode ⲡⲣⲟⲃⲓⲟⲩ",
	"scenarioEditor.useColor": "ⲩⲥⲉ ⲭⲣⲱⲙⲁ",
	"scenarioEditor.editColor": "ⲉⲇⲓⲧ ⲭⲣⲱⲙⲁ",
	"scenarioEditor.colorPickerTitle": "ⲕϩⲟⲟⲥⲉ ⲭⲣⲱⲙⲁ",
	"scenarioEditor.colorCode": "RGB ϩⲉⲝ ⲕⲟⲇⲉ",
	"scenarioEditor.colorPreview": "ⲭⲣⲱⲙⲁ ⲡⲣⲟⲃⲓⲟⲩ",
	"scenarioEditor.apply": "ⲭⲣⲱ",
	"scenarioEditor.deleteQuestion": "ⲣⲉⲁⲗⲗⲓ ⲱⲗⲓ “{name}”?",
	"scenarioEditor.workingCopy": "ⲁⲛⲧⲓⲅⲣⲁⲫⲟⲛ ⲛ̀ⲉⲣⲅⲁⲥⲓⲁ",
	"app.closeError": "ϣⲑⲁⲙ ⲥⲫⲁⲗⲙⲁ ⲁⲅⲅⲉⲗⲙⲁ",
	"app.exited": "ⲁⲡⲡ ϩⲁⲥ ⲉⲝⲓⲧⲉⲇ.",
	"app.restart": "ⲣⲉⲥⲧⲁⲣⲧ ⲁⲡⲡ",
	"appError.checkFiles": "ⲛⲓⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲕϩⲉⲕⲕⲉⲇ.",
	"appError.settingsUpdate": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲁϥϣⲓⲃϯ.",
	"appError.settingsOpen": "ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲟⲡⲉⲛⲉⲇ.",
	"appError.continueLastGame": "ⲗⲁⲥⲧ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲕⲟⲛⲧⲓⲛⲩⲉⲇ.",
	"appError.continueGame": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲕⲟⲛⲧⲓⲛⲩⲉⲇ.",
	"appError.openPreparedGame": "ⲡⲣⲉⲡⲁⲣⲉⲇ ⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲟⲡⲉⲛⲉⲇ.",
	"appError.restoreOldFile": "ⲁⲡⲁⲥ ⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲧⲟⲩⲛⲟⲥϥ.",
	"appError.retryStorageCommand": "ⲡⲓⲕⲉⲗⲉⲩⲥⲙⲁ ⲛ̀ⲥⲧⲟⲣⲁϫ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲣⲉⲧⲣⲓⲉⲇ.",
	"appError.finishStorageCommand":
		"ⲡⲓⲕⲉⲗⲉⲩⲥⲙⲁ ⲛ̀ⲥⲧⲟⲣⲁϫ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲕⲟⲙⲡⲗⲉⲧⲉⲇ.",
	"appError.continueStorageCommand":
		"ⲡⲓⲕⲉⲗⲉⲩⲥⲙⲁ ⲛ̀ⲥⲧⲟⲣⲁϫ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲕⲟⲛⲧⲓⲛⲩⲉⲇ.",
	"appError.saveGamesUnavailable":
		"ⲛⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲉⲧⲁⲩⲁⲣⲉϩ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"appError.saveTemplatesUnavailable": "ⲛⲓⲧⲩⲡⲟⲥ ⲙ̀ⲙⲟⲛ ϣϫⲟⲙ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"appError.changeSeatOrder": "ⲥⲉⲁⲧⲓⲛⲅ ⲧⲁⲝⲓⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲁϥϣⲓⲃϯ.",
	"appError.savePlayer": "ⲡⲁⲓⲕⲧⲏⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲁⲣⲉϩ.",
	"appError.deleteEmptySeat": "ⲥ̀ϣⲟⲩⲓⲧ ⲙⲁⲛϩⲙⲟⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲱⲗⲓ.",
	"appError.deletePlayer": "ⲡⲁⲓⲕⲧⲏⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲱⲗⲓ.",
	"appError.advanceTime":
		"ⲡⲓⲭⲣⲟⲛⲟⲥ ⲛ̀ⲧⲉ ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲁⲇⲃⲁⲛⲕⲉⲇ.",
	"appError.rewindTime":
		"ⲡⲓⲭⲣⲟⲛⲟⲥ ⲛ̀ⲧⲉ ⲡⲓⲡⲁⲓⲅⲛⲓⲟⲛ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲣⲉⲟⲩⲟⲩⲛⲇ.",
	"appError.applyGameChanges": "ⲡⲁⲓⲅⲛⲓⲟⲛ ⲕϩⲁⲛⲅⲉⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲁⲩⲭⲣⲱ.",
	"appError.distributeRoles": "ⲛⲓⲣⲟⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲇⲓⲥⲧⲣⲓⲃⲩⲧⲉⲇ.",
	"startup.initializeFiles": "ⲁⲡⲡ ⲛⲓⲫⲁⲓⲗ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲓⲛⲓⲧⲓⲁⲗⲓⲍⲉⲇ.",
	"startup.repairFileNames":
		"ⲓⲛⲧⲉⲣⲛⲁⲗ ⲫⲁⲓⲗ ⲛⲁⲙⲉⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲉⲧⲁⲩⲧⲁⲗϭⲟϥ.",
	"startup.loadSettings":
		"ⲛⲓⲣⲩⲑⲙⲓⲥⲓⲥ ⲛⲉ ⲟⲩⲟⲛϣϫⲟⲙ ⲁⲛ ϣⲱⲡⲓ ⲗⲟⲁⲇⲉⲇ. ⲇⲉϥⲁⲩⲗⲧ ⲃⲁⲗⲩⲉⲥ ⲛⲁ ϣⲱⲡⲓ ⲩⲥⲉⲇ.",
	"startup.rootMissing": "HTML ⲉⲗⲉⲙⲉⲛⲧ ⲛⲉⲙ ID “root” ⲡⲉ ⲉⲧⲥⲱⲣⲉⲙ.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
