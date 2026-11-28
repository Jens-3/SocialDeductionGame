import type { GuiTranslationKey } from "./de";
import type { GuiTranslationMessage } from "./messages";

export const tamazightGuiMessages = {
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
	"common.back": "ⵓⵖⴰⵍ",
	"common.tutorial": "Tutorial",
	"common.cancel": "ⵙⴻⴼⵙⴻⵅ",
	"common.close": "ⵎⴷⴻⵍ",
	"common.later": "ⴰⵔ ⵜⵉⵛⴽⵉ",
	"common.import": "ⵙⵙⴻⴽⵛⴻⵎ",
	"common.export": "ⵙⵙⵓⴼⴼⴻⵖ",
	"common.share": "ⴱⴹⵓ",
	"common.rename": "ⴱⴻⴷⴷⴻⵍ ⵉⵙⴻⵎ",
	"common.duplicate": "ⵙⵏⵓⵍⴼⵓ ⴰⵏⵖⴰⵍ",
	"common.delete": "ⴽⴽⴻⵙ",
	"common.deletePermanently": "ⴽⴽⴻⵙ ⵉ ⵍⴻⴱⴷⴰ",
	"common.name": "ⵉⵙⴻⵎ",
	"common.unknown": "ⴰⵔⵓⵙⵙⵉⵏ",
	"common.detailsParenthetical": "(ⵜⴰⵍⵇⴰⵢⵜ)",
	"common.schemaVersion": "ⵍⵇⴻⵎ ⵏ ⵙⵛⵀⴻⵎⴰ",
	"common.actionsFor": "ⵜⵉⴳⴰⵡⵉⵏ ⵉ",
	"common.moreActionsFor": "ⵓⴳⴰⵔ ⵏ ⵜⵉⴳⴰⵡⵉⵏ ⵉ {name}",
	"common.cancelImport": "ⵙⴻⴼⵙⴻⵅ ⵙⵙⴻⴽⵛⴻⵎ",
	"common.tryRepair": "ⴻⵄⵔⴻⴹ ⵚⴻⴳⴳⴻⵎ",
	"common.keepBoth": "ⵃⵔⴻⵣ ⵙⵉⵏ",
	"common.restored": "ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ {index}",
	"common.ok": "ⵉⵀ",
	"common.next": "ⵓⴹⴼⵉⵔ",
	"common.save": "ⵙⴻⴽⵍⴻⵙ",
	"common.saving": "ⴰⵙⵙⴻⴽⵍⴻⵙ …",
	"common.select": "ⴼⵔⴻⵏ …",
	"common.overwrite": "ⴰⵔⵓ ⴼⴻⵍⵍ-ⴰⵙ",
	"common.retry": "ⴻⵄⵔⴻⴹ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵉⴹⴻⵏ",
	"common.yes": "ⵉⵀ",
	"common.no": "ⵓⵀⵓ",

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

	"home.eyebrow": "ⴰⵎⵙⴻⴷⴷⴰⵢ ⵏ ⵓⵔⴰⵔ",
	"home.mainMenu": "ⵓⵎⵓⵖ ⴰⴳⴻⵊⴷⴰⵏ",
	"home.continueGame": "ⴽⴻⵎⵎⴻⵍ ⵓⵔⴰⵔ",
	"home.latestSave": "ⵍⴰⵜⴻⵙⵜ ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ",
	"home.noCurrentGame": "ⵓⵀⵓ ⵏ ⵜⵓⵔⴰ ⵓⵔⴰⵔ ⵢⴻⵍⵍⴰ",
	"home.newGame": "ⵓⵔⴰⵔ ⴰⵎⴰⵢⵏⵓ",
	"home.loadGame": "ⵙⴰⵍⵉ ⵓⵔⴰⵔ",
	"home.manageScenarios": "ⵙⴻⴷⴷⴰⵢ ⵙⵛⴻⵏⴰⵔⵉⵓⵙ",
	"home.settings": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ",
	"home.exitApp": "ⴼⴼⴻⵖ ⵙⴻⴳ ⵓⵙⵏⴰⵙ",
	"home.exitQuestion": "ⴻⵅⵉⵜ ⴰⵒⵒ?",
	"home.exitConfirm": "ⴼⴼⴻⵖ",
	"home.exitAnyway": "ⴻⵅⵉⵜ ⴰⵏⵢⵡⴰⵢ",
	"home.activeWrites": {
		plural: {
			one: "{count} ⵙⴻⴽⵍⴻⵙ ⵜⴰⵎⵀⴻⵍⵜ ⴷ ⵙⵓⵍ ⵓⵔⵎⵉⴷ.",
			other: "{count} ⵙⴻⴽⵍⴻⵙ ⵓⵒⴻⵔⴰⵜⵉⵓⵏⵙ ⴷ ⵙⵓⵍ ⵓⵔⵎⵉⴷ.",
		},
	},

	"newGame.title": "ⵓⵔⴰⵔ ⴰⵎⴰⵢⵏⵓ",
	"newGame.startingPoint": "ⴰⵎⴽⴰⵏ ⵏ ⵜⴰⵣⵡⴰⵔⴰ",
	"newGame.useRuleSet": "ⵙⴻⵇⴷⴻⵛ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ({count})",
	"newGame.ruleSetDetail": "ⴼⵔⴻⵏ ⵢⴰⵏ ⴰⵎⵓⵔⴰⵔ ⴰⵎⴰⵢⵏⵓ ⴰⵎⴹⴰⵏ ⴷ ⵉⵙⴻⵎ",
	"newGame.useTemplate": "ⵙⴻⵇⴷⴻⵛ ⵜⴰⵍⵖⴰ ({count})",
	"newGame.templateDetail": "ⵙⴻⵇⴷⴻⵛ ⵢⴰⵏ ⵒⵔⴻⵒⴰⵔⴻⴷ ⵓⵔⴰⵔ ⴰⵙⴱⴰⴷⵓ",
	"newGame.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"newGame.template": "ⵜⴰⵍⵖⴰ",
	"newGame.noEntries": "ⵓⵀⵓ ⴻⵏⵜⵔⵉⴻⵙ ⵢⴻⵍⵍⴰ",
	"newGame.noRuleSets": "ⵓⵀⵓ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⴷ ⵢⴻⵍⵍⴰ.",
	"newGame.noTemplates": "ⵓⵀⵓ ⵜⵉⵍⵖⵉⵡⵉⵏ ⴷ ⵢⴻⵍⵍⴰ.",
	"newGame.playerCount": "ⴰⵎⴹⴰⵏ ⵏ ⵉⵎⵓⵔⴰⵔⴻⵏ",
	"newGame.gameName": "ⵉⵙⴻⵎ ⵏ ⵓⵔⴰⵔ",
	"newGame.generatedName": "ⴳⴻⵏⴻⵔⴰⵜⴻⴷ ⵙ ⵡⵓⴷⴻⵎ ⴰⵡⵓⵔⵎⴰⵏ",
	"newGame.prepare": "ⵙⴻⵡⵊⴻⴷ ⵓⵔⴰⵔ",
	"newGame.noRuleSetSelected": "ⵓⵀⵓ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ.",
	"newGame.noTemplateSelected": "ⵓⵀⵓ ⵜⴰⵍⵖⴰ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ.",

	"loadGame.title": "ⵙⴰⵍⵉ ⵓⵔⴰⵔ",
	"loadGame.search": "ⵏⴰⴷⵉ ⵉⵔⴰⵔⴻⵏ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ",
	"loadGame.reading": "ⵜⵉⵖⵔⵉ ⵉⵔⴰⵔⴻⵏ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ …",
	"loadGame.repairImportQuestion": "ⵚⴻⴳⴳⴻⵎ ⵙⵙⴻⴽⵛⴻⵎ ⴰⴼⴰⵢⵍⵓ?",
	"loadGame.alreadyExists": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ ⵢⴰⴽⴰⵏ ⴻⵅⵉⵙⵜⵙ",
	"loadGame.existingFile": "ⴻⵅⵉⵙⵜⵉⵏⴳ ⴰⴼⴰⵢⵍⵓ",
	"loadGame.importedFile": "ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ ⴰⴼⴰⵢⵍⵓ",
	"loadGame.overwriteExisting": "ⴰⵔⵓ ⴻⵅⵉⵙⵜⵉⵏⴳ ⴰⴼⴰⵢⵍⵓ",
	"loadGame.renameToAvailableName": "Rename to an available name",
	"loadGame.duplicateToAvailableName": "Duplicate under an available name",
	"loadGame.players": {
		plural: {
			one: "{count} ⴰⵎⵓⵔⴰⵔ",
			other: "{count} ⵉⵎⵓⵔⴰⵔⴻⵏ",
		},
	},
	"loadGame.loading": "ⴰⵙⴰⵍⵉ …",
	"loadGame.noMatches": "ⵓⵀⵓ ⵎⴰⵜⵛⵀⵉⵏⴳ ⵉⵔⴰⵔⴻⵏ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ ⴼⵓⵓⵏⴷ.",
	"loadGame.deleteQuestion": "ⵔⴻⴰⵍⵍⵢ ⴽⴽⴻⵙ “{name}”?",
	"loadGame.setup": "ⴰⵙⴱⴰⴷⵓ",
	"loadGame.night": "ⵉⴹ {number}",
	"loadGame.day": "ⴰⵙⵙ {number}",
	"loadGame.readError": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",

	"scenarios.title": "ⵙⴻⴷⴷⴰⵢ ⵙⵛⴻⵏⴰⵔⵉⵓⵙ",
	"scenarios.filter": "ⵙⵜⴻⵢ ⵙⵛⴻⵏⴰⵔⵉⵓⵙ",
	"scenarios.filter.all": "ⴰⴽⴽⵡ",
	"scenarios.filter.ruleSets": "ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarios.filter.templates": "ⵜⵉⵍⵖⵉⵡⵉⵏ",
	"scenarios.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarios.template": "ⵜⴰⵍⵖⴰ",
	"scenarios.reading": "ⵜⵉⵖⵔⵉ ⵙⵛⴻⵏⴰⵔⵉⵓⵙ …",
	"scenarios.empty": "ⵓⵀⵓ ⵙⵛⴻⵏⴰⵔⵉⵓⵙ ⵢⴻⵍⵍⴰ.",
	"scenarios.create": "ⵙⵏⵓⵍⴼⵓ",
	"scenarios.newRuleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarios.invalidRuleSet": "ⴰⵔⴰⵎⴻⵖⵜⵓ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarios.ruleSetVersion": "ⵍⵇⴻⵎ {version}",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} ⵜⵉⵔⵓⴱⴰⵄ", // Machine translation not verified; existing wording retained.
			other: "{count} ⵜⵉⵔⵓⴱⴰⵄ", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} ⵜⵉⵡⵓⵔⵉⵡⵉⵏ", // Machine translation not verified; existing wording retained.
			other: "{count} ⵜⵉⵡⵓⵔⵉⵡⵉⵏ", // Machine translation not verified; existing wording retained.
		},
	},
	"scenarios.templateMetadata": {
		plural: {
			one: "{count} ⴰⵎⴽⴰⵏ · {ruleSet}",
			other: "{count} ⵉⵎⵓⴽⴰⵏ · {ruleSet}",
		},
	},
	"scenarios.savedAt": "ⵙⴰⵠⴻⴷ: {date}",
	"scenarios.newWorkingCopy": "ⴰⵎⴰⵢⵏⵓ ⵢⴰⵏⵖⴰⵍ ⵏ ⵓⵎⴰⵀⵉⵍ",
	"scenarios.duplicated": "ⴷⵓⵒⵍⵉⵛⴰⵜⴻⴷ",
	"scenarios.detailsReading": "ⵜⵉⵖⵔⵉ ⵜⴰⵍⵇⴰⵢⵜ …",
	"scenarios.loadError": "ⵙⵛⴻⵏⴰⵔⵉⵓ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵍⵓⴰⴷⴻⴷ.",
	"scenarios.exportUnsupported": "ⵏ ⵜⵓⵔⴰ ⴰⵃⵔⴰⵣ ⴷⵓⴻⵙ ⵓⵔ ⵙⵓⵒⵒⵓⵔⵜ ⵙⵙⵓⴼⴼⴻⵖ.",
	"scenarios.exported": "“{name}” ⵢⴻⵜⵜⵓⵙⵙⵓⴼⴼⴻⵖ.",
	"scenarios.shared": "“{name}” ⵢⴻⵜⵜⵡⴰⴱⴹⴰ.",
	"scenarios.copySaved": "ⴰⵎⴰⵢⵏⵓ ⴰⵏⵖⴰⵍ ⵙⴰⵠⴻⴷ.",
	"scenarios.changesSaved": "ⵉⴱⴻⴷⴷⵉⵍⴻⵏ ⵙⴰⵠⴻⴷ.",
	"scenarios.justSaved": "ⵊⵓⵙⵜ ⵙⴰⵠⴻⴷ",
	"scenarios.detailExported": "ⵙⵛⴻⵏⴰⵔⵉⵓ ⵢⴻⵜⵜⵓⵙⵙⵓⴼⴼⴻⵖ.",
	"scenarios.detailShared": "ⵙⵛⴻⵏⴰⵔⵉⵓ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ.",
	"scenarios.deleted": "“{name}” ⴷⴻⵍⴻⵜⴻⴷ.",
	"scenarios.renamed": "ⵔⴻⵏⴰⵎⴻⴷ ⵖⴻⵔ “{name}”.",
	"scenarios.duplicatedMessage": "“{name}” ⴷⵓⵒⵍⵉⵛⴰⵜⴻⴷ.",
	"scenarios.restoredRestriction":
		"ⵢⴰⵏ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ ⵜⴰⵍⵖⴰ ⵉⵣⵎⴻⵔ ⴽⴰⵏ ⵉⵍⵉ ⴷⵓⵒⵍⵉⵛⴰⵜⴻⴷ ⵏⴻⵖ ⵢⴻⵜⵜⵓⵙⵙⵓⴼⴼⴻⵖ.",
	"scenarios.repairImportQuestion": "ⵚⴻⴳⴳⴻⵎ ⵙⵙⴻⴽⵛⴻⵎ ⴰⴼⴰⵢⵍⵓ?",
	"scenarios.ruleSetExists": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵢⴰⴽⴰⵏ ⴻⵅⵉⵙⵜⵙ",
	"scenarios.templateExists": "ⵜⴰⵍⵖⴰ ⵢⴰⴽⴰⵏ ⴻⵅⵉⵙⵜⵙ",
	"scenarios.existingObject": "ⴻⵅⵉⵙⵜⵉⵏⴳ ⵜⴰⵖⴰⵡⵙⴰ",
	"scenarios.importedObject": "ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ ⵜⴰⵖⴰⵡⵙⴰ",
	"scenarios.overwriteExisting": "ⴰⵔⵓ ⴻⵅⵉⵙⵜⵉⵏⴳ ⵜⴰⵖⴰⵡⵙⴰ",
	"scenarios.deleteQuestion": "ⵔⴻⴰⵍⵍⵢ ⴽⴽⴻⵙ “{name}”?",

	"settings.title": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ",
	"settings.general": "ⴰⵎⴰⵜⵓ",
	"settings.language": "ⵜⵓⵜⵍⴰⵢⵜ",
	"settings.language.system": "ⵜⵓⵜⵍⴰⵢⵜ ⵏ ⵓⵏⴰⴳⵔⴰⵡ",
	"settings.appearance": "ⴰⵙⴻⴽⵏⵓ",
	"settings.theme.system": "ⴰⵏⴰⴳⵔⴰⵡ",
	"settings.theme.light": "ⵜⴰⴼⴰⵜ",
	"settings.theme.dark": "ⵜⵉⵍⵍⴻⵙⵜ",
	"settings.duringGame": "ⴷⵓⵔⵉⵏⴳ ⵓⵔⴰⵔ",
	"settings.hideExpiredStatuses": "ⴼⴼⴻⵔ ⵢⴻⵎⵎⵓⵜ ⴰⴷⴷⴰⴷⴻⵏ",
	"settings.seatCircleNorthFirst": "Orient first seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleNorthLast": "Orient last seat at the top.", // This value isn't accurate translated, yet.
	"settings.seatCircleClockwise": "Clockwise", // This value isn't accurate translated, yet.
	"settings.seatCircleCounterClockwise": "Counterclockwise", // This value isn't accurate translated, yet.
	"settings.keepScreenAwake": "ⵃⵔⴻⵣ ⴰⴳⵔⴰⵡ ⴰⵡⴰⴽⴻ",
	"settings.hapticFeedback": "ⵀⴰⵒⵜⵉⵛ ⴼⴻⴻⴷⴱⴰⵛⴽ",
	"settings.autoRotate": "ⴰⵓⵜⵓ-ⵔⵓⵜⴰⵜⴻ",
	"settings.accessibility": "ⵜⴰⴷⵓⴽⵍⵉ ⵏ ⵓⵏⴻⴽⵛⵓⵎ",
	"settings.textSize": "ⵜⵉⴷⴷⵉ ⵏ ⵓⴹⵔⵉⵙ",
	"settings.textSize.small": "ⴰⵎⴻⵛⵟⵓⵃ",
	"settings.textSize.standard": "ⴰⵙⵍⵓⴳⴰⵏ",
	"settings.textSize.large": "ⴰⵎⵇⵇⵔⴰⵏ",
	"settings.reduceMotion": "ⵙⵉⵎⴻⵛⵟⵉ ⴰⵎⵓⵙⵙⵓ",
	"settings.data": "ⵉⵙⴻⴼⴽⴰ",
	"settings.createBackup": "ⵙⵏⵓⵍⴼⵓ ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ",
	"settings.exportLibrary": "ⵙⵙⵓⴼⴼⴻⵖ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"settings.shareBackup": "ⴱⴹⵓ ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ",
	"settings.shareLibrary": "ⵙⴻⵏⴷ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴰⵙⴻⵇⴷⴰⵛ ⴰⵏⵓⵜⵀⴻⵔ ⴰⵒⵒ",
	"settings.backupShared": "ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ.",
	"settings.restoreLibrary": "ⵔⵔ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"settings.replaceLibrary": "ⵔⴻⵒⵍⴰⵛⴻ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"settings.deleteAllData": "ⴽⴽⴻⵙ ⴰⴽⴽⵡ ⵉⵙⴻⴼⴽⴰ",
	"settings.about": "ⵖⴻⴼ",
	"settings.version": "ⵍⵇⴻⵎ",
	"settings.licenseSummaryDisclaimer":
		"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.", // This value isn't accurate translated, yet.
	"settings.viewLicense": "View license", // This value isn't accurate translated, yet.
	"settings.copyrightHolder": "Copyright holder", // This value isn't accurate translated, yet.
	"settings.feedback": "Feedback",
	"settings.softwareLicense": "Software license", // This value isn't accurate translated, yet.
	"settings.openSourceLicenses": "ⵓⵒⴻⵏ-ⵙⵓⵓⵔⵛⴻ ⵜⵓⵔⴰⴳⵉⵏ",
	"settings.thirdPartyLicensesDescription": "HTML / TXT",
	"settings.licenseNotice":
		"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.", // This value isn't accurate translated, yet.
	"settings.backupCreated": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ ⵢⴻⵜⵜⵓⵙⵏⵓⵍⴼⴰ.",
	"settings.restoreComplete": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ ⵛⵓⵎⵒⵍⴻⵜⴻⵍⵢ.",
	"settings.restoreDiscarded": {
		plural: {
			one: "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ. {count} ⴰⵔⴰⵎⴻⵖⵜⵓ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵉⵍⵍⴰ ⴷⵉⵙⵛⴰⵔⴷⴻⴷ.",
			other:
				"ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ. {count} ⴰⵔⴰⵎⴻⵖⵜⵓ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⵍⵍⴰⵏ ⴷⵉⵙⵛⴰⵔⴷⴻⴷ.",
		},
	},
	"settings.replaceQuestion": "ⵔⴻⵒⵍⴰⵛⴻ ⴻⵏⵜⵉⵔⴻ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ?",
	"settings.replaceDescription":
		"ⵏ ⵜⵓⵔⴰ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵔⴰⴷ ⵉⵍⵉ ⵔⴻⵒⵍⴰⵛⴻⴷ ⵙ “{fileName}”.",
	"settings.currentStorageVersion": "ⵏ ⵜⵓⵔⴰ storageVersion",
	"settings.importedStorageVersion": "ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ storageVersion",
	"settings.unknown": "ⴰⵔⵓⵙⵙⵉⵏ",
	"settings.validRuleSets": "ⴰⵎⴻⵖⵜⵓ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"settings.discardedRuleSets": "ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⵖⴻⵔ ⴷⵉⵙⵛⴰⵔⴷ",
	"settings.invalidRuleSetsDiscarded":
		"ⴰⵔⴰⵎⴻⵖⵜⵓ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⵔⴰⴷ ⵉⵍⵉ ⴷⵉⵙⵛⴰⵔⴷⴻⴷ: {ids}",
	"settings.importValidOnly": "ⵙⵙⴻⴽⵛⴻⵎ ⴰⵎⴻⵖⵜⵓ ⴽⴰⵏ",
	"settings.tryRepair": "ⴻⵄⵔⴻⴹ ⵚⴻⴳⴳⴻⵎ",
	"settings.saveFailedTitle": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ.",
	"settings.saveFailedQuestion": "ⵔⴰⴷ ⵢⵓⵓ ⵍⵉⴽⴻ ⵖⴻⵔ ⴻⵄⵔⴻⴹ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵉⴹⴻⵏ?",

	"error.unknown": "ⴰⵔⵓⵙⵙⵉⵏ ⵜⵓⵛⵛⴹⴰ.",
	"error.technicalDetails": "ⵜⴰⵍⵇⴰⵢⵜ ⵜⴰⵜⵉⴽⵏⵉⴽⵉⵜ",
	"error.technicalInline": "ⵜⴰⵍⵇⴰⵢⵜ ⵜⴰⵜⵉⴽⵏⵉⴽⵉⵜ: {details}",
	"error.details.copy": "ⴰⵏⵖⴰⵍ ⵜⴰⵍⵇⴰⵢⵜ",
	"error.details.copied": "ⵛⵓⵒⵉⴻⴷ",
	"error.details.source": "ⴰⵖⴱⴰⵍⵓ",
	"error.details.operation": "ⵜⴰⵎⵀⴻⵍⵜ",
	"error.details.subject": "ⵙⵓⴱⵊⴻⵛⵜ",
	"error.details.reason": "ⵜⴰⵖⵕⴰ",
	"error.details.diagnostic": "ⴰⵙⵍⴻⴹ",
	"error.details.type": "ⴰⵏⴰⵡ ⵏ ⵜⵓⵛⵛⴹⴰ",
	"error.details.message": "ⵉⵣⴻⵏ ⵏ ⵜⵓⵛⵛⴹⴰ",
	"error.details.cause": "ⵙⴻⴱⴱⴰ",
	"error.details.stack": "Stack trace",
	"error.unexpected":
		"ⵓⵏⴻⵅⵒⴻⵛⵜⴻⴷ ⴰⵒⵒⵍⵉⵛⴰⵜⵉⵓⵏ ⵜⵓⵛⵛⴹⴰ. ⵎⴰ ⵓⵍⴰⵛ ⴰⵖⵉⵍⵉⴼ ⵔⴻⵒⵓⵔⵜ ⴰⴷ ⵜⵓⵛⵛⴹⴰ.",
	"error.dataNotFound": "ⵙⴰⵠⴻⴷ ⵉⵙⴻⴼⴽⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴼⵓⵓⵏⴷ.",
	"error.dataUnreadable": "ⵙⴰⵠⴻⴷ ⵉⵙⴻⴼⴽⴰ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.storageUnavailable": "ⴰⵃⵔⴰⵣ ⴷ ⵛⵓⵔⵔⴻⵏⵜⵍⵢ ⵓⵔ ⵢⴻⵍⵍⴰ.",
	"error.diskFull": "ⴰⵃⵔⴰⵣ ⴷ ⵉⵛⵛⵓⵔ. ⵉⵍⴻⵍⵍⵉ ⵙⵓⵎⴻ ⴰⵎⴽⴰⵏ ⴷ ⴻⵄⵔⴻⴹ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵉⴹⴻⵏ.",
	"error.writeFailed": "ⵉⵙⴻⴼⴽⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ ⵙ ⵜⵖⴻⵍⵍⵉⵙⵜ.",
	"error.targetExists": "ⵉⵙⴻⴼⴽⴰ ⵢⴰⴽⴰⵏ ⴻⵅⵉⵙⵜⵙ ⴷⴻⴳ ⴰⵃⵔⴰⵣ ⴰⵏⵉⵛⴰⵏ.",
	"error.invalidFileReference": "ⴰⴼⴰⵢⵍⵓ ⴰⵎⵙⴻⵍⵖⵓ ⴷ ⴰⵔⴰⵎⴻⵖⵜⵓ.",
	"error.incompleteRecovery": "ⵜⵉⵔⵉⵔⵉⵜ ⵉⵙⴻⴼⴽⴰ ⴷ ⵓⵔ ⵓⵎⵎⵉⴷ.",
	"error.invalidJson": "ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"error.invalidDocument": "ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"error.unsupportedVersion": "ⴰⴼⴰⵢⵍⵓ ⵍⵇⴻⵎ ⴷ ⵓⵔ ⵙⵓⵒⵒⵓⵔⵜⴻⴷ.",
	"error.encodingFailed": "ⴰⴼⴰⵢⵍⵓ encoding ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.invalidObject": "ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⴷ ⴰⵔⴰⵎⴻⵖⵜⵓ.",
	"error.repairFailed": "ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"error.decisionExpired": "ⵔⴻⵇⵓⴻⵙⵜⴻⴷ ⵜⴰⵏⴹⴰ ⴷ ⵓⵀⵓ ⵍⵓⵏⴳⴻⵔ ⵓⵔⵎⵉⴷ.",
	"error.decisionRequired":
		"ⵢⴰⵏ ⵜⴰⵏⴹⴰ ⴷ ⵢⴻⵜⵜⵡⴰⵙⵔⴰ ⴷⴰⵜ ⴰⴷ ⵜⴰⵎⵀⴻⵍⵜ ⵉⵣⵎⴻⵔ ⵛⵓⵏⵜⵉⵏⵓⴻ.",
	"error.invalidDecision": "ⴰⴷ ⵜⴰⵏⴹⴰ ⴷ ⵓⵔ ⵢⴻⵍⵍⴰ ⵉ ⵏ ⵜⵓⵔⴰ ⵜⴰⵎⵀⴻⵍⵜ.",
	"error.wrongObjectKind":
		"ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴻⵅⵒⴻⵛⵜⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⴰⵏⴰⵡ.",
	"error.invalidValue": "ⵢⴰⵏ ⵉⵏⵒⵓⵜ ⴰⵣⴰⵍ ⴷ ⴰⵔⴰⵎⴻⵖⵜⵓ.",
	"error.preconditionNotMet":
		"ⵜⴰⵎⵀⴻⵍⵜ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵒⴻⵔⴼⵓⵔⵎⴻⴷ ⴷⴻⴳ ⵏ ⵜⵓⵔⴰ ⵙⵜⴰⵜⴻ.",
	"error.protectedObject":
		"ⵜⴰⵖⴰⵡⵙⴰ ⵛⵓⵔⵔⴻⵏⵜⵍⵢ ⴷⴻⴳ ⵙⴻⵇⴷⴻⵛ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ ⵏⴻⵖ ⴷⴻⵍⴻⵜⴻⴷ.",
	"error.entityNotFound": "ⵔⴻⵇⵓⴻⵙⵜⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴼⵓⵓⵏⴷ.",
	"error.unsupportedMediaType": "ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⴰⴼⴰⵢⵍⵓ ⴰⵏⴰⵡ ⴷ ⵓⵔ ⵙⵓⵒⵒⵓⵔⵜⴻⴷ.",
	"error.invalidResourceSource": "ⵜⵓⴳⵏⴰ ⴰⵖⴱⴰⵍⵓ ⴷ ⴰⵔⴰⵎⴻⵖⵜⵓ.",
	"error.unsafeResourceSource":
		"ⵜⵓⴳⵏⴰ ⴰⵖⴱⴰⵍⵓ ⵉⵍⵍⴰ ⵔⴻⵊⴻⵛⵜⴻⴷ ⵉ ⵙⴻⵛⵓⵔⵉⵜⵢ ⵔⴻⴰⵙⵓⵏⵙ.",
	"error.ruleSetInvalid":
		"ⵙⴰⵠⴻⴷ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"error.fileNameInvalid": "ⵉⵙⴻⵎ ⵏ ⵓⴼⴰⵢⵍⵓ ⴷ ⴰⵔⴰⵎⴻⵖⵜⵓ.",
	"error.savedDataUnreadable": "ⵙⴰⵠⴻⴷ ⵉⵙⴻⴼⴽⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.savedDataInvalidJson": "ⵙⴰⵠⴻⴷ ⵉⵙⴻⴼⴽⴰ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"error.savedObjectInvalid":
		"ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"error.savedObjectUnsupportedVersion": "ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⵍⵇⴻⵎ ⴷ ⵓⵔ ⵙⵓⵒⵒⵓⵔⵜⴻⴷ.",
	"error.savedObjectEncodingFailed":
		"ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ'ⵙ encoding ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.savedObjectProcessingFailed": "ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵒⵔⵓⵛⴻⵙⵙⴻⴷ.",
	"error.objectStoreMissing": "ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴼⵓⵓⵏⴷ.",
	"error.objectStoreUnreadable": "ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.objectStoreInvalidJson":
		"ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"error.objectStoreInvalid":
		"ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"error.objectStoreUnsupportedVersion":
		"ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⵍⵇⴻⵎ ⴷ ⵓⵔ ⵙⵓⵒⵒⵓⵔⵜⴻⴷ.",
	"error.objectStoreEncodingFailed":
		"ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ encoding ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.objectStoreProcessingFailed":
		"ⴰⵎⵎⴰⵙ ⵏ ⵜⵖⴰⵡⵙⵉⵡⵉⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵒⵔⵓⵛⴻⵙⵙⴻⴷ.",
	"error.newFileMissing": "ⴰⵎⴰⵢⵏⵓ ⴰⴼⴰⵢⵍⵓ ⴷ ⵉⵅⵚⵚⴰ.",
	"error.incompleteWrite": "ⵓⵔ ⵓⵎⵎⵉⴷ ⵙⴻⴽⵍⴻⵙ ⵜⴰⵎⵀⴻⵍⵜ.",
	"error.ruleSetStoreInvalidJson":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⴰⵎⵎⴰⵙ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"error.ruleSetsUnreadable": "ⵙⴰⵠⴻⴷ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵖⴻⵔ.",
	"error.ruleSetStoreInvalid":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⴰⵎⵎⴰⵙ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"errorBoundary.eyebrow": "ⴰⵒⵒⵍⵉⵛⴰⵜⵉⵓⵏ ⵜⵓⵛⵛⴹⴰ",
	"errorBoundary.title": "ⴰⴳⵔⵓⴷⴻⵎ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴷⵉⵙⵒⵍⴰⵢⴻⴷ.",
	"errorBoundary.retry": "ⴻⵄⵔⴻⴹ ⵜⵉⴽⴽⴻⵍⵜ ⵏⵉⴹⴻⵏ",

	"success.imported.game": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ “{name}” ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ.",
	"success.imported.template": "ⵜⴰⵍⵖⴰ “{name}” ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ.",
	"success.imported.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ “{name}” ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ.",
	"success.imported.library": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵓⵙⵙⴻⴽⵛⴻⵎ.",
	"success.recovered.game": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ “{name}” ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ.",
	"success.recovered.template": "ⵜⴰⵍⵖⴰ “{name}” ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ.",
	"success.recovered.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ “{name}” ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ.",
	"success.recovered.library": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ.",
	"success.restored.library": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ ⵙⴻⴳ ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ.",
	"success.repaired.game": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ “{name}” ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"success.repaired.template": "ⵜⴰⵍⵖⴰ “{name}” ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"success.repaired.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ “{name}” ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"success.repaired.library": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵔⴻⵒⴰⵉⵔⴻⴷ.",

	"repairReport.title": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵔⴻⵒⴰⵉⵔⴻⴷ",
	"repairReport.acceptedRuleSets": {
		plural: {
			one: "{count} ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵉⵍⵍⴰ ⵢⴻⵜⵜⵡⴰⵇⴱⴻⵍ.",
			other: "{count} ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ ⵍⵍⴰⵏ ⵢⴻⵜⵜⵡⴰⵇⴱⴻⵍ.",
		},
	},
	"repairReport.removedRuleSets": "ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⵜⵉⴳⵔⵓⵎⵎⵉⵡⵉⵏ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"repairReport.removed.notAnObject":
		"ⵙⵜⵓⵔⴻⴷ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⴻⵏⵜⵔⵢ ⴷ ⵓⵔ ⵢⴰⵏ ⵜⴰⵖⴰⵡⵙⴰ.",
	"repairReport.removed.repairFailed":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"repairReport.change.missingStatusDefinitionAdded":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ {ruleSetLabel}: ⵢⴻⵜⵜⵡⴰⵔⵏⴰ ⵉⵅⵚⵚⴰ ⴰⴷⴷⴰⴷ ⴷⴻⴼⵉⵏⵉⵜⵉⵓⵏ “{status}”.",
	"repairReport.change.ruleSetUnknownFieldsRemoved":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ {ruleSetLabel}: ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵔⵓⵙⵙⵉⵏ ⵉⴳⵔⴰⵏ ({fields}).",
	"repairReport.change.teamUnknownFieldsRemoved":
		"ⵜⴰⵔⴱⴰⵄⵜ {index} ⴷⴻⴳ {ruleSetLabel}: ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵔⵓⵙⵙⵉⵏ ⵉⴳⵔⴰⵏ ({fields}).",
	"repairReport.change.roleUnknownFieldsRemoved":
		"ⵜⴰⵡⵓⵔⵉ {index} ⴷⴻⴳ {ruleSetLabel}: ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵔⵓⵙⵙⵉⵏ ⵉⴳⵔⴰⵏ ({fields}).",
	"repairReport.change.statusUnknownFieldsRemoved":
		"ⴰⴷⴷⴰⴷ {index} ⴷⴻⴳ {ruleSetLabel}: ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵔⵓⵙⵙⵉⵏ ⵉⴳⵔⴰⵏ ({fields}).",
	"repairReport.change.ruleSetIdCollisionResolved":
		"ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ {storedId}: ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ ⵛⵓⵍⵍⵉⴷⵉⵏⴳ ID ⵖⴻⵔ “{newId}”.",
	"repairReport.change.ruleSetsContainerReplaced":
		"ⵔⴻⵒⵍⴰⵛⴻⴷ ⵉⵅⵚⵚⴰ ⵏⴻⵖ ⴰⵔⴰⵎⴻⵖⵜⵓ ruleSetsById ⵙ ⵢⴰⵏ ⵉⵍⴻⵎ ⵛⵓⵏⵜⴰⵉⵏⴻⵔ.",
	"repairReport.change.libraryUnknownFieldsRemoved":
		"ⵜⴰⵎⴽⴰⵔⴹⵉⵜ: ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵔⵓⵙⵙⵉⵏ ⵉⴳⵔⴰⵏ ({fields}).",
	"repairReport.change.insertedMissingQuote":
		"ⵢⴻⵜⵜⵡⴰⵔⵏⴰ ⵢⴰⵏ ⵉⵅⵚⵚⴰ ⵇⵓⵓⵜⴰⵜⵉⵓⵏ ⵎⴰⵔⴽ ⴷⴻⴳ ⴰⵎⴽⴰⵏ {position}.",
	"repairReport.change.addedClosingBraces": {
		plural: {
			one: "ⵢⴻⵜⵜⵡⴰⵔⵏⴰ ⵓⵏⴻ ⵉⵅⵚⵚⴰ ⴰⵎⴷⵓⵍ ⴱⵔⴰⵛⴻ.",
			other: "ⵢⴻⵜⵜⵡⴰⵔⵏⴰ {count} ⵉⵅⵚⵚⴰ ⴰⵎⴷⵓⵍ ⴱⵔⴰⵛⴻ.",
		},
	},
	"repairReport.change.addedOpeningBraces": {
		plural: {
			one: "ⵢⴻⵜⵜⵡⴰⵔⵏⴰ ⵓⵏⴻ ⵉⵅⵚⵚⴰ ⴰⵍⴷⵉ ⴱⵔⴰⵛⴻ.",
			other: "ⵢⴻⵜⵜⵡⴰⵔⵏⴰ {count} ⵉⵅⵚⵚⴰ ⴰⵍⴷⵉ ⴱⵔⴰⵛⴻ.",
		},
	},

	"game.menu.open": "ⵍⴷⵉ ⵓⵔⴰⵔ ⵓⵎⵓⵖ",
	"game.menu.title": "ⵓⵎⵓⵖ ⵏ ⵓⵔⴰⵔ",
	"game.menu.actions": "ⵓⵔⴰⵔ ⵜⵉⴳⴰⵡⵉⵏ",
	"game.menu.save": "ⵙⴻⴽⵍⴻⵙ ⵓⵔⴰⵔ",
	"game.menu.saveAs": "ⵙⴻⴽⵍⴻⵙ ⵓⵔⴰⵔ ⴰⵙ",
	"game.menu.saveAsTemplate": "ⵙⴻⴽⵍⴻⵙ ⵓⵔⴰⵔ ⴰⵙ ⵜⴰⵍⵖⴰ",
	"game.menu.exit": "ⴻⵅⵉⵜ ⵓⵔⴰⵔ",
	"game.menu.manageEntities": "ⵙⴻⴷⴷⴰⵢ ⵜⵉⵔⵓⴱⴰⵄ, ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⴷ ⴰⴷⴷⴰⴷⴻⵏ",
	"game.menu.randomizeRoles": "ⴰⵙⵙⵉⴳⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵓⴳⴰⵛⵓⵔ",
	"game.menu.shufflePlayers": "Shuffle players", // This value isn't accurate translated, yet.
	"game.menu.rolesForShowing": "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵖⴻⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⵙⴽⴰⵏⴻⵏ",
	"game.menu.showLog": "ⵙⴽⴻⵏ ⵢⴰⵏⵖⵎⵉⵙ",
	"game.menu.settings": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ",
	"game.currentGame": "ⵓⵔⴰⵔ ⵏ ⵜⵓⵔⴰ",
	"game.unlockSeatOrder": "ⵓⵏⵍⵓⵛⴽ ⵙⴻⴰⵜⵉⵏⴳ ⴰⵎⵉⵣⵣⵡⴻⵔ",
	"game.lockSeatOrder": "ⵍⵓⵛⴽ ⵙⴻⴰⵜⵉⵏⴳ ⴰⵎⵉⵣⵣⵡⴻⵔ",
	"game.playerOverview": "ⴰⴳⵣⵓⵍ ⵏ ⵉⵎⵓⵔⴰⵔⴻⵏ",
	"game.seatOrder": "ⵙⴻⴰⵜⵉⵏⴳ ⴰⵎⵉⵣⵣⵡⴻⵔ",
	"game.zoomControls": "ⵙⴻⴰⵜⵉⵏⴳ ⵜⴰⵡⵉⵏⴰⵙⵜ ⵣⵓⵓⵎ",
	"game.zoomOut": "Zoom ⵓⵓⵜ ⵏ ⵙⴻⴰⵜⵉⵏⴳ ⵜⴰⵡⵉⵏⴰⵙⵜ",
	"game.zoomIn": "Zoom ⵉⵏⵜⵓ ⵙⴻⴰⵜⵉⵏⴳ ⵜⴰⵡⵉⵏⴰⵙⵜ",
	"game.zoomLevel": "Zoom ⵍⴻⵠⴻⵍ: {percent} ⵒⴻⵔⵛⴻⵏⵜ",
	"game.showSeatCircle": "ⵙⴽⴻⵏ ⵙⴻⴰⵜⵉⵏⴳ ⵜⴰⵡⵉⵏⴰⵙⵜ",
	"game.showPlayerOverview": "ⵙⴽⴻⵏ ⴰⴳⵣⵓⵍ ⵏ ⵉⵎⵓⵔⴰⵔⴻⵏ",
	"game.seatAccessible": "ⴰⵎⴽⴰⵏ {seat}{marker}",
	"game.sourceAndTargetSuffix": ", ⴰⵖⴱⴰⵍⵓ ⴷ ⴰⵏⵉⵛⴰⵏ",
	"game.sourceSuffix": ", ⴰⵖⴱⴰⵍⵓ",
	"game.targetSuffix": ", ⴰⵏⵉⵛⴰⵏ",
	"game.deleteSeat": "ⴽⴽⴻⵙ ⴰⵎⴽⴰⵏ {seat}",
	"game.addPlayerAfterSeat": "ⵔⵏⵓ ⴰⵎⵓⵔⴰⵔ ⴷⴻⴼⴼⵉⵔ ⴰⵎⴽⴰⵏ {seat}",
	"game.flow": "ⵓⵔⴰⵔ ⴼⵍⵓⵡ",
	"game.showRoles": "ⵙⴽⴻⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"game.nightList": "ⵜⴰⴱⴷⴰⵔⵜ ⵏ ⵢⵉⴹ",
	"game.seat": "ⴰⵎⴽⴰⵏ {seat}",
	"game.details": "ⵜⴰⵍⵇⴰⵢⵜ",
	"game.actionsForSeat": "ⵜⵉⴳⴰⵡⵉⵏ ⵉ ⴰⵎⴽⴰⵏ {seat}",
	"game.deleteSelectedSeat": "ⴽⴽⴻⵙ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⴰⵎⴽⴰⵏ {seat}",
	"game.addPlayerAfterSelectedSeat":
		"ⵔⵏⵓ ⴰⵎⵓⵔⴰⵔ ⴷⴻⴼⴼⵉⵔ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⴰⵎⴽⴰⵏ {seat}",
	"game.restoreSplitView": "ⵔⵔ ⵙⵒⵍⵉⵜ ⵠⵉⴻⵡ",
	"game.showDetailsFullscreen": "ⵙⴽⴻⵏ ⵜⴰⵍⵇⴰⵢⵜ ⴷⴻⴳ ⵉⵛⵛⵓⵔ ⴰⴳⵔⴰⵡ",
	"game.manualSeat": "ⵓⵟⵟⵓⵏ ⵏ ⵓⵎⴽⴰⵏ",
	"game.selectSeat": "ⴼⵔⴻⵏ ⴰⵎⴽⴰⵏ",
	"game.lifeState": "ⵜⵓⴷⴻⵔⵜ ⴰⴷⴷⴰⴷ",
	"game.life.alive": "ⵢⴻⴷⴷⴻⵔ",
	"game.life.deadVoteAvailable": "ⵢⴻⵎⵎⵓⵜ – ⴰⵙⵓⵜⵉ ⵢⴻⵍⵍⴰ",
	"game.life.deadVoteSpent": "ⵢⴻⵎⵎⵓⵜ – ⴰⵙⵓⵜⵉ ⵢⴻⵜⵜⵡⴰⵙⴻⵇⴷⴻⵛ",
	"game.life.doubleDeadVoteAvailable": "ⴷⵓⵓⴱⵍⴻ ⵢⴻⵎⵎⵓⵜ – ⴰⵙⵓⵜⵉ ⵢⴻⵍⵍⴰ",
	"game.life.doubleDeadVoteSpent": "ⴷⵓⵓⴱⵍⴻ ⵢⴻⵎⵎⵓⵜ – ⴰⵙⵓⵜⵉ ⵢⴻⵜⵜⵡⴰⵙⴻⵇⴷⴻⵛ",
	"game.life.aliveShort": "ⵢⴻⴷⴷⴻⵔ",
	"game.life.deadVoteAvailableShort": "ⵢⴻⵎⵎⵓⵜ · ⴰⵙⵓⵜⵉ ⵢⴻⵍⵍⴰ",
	"game.life.deadVoteSpentShort": "ⵢⴻⵎⵎⵓⵜ · ⴰⵙⵓⵜⵉ ⵢⴻⵜⵜⵡⴰⵙⴻⵇⴷⴻⵛ",
	"game.life.doubleDeadVoteAvailableShort": "ⴷⵓⵓⴱⵍⴻ ⵢⴻⵎⵎⵓⵜ · ⴰⵙⵓⵜⵉ ⵢⴻⵍⵍⴰ",
	"game.life.doubleDeadVoteSpentShort": "ⴷⵓⵓⴱⵍⴻ ⵢⴻⵎⵎⵓⵜ · ⴰⵙⵓⵜⵉ ⵢⴻⵜⵜⵡⴰⵙⴻⵇⴷⴻⵛ",
	"game.noRole": "ⵓⵀⵓ ⵜⴰⵡⵓⵔⵉ",
	"game.team": "ⵜⴰⵔⴱⴰⵄⵜ",
	"game.rolesWithoutTeam": "ⵡⴰⵔ ⵜⴰⵔⴱⴰⵄⵜ",
	"game.role.actual": "ⵜⴰⵡⵓⵔⵉ ⵜⴰⵎⴰⵜⵓⵜ",
	"game.role.shown": "ⵜⴰⵡⵓⵔⵉ ⵢⴻⵜⵜⵡⴰⵙⴽⴰⵏⴻⵏ",
	"game.role.night": "ⵜⴰⵡⵓⵔⵉ ⵏ ⵢⵉⴹ",
	"game.role.claimed": "ⵢⴻⵜⵜⵡⴰⵏⵏⴰ ⵜⴰⵡⵓⵔⵉ",
	"game.statuses": "ⴰⴷⴷⴰⴷⴻⵏ",
	"game.status": "â´°â´·â´·â´°â´·",
	"game.statusDuration": "ⵉⴹ {from}–{until}",
	"game.openEnded": "ⵍⴷⵉ",
	"game.newStatus": "ⴰⴷⴷⴰⴷ ⴰⵎⴰⵢⵏⵓ",
	"game.deletePlayer": "ⴽⴽⴻⵙ ⴰⵎⵓⵔⴰⵔ",
	"game.player": "ⴰⵎⵓⵔⴰⵔ",
	"game.selectPlayer": "ⴼⵔⴻⵏ ⴰⵎⵓⵔⴰⵔ …",
	"game.addPlayer": "+ ⴰⵎⵓⵔⴰⵔ",
	"game.deleteEmptySeat": "ⴽⴽⴻⵙ ⵉⵍⴻⵎ ⴰⵎⴽⴰⵏ",
	"game.emptySeat": "ⴰⴷ ⴰⵎⴽⴰⵏ ⴷ ⵉⵍⴻⵎ.",
	"game.selectSeatPrompt": "ⴼⵔⴻⵏ ⵢⴰⵏ ⴰⵎⴽⴰⵏ.",
	"game.playerWithName": "ⴰⵎⵓⵔⴰⵔ: {name}",
	"game.deleteQuestion": "ⴽⴽⴻⵙ?",
	"game.newSeatAfter": "ⴰⵎⴰⵢⵏⵓ ⴰⵎⴽⴰⵏ ⴷⴻⴼⴼⵉⵔ",
	"game.addQuestion": "ⵔⵏⵓ?",
	"game.seatActionCancel": "ⵙⴻⴼⵙⴻⵅ",
	"game.unsavedTitle": "ⵓⵔⴰⵔ ⵓⵔ ⵙⴰⵠⴻⴷ ⵢⴻⵜ.",
	"game.saveAndExit": "ⵙⴻⴽⵍⴻⵙ ⵙⴰⴽⵉⵏ ⴼⴼⴻⵖ ⵓⵔⴰⵔ",
	"game.exitWithoutSaving": "ⴻⵅⵉⵜ ⵓⵔⴰⵔ ⵡⴰⵔ ⴰⵙⴻⴽⵍⴻⵙ",
	"game.saveFailedTitle": "ⴰⴼⴰⵢⵍⵓ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ.",
	"game.targetExists": "ⵢⴰⵏ ⴰⴼⴰⵢⵍⵓ ⵙ ⴰⴷ ⵉⵙⴻⵎ ⵢⴰⴽⴰⵏ ⴻⵅⵉⵙⵜⵙ.",
	"game.saveRecoveryQuestion":
		"ⵎⴰ ⵔⴰⴷ ⵢⵓⵓ ⵍⵉⴽⴻ ⵖⴻⵔ ⴷⵓ ⵙ ⵓⵔ ⵢⴻⴷⴷⵉ ⵙⴻⴽⵍⴻⵙ ⵜⴰⵎⵀⴻⵍⵜ?",
	"game.storageCommandInactive": "ⵜⴰⵍⴰⴷⵏⴰ ⵏ ⵓⵃⵔⴰⵣ ⴷ ⵓⵀⵓ ⵍⵓⵏⴳⴻⵔ ⵓⵔⵎⵉⴷ.",
	"game.decideLater": "ⵏⴹ ⵜⵉⵛⴽⵉ",
	"game.setup": "ⴰⵙⴱⴰⴷⵓ",
	"game.nightNumber": "ⵉⴹ {number}",
	"game.dayNumber": "ⴰⵙⵙ {number}",
	"game.backToGame": "ⵓⵖⴰⵍ ⵖⴻⵔ ⵓⵔⴰⵔ",
	"game.log.title": "ⴰⵖⵎⵉⵙ",
	"game.log.empty": "ⵓⵀⵓ ⴰⵖⵎⵉⵙ ⴻⵏⵜⵔⵉⴻⵙ ⵢⴻⵜ.",
	"game.log.timeAdvanced": "ⴰⴽⵓⴷ ⴰⴷⵠⴰⵏⵛⴻⴷ: {oldTime} → {newTime}.",
	"game.log.timeRewound": "ⴰⴽⵓⴷ ⵔⴻⵡⵓⵓⵏⴷ: {oldTime} → {newTime}.",
	"game.log.lifeStateChanged":
		"ⵜⵓⴷⴻⵔⵜ ⴰⴷⴷⴰⴷ ⵏ {player}: {oldState} → {newState}.",
	"game.log.statusApplied": "ⴰⵒⵒⵍⵉⴻⴷ ⴰⴷⴷⴰⴷ {status} ⵖⴻⵔ {player}.",
	"game.log.rolesDistributed": {
		plural: {
			one: "{count} ⵜⴰⵡⵓⵔⵉ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ ⵙ ⵓⴳⴰⵛⵓⵔ.",
			other: "{count} ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ ⵙ ⵓⴳⴰⵛⵓⵔ.",
		},
	},
	"game.log.selectedRolesDistributed": {
		plural: {
			one: "{count} ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⵜⴰⵡⵓⵔⵉ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ ⵙ ⵓⴳⴰⵛⵓⵔ.",
			other: "{count} ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ ⵙ ⵓⴳⴰⵛⵓⵔ.",
		},
	},
	"game.log.seatMoved":
		"ⵢⴻⵜⵜⵡⴰⵙⵎⵓⵜⵜⵉ ⴰⵎⵓⵔⴰⵔ {playerName} ⵙⴻⴳ ⴰⵎⴽⴰⵏ {fromSeat} ⵖⴻⵔ ⴰⵎⴽⴰⵏ {toSeat}.",
	"game.log.seatsSwapped": "ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ ⴰⵎⴽⴰⵏ {seatA} ⴷ ⴰⵎⴽⴰⵏ {seatB}.",
	"game.log.playerAppended": "ⵒⵍⴰⵛⴻⴷ ⴰⵎⵓⵔⴰⵔ {playerName} ⴷⴻⴳ ⴰⵎⴽⴰⵏ {toSeat}.",
	"game.log.playerInserted":
		"ⵢⴻⵜⵜⵡⴰⵔⵏⴰ ⴰⵎⵓⵔⴰⵔ {playerName} ⴷⴻⴳ ⴰⵎⴽⴰⵏ {toSeat}.",
	"game.log.playerRemoved":
		"ⵢⴻⵜⵜⵡⴰⴽⴽⴻⵙ ⴰⵎⵓⵔⴰⵔ {playerName} ⵙⴻⴳ ⴰⵎⴽⴰⵏ {fromSeat}.",
	"game.log.seatOrderChanged": "ⵙⴻⴰⵜⵉⵏⴳ ⴰⵎⵉⵣⵣⵡⴻⵔ ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ.",
	"game.roleReveal.navigation": "ⵜⴰⵡⵓⵔⵉ ⵙⴽⴻⵏ",
	"game.roleReveal.prompt":
		"ⵙⴽⴻⵏ {player} (ⴰⵎⴽⴰⵏ {seat}) ⵜⵀⴻⵉⵔ ⵜⴰⵡⵓⵔⵉ. ⵜⴰⵒ ⵖⴻⵔ ⵙⴽⴻⵏ.",
	"game.overview.seat": "ⴰⵎⴽⴰⵏ",
	"game.overview.role": "ⵜⴰⵡⵓⵔⵉ",
	"game.sourceAndTarget": "ⴰⵖⴱⴰⵍⵓ/ⴰⵏⵉⵛⴰⵏ",
	"game.source": "ⴰⵖⴱⴰⵍⵓ",
	"game.target": "ⴰⵏⵉⵛⴰⵏ",
	"game.overview.playerAccessible": "{name}, ⴰⵎⴽⴰⵏ {seat}{marker}",
	"game.overview.shownRole": "ⵢⴻⵜⵜⵡⴰⵙⴽⴰⵏⴻⵏ: {role}",
	"game.overview.nightRole": "ⵉⴹ: {role}",
	"game.night.noActiveRoles": "ⵓⵀⵓ ⵏⵉⴳⵀⵜ-ⴰⵛⵜⵉⵠⴻ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵉ ⴰⴷ ⵉⴹ.",
	"game.night.actionFor": "ⵜⵉⴳⴰⵡⵜ ⵉ {player}",
	"game.night.action": "ⵜⵉⴳⴰⵡⵜ",
	"game.night.on": "ⵖⴻⴼ",
	"game.night.targetPlayer": "ⴰⵎⵓⵔⴰⵔ ⴰⵏⵉⵛⴰⵏ",
	"game.night.noEffect": "ⵜⵉⴳⴰⵡⵜ ⵀⴰⴷ ⵓⵀⵓ ⴰⵙⴻⵎⴷⵓ.",
	"game.night.execute": "ⵙⴻⵍⴽⴻⵎ",
	"game.night.kill": "ⴽⵉⵍⵍⵙ",
	"game.night.resurrect": "ⵔⴻⵙⵓⵔⵔⴻⵛⵜⵙ",
	"game.action.kill": "ⵏⵖ",
	"game.action.resurrect": "ⵙⵉⴷⴻⵔ",
	"game.action.applyStatus": "ⵙⵏⴻⵙ ⴰⴷⴷⴰⴷ",
	"game.action.unknown": "ⴰⵔⵓⵙⵙⵉⵏ ⵜⵉⴳⴰⵡⵜ (ⴰⴳⴻⵏⵙⵓ ⵜⴰⵏⴳⴰⵍⵜ: {action})",
	"game.life.dead": "ⵢⴻⵎⵎⵓⵜ",
	"game.warning.playerNotFound": "ⴰⵎⵓⵔⴰⵔ “{playerId}” ⴷⵓⴻⵙ ⵓⵔ ⴻⵅⵉⵙⵜ.",
	"game.warning.statusNotFound": "ⴰⴷⴷⴰⴷ “{statusId}” ⴷⵓⴻⵙ ⵓⵔ ⴻⵅⵉⵙⵜ.",
	"game.warning.actorNotFound": "ⴰⵎⵓⵔⴰⵔ “{playerId}” ⴷⵓⴻⵙ ⵓⵔ ⴻⵅⵉⵙⵜ.",
	"game.warning.targetNotFound": "ⴰⵎⵓⵔⴰⵔ ⴰⵏⵉⵛⴰⵏ “{playerId}” ⴷⵓⴻⵙ ⵓⵔ ⴻⵅⵉⵙⵜ.",
	"game.warning.actualRoleNotFound":
		"ⵓⵀⵓ ⵜⴰⵡⵓⵔⵉ ⵜⴰⵎⴰⵜⵓⵜ ⵉⵍⵍⴰ ⴼⵓⵓⵏⴷ ⵉ ⴰⵎⵓⵔⴰⵔ “{playerId}”.",
	"game.warning.abilityAmbiguous": "ⵜⴰⵣⵎⴻⵔⵜ ⵏ ⵜⴰⵡⵓⵔⵉ “{roleName}” ⴷ ⵓⵔ ⵉⴱⵉⵏ.",
	"game.warning.statusAmbiguous": "ⴰⴷⴷⴰⴷ ⵖⴻⵔ ⵙⵏⴻⵙ ⴷ ⵓⵔ ⵉⴱⵉⵏ.",
	"game.warning.voteAlreadySpent": "ⴳⵀⵓⵙⵜ ⴰⵙⵓⵜⵉ ⵀⴰⵙ ⵢⴰⴽⴰⵏ ⵉⵍⵍⴰ ⵢⴻⵜⵜⵡⴰⵙⴻⵇⴷⴻⵛ.",
	"game.warning.abilityNotAllowed":
		"ⵜⴰⵡⵓⵔⵉ “{roleName}” ⴷⵓⴻⵙ ⵓⵔ ⴰⵍⵍⵓⵡ ⵜⵉⴳⴰⵡⵜ “{action}”.",
	"game.warning.statusNotAllowed":
		"ⵜⴰⵡⵓⵔⵉ “{roleName}” ⵎⴰⵢ ⵓⵔ ⵙⵏⴻⵙ ⴰⴷⴷⴰⴷ “{statusId}”.",
	"game.statusEditor.title": "ⵥⵔⴻⴳ ⴰⴷⴷⴰⴷ",
	"game.statusEditor.status": "â´°â´·â´·â´°â´·",
	"game.statusEditor.fromNight": "ⵙⴻⴳ ⵉⴹ",
	"game.statusEditor.untilNight": "ⵓⵏⵜⵉⵍ ⵉⴹ",
	"game.statusEditor.note": "ⵜⴰⵣⵎⵉⵍⵜ",
	"game.playerName": "ⴰⵎⵓⵔⴰⵔ ⵉⵙⴻⵎ",
	"recovery.kind.game": "ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ",
	"recovery.kind.template": "ⵜⴰⵍⵖⴰ",
	"recovery.kind.ruleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"recovery.backupFile": "ⴰⴼⴰⵢⵍⵓ ⵏ ⵓⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ",
	"recovery.temporaryFile": "ⴰⴽⵓⴷⴰⵏ ⵜⵉⵔⵉⵔⵉⵜ ⴰⴼⴰⵢⵍⵓ",
	"recovery.incompleteSave": "ⵓⵔ ⵓⵎⵎⵉⴷ ⵙⴻⴽⵍⴻⵙ ⵜⴰⵎⵀⴻⵍⵜ",
	"recovery.openCount": "({count} ⵍⴷⵉ)",
	"recovery.orphanedFile":
		"ⵢⴰⵏ {recoveryFile} ⵉⵍⵍⴰ ⴼⵓⵓⵏⴷ, ⴱⵓⵜ ⵛⵓⵔⵔⴻⵙⵒⵓⵏⴷⵉⵏⴳ ⴰⴼⴰⵢⵍⵓ ⵉ {kind} ⴷ ⵉⵅⵚⵚⴰ.",
	"recovery.twoFiles":
		"ⵢⴰⵏ ⴰⵇⴱⵓⵔ ⴷ ⵢⴰⵏ ⵒⵓⵜⴻⵏⵜⵉⴰⵍⵍⵢ ⴰⵎⴰⵢⵏⵓ ⴰⴼⴰⵢⵍⵓ ⵍⵍⴰⵏ ⴼⵓⵓⵏⴷ ⵉ {kind} “{id}”.",
	"recovery.keepOld": "ⵃⵔⴻⵣ ⴰⵇⴱⵓⵔ ⴰⴼⴰⵢⵍⵓ",
	"recovery.keepNew": "ⵃⵔⴻⵣ ⴰⵎⴰⵢⵏⵓ ⴰⴼⴰⵢⵍⵓ",
	"recovery.keepBothFiles": "ⵃⵔⴻⵣ ⵙⵉⵏ ⵉⴼⵓⵢⵍⴰ",
	"recovery.exportBrokenFile": "ⵙⵙⵓⴼⴼⴻⵖ ⴷⴰⵎⴰⴳⴻⴷ ⴰⴼⴰⵢⵍⵓ",
	"recovery.decideLater": "ⵏⴹ ⵜⵉⵛⴽⵉ",
	"recovery.invalidObjectTitle": "ⴰⵔⴰⵎⴻⵖⵜⵓ ⵙⴰⵠⴻⴷ ⵜⴰⵖⴰⵡⵙⴰ ⴷⴻⵜⴻⵛⵜⴻⴷ",
	"recovery.affectedObject": "ⵢⴻⵜⵜⵡⴰⵃⵣⴰ ⵜⴰⵖⴰⵡⵙⴰ ({kind}): “{reference}”",
	"recovery.file": "ⴰⴼⴰⵢⵍⵓ",
	"recovery.suggestedFileName": "ⵢⴻⵜⵜⵓⵙⵓⵎⴻⵔ ⵉⵙⴻⵎ ⵏ ⵓⴼⴰⵢⵍⵓ",
	"recovery.repairObject": "ⵚⴻⴳⴳⴻⵎ ⵜⴰⵖⴰⵡⵙⴰ",
	"recovery.repairFileName": "ⵚⴻⴳⴳⴻⵎ ⵉⵙⴻⵎ ⵏ ⵓⴼⴰⵢⵍⵓ",
	"recovery.exportObject": "ⵙⵙⵓⴼⴼⴻⵖ ⵜⴰⵖⴰⵡⵙⴰ",
	"recovery.deleteObject": "ⴽⴽⴻⵙ ⵜⴰⵖⴰⵡⵙⴰ",
	"recovery.reason.invalidRuleSet":
		"ⵙⴰⵠⴻⴷ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⴷⵓⴻⵙ ⵓⵔ ⵀⴰⵠⴻ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵙⵜⵔⵓⵛⵜⵓⵔⴻ.",
	"recovery.reason.invalidFileName":
		"JSON ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⴼⵓⵍⵍⵓⵡ ⵏⴰⵎⵉⵏⴳ ⵛⵓⵏⵠⴻⵏⵜⵉⵓⵏⵙ.",
	"recovery.reason.decodeFailed": "ⴰⴼⴰⵢⵍⵓ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ decodeⴷ.",
	"recovery.reason.invalidJson": "ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"recovery.reason.invalidTemplate": "JSON ⴷ ⵓⵔ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵜⴰⵍⵖⴰ.",
	"recovery.reason.invalidGame": "JSON ⴷ ⵓⵔ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵓⵔⴰⵔ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ.",
	"recovery.rememberDecision":
		"ⵎⴻⴽⵜⵉ ⴰⴷ ⵜⴰⵏⴹⴰ ⴷ ⵙⵏⴻⵙ ⵉⵜ ⵖⴻⵔ ⴰⴽⴽⵡ ⵜⵓⵛⵛⴹⵉⵡⵉⵏ ⵏ ⵙⴰⵎⴻ ⴰⵏⴰⵡ",
	"recovery.library.missing": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴼⵓⵓⵏⴷ.",
	"recovery.library.orphanedTemporary":
		"ⵢⴰⵏ ⴰⴽⵓⴷⴰⵏ ⵜⵉⵔⵉⵔⵉⵜ ⴰⴼⴰⵢⵍⵓ ⵉⵍⵍⴰ ⴼⵓⵓⵏⴷ, ⴱⵓⵜ ⵛⵓⵔⵔⴻⵙⵒⵓⵏⴷⵉⵏⴳ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴷ ⵉⵅⵚⵚⴰ.",
	"recovery.library.orphanedBackup":
		"ⵢⴰⵏ ⴰⴼⴰⵢⵍⵓ ⵏ ⵓⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ ⵉⵍⵍⴰ ⴼⵓⵓⵏⴷ, ⴱⵓⵜ ⵛⵓⵔⵔⴻⵙⵒⵓⵏⴷⵉⵏⴳ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴷ ⵉⵅⵚⵚⴰ.",
	"recovery.library.decodeFailed": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴰⴼⴰⵢⵍⵓ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ decodeⴷ.",
	"recovery.library.invalidJson":
		"ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⴰⴼⴰⵢⵍⵓ ⴷⵓⴻⵙ ⵓⵔ ⵛⵓⵏⵜⴰⵉⵏ ⴰⵎⴻⵖⵜⵓ JSON.",
	"recovery.library.invalidRuleSet":
		"ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵛⵓⵏⵜⴰⵉⵏⵙ ⵢⴰⵏ ⴰⵔⴰⵎⴻⵖⵜⵓ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ.",
	"recovery.library.invalidDocument": "JSON ⴷ ⵓⵔ ⵢⴰⵏ ⴰⵎⴻⵖⵜⵓ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ.",
	"recovery.library.title": "ⵜⴰⵎⴽⴰⵔⴹⵉⵜ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵖⴻⵔ",
	"recovery.library.restoreBackup": "ⵔⵔ ⴰⵏⵖⴰⵍ ⵏ ⵓⵃⵔⴰⵣ",
	"recovery.library.repair": "ⵚⴻⴳⴳⴻⵎ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"recovery.library.createEmpty": "ⵙⵏⵓⵍⴼⵓ ⴰⵎⴰⵢⵏⵓ ⵉⵍⴻⵎ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"recovery.library.export": "ⵙⵙⵓⴼⴼⴻⵖ ⵜⴰⵎⴽⴰⵔⴹⵉⵜ",
	"rolesForShowing.title": "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵖⴻⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⵙⴽⴰⵏⴻⵏ",
	"rolesForShowing.closePreview": "ⵎⴷⴻⵍ ⵜⴰⵙⴽⴰⵏⵜ",
	"rolesForShowing.freeText": "ⵉⵍⴻⵍⵍⵉ ⴰⴹⵔⵉⵙ",
	"rolesForShowing.roles": "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"rolesForShowing.removeRole": "ⴽⴽⴻⵙ {name}",
	"rolesForShowing.empty": "ⵓⵀⵓ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⵢⴻⵜ.",
	"rolesForShowing.addRole": "＋ ⵜⴰⵡⵓⵔⵉ",
	"rolesForShowing.showSymbol": "ⵙⴽⴻⵏ ⵜⴰⵡⵓⵔⵉ ⵙⵢⵎⴱⵓⵍ",
	"rolesForShowing.preview": "ⵜⴰⵙⴽⴰⵏⵜ",
	"rolesForShowing.addRoleTitle": "ⵔⵏⵓ ⵜⴰⵡⵓⵔⵉ",
	"roleDistribution.title": "ⴰⵙⵙⵉⴳⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵓⴳⴰⵛⵓⵔ",
	"roleDistribution.teamDistribution": "ⴰⴱⴹⵓ ⵏ ⵜⵉⵔⵓⴱⴰⵄ",
	"roleDistribution.roleSelection": "ⴰⴼⵔⴰⵏ ⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"roleDistribution.type": "ⴰⴱⴹⵓ ⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵎⴻⵜⵀⵓⴷ",
	"roleDistribution.random.title": "ⴷⵉⵙⵜⵔⵉⴱⵓⵜⴻ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵏ ⵓⴳⴰⵛⵓⵔ ⵙ ⵓⴳⴰⵛⵓⵔ",
	"roleDistribution.random.detail": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵜⴰⵔⴱⴰⵄⵜ ⵙⵉⵣⴻⵙ ⴷ ⴷⵔⴰⵡ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"roleDistribution.selected.title":
		"ⴷⵉⵙⵜⵔⵉⴱⵓⵜⴻ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⵙ ⵓⴳⴰⵛⵓⵔ",
	"roleDistribution.selected.detail":
		"ⴼⵔⴻⵏ ⵙⵒⴻⵛⵉⴼⵉⵛ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⴷ ⴰⵙⵙⵉⴳⵏ ⵜⵀⴻⵎ ⵙ ⵓⴳⴰⵛⵓⵔ",
	"roleDistribution.manual.title": "ⴰⵙⵙⵉⴳⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵙ ⵓⴼⵓⵙ",
	"roleDistribution.manual.detail": "ⴰⵙⵙⵉⴳⵏ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵜⵉⵛⴽⵉ ⵖⴻⴼ ⵓⵔⴰⵔ ⴰⴳⵔⴰⵡ",
	"roleDistribution.overwriteRunning":
		"ⵓⵔⴰⵔ ⴷ ⵢⴰⴽⴰⵏ ⵔⵓⵏⵏⵉⵏⴳ. ⴻⵅⵉⵙⵜⵉⵏⴳ ⴰⵎⴰⵜⵓ, ⵢⴻⵜⵜⵡⴰⵙⴽⴰⵏⴻⵏ ⴷ ⵉⴹ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵔⴰⴷ ⵉⵍⵉ ⵓⵠⴻⵔⵡⵔⵉⵜⵜⴻⵏ.",
	"roleDistribution.overwriteAssigned":
		"ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵏⵏⵉ ⵀⴰⵠⴻ ⵢⴰⴽⴰⵏ ⵉⵍⵍⴰ ⴰⵙⵙⵉⴳⵏⴻⴷ ⵔⴰⴷ ⵉⵍⵉ ⵓⵠⴻⵔⵡⵔⵉⵜⵜⴻⵏ.",
	"roleDistribution.redistribute": "ⵔⴻⴷⵉⵙⵜⵔⵉⴱⵓⵜⴻ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"roleDistribution.uniqueRoleMultiple":
		"ⴰⵙⵓⴼ ⵜⴰⵡⵓⵔⵉ ⵢⴻⵜⵜⵡⴰⴼⴻⵔⵏⴻⵏ ⵓⴳⴰⵔ ⵜⵀⴰⵏ ⵓⵏⵛⴻ",
	"roleDistribution.decrease": "ⴷⴻⵛⵔⴻⴰⵙⴻ {name}",
	"roleDistribution.count": "ⴰⵎⴹⴰⵏ ⵉ {name}",
	"roleDistribution.increase": "ⵉⵏⵛⵔⴻⴰⵙⴻ {name}",
	"roleDistribution.freePlayers": "ⵓⵔ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ ⵉⵎⵓⵔⴰⵔⴻⵏ",
	"roleDistribution.distribute": "ⴷⵉⵙⵜⵔⵉⴱⵓⵜⴻ ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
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
	"scenarioEditor.objectType": "ⴰⵏⴰⵡ ⵏ ⵜⵖⴰⵡⵙⴰ",
	"scenarioEditor.teams": "ⵜⵉⵔⵓⴱⴰⵄ",
	"scenarioEditor.roles": "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
	"scenarioEditor.players": "ⵉⵎⵓⵔⴰⵔⴻⵏ",
	"scenarioEditor.statuses": "ⴰⴷⴷⴰⴷⴻⵏ",
	"scenarioEditor.readingDetails": "ⵜⵉⵖⵔⵉ ⵜⴰⵍⵇⴰⵢⵜ …",
	"scenarioEditor.create": "＋ ⵙⵏⵓⵍⴼⵓ",
	"scenarioEditor.new.teams": "ⵜⴰⵔⴱⴰⵄⵜ ⵜⴰⵎⴰⵢⵏⵓⵜ",
	"scenarioEditor.new.roles": "ⵜⴰⵡⵓⵔⵉ ⵜⴰⵎⴰⵢⵏⵓⵜ",
	"scenarioEditor.new.players": "ⴰⵎⵓⵔⴰⵔ ⴰⵎⴰⵢⵏⵓ",
	"scenarioEditor.new.statuses": "ⴰⴷⴷⴰⴷ ⴰⵎⴰⵢⵏⵓ",
	"scenarioEditor.saveChange": "ⵙⴻⴽⵍⴻⵙ ⴱⴻⴷⴷⴻⵍ",
	"scenarioEditor.saveAsNewRuleSet":
		"ⵙⴻⴽⵍⴻⵙ ⴱⴻⴷⴷⴻⵍ ⴰⵙ ⵢⴰⵏ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarioEditor.saveAsNewTemplate": "ⵙⴻⴽⵍⴻⵙ ⴱⴻⴷⴷⴻⵍ ⴰⵙ ⵢⴰⵏ ⵜⴰⵍⵖⵢⴰⵏ ⵜⴰⵎⴰⵢⵏⵓⵜ",
	"scenarioEditor.newGameWithRuleSet": "ⴰⵎⴰⵢⵏⵓ ⵓⵔⴰⵔ ⵙ ⴰⴷ ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ",
	"scenarioEditor.newGameFromTemplate": "ⴰⵎⴰⵢⵏⵓ ⵓⵔⴰⵔ ⵙⴻⴳ ⴰⴷ ⵜⴰⵍⵖⴰ",
	"scenarioEditor.saveCopy": "ⵙⴻⴽⵍⴻⵙ ⴰⵎ ⴰⵏⵖⴰⵍ",
	"scenarioEditor.unsavedChanges": "ⵉⴱⴻⴷⴷⵉⵍⴻⵏ ⵀⴰⵠⴻ ⵓⵔ ⵉⵍⵍⴰ ⵙⴰⵠⴻⴷ ⵢⴻⵜ.",
	"scenarioEditor.unsavedRuleSet": "ⵜⴰⴳⵔⵓⵎⵎⴰ ⵏ ⵉⵍⵓⴳⴰⵏ ⵀⴰⵙ ⵓⵔ ⵉⵍⵍⴰ ⵙⴰⵠⴻⴷ ⵢⴻⵜ.",
	"scenarioEditor.unsavedTemplate": "ⵜⴰⵍⵖⴰ ⵀⴰⵙ ⵓⵔ ⵉⵍⵍⴰ ⵙⴰⵠⴻⴷ ⵢⴻⵜ.",
	"scenarioEditor.saveAndContinue": "Save & continue", // This value isn't accurate translated, yet.
	"scenarioEditor.continueWithoutSaving": "Continue without saving", // This value isn't accurate translated, yet.
	"scenarioEditor.saveAndExit": "ⵙⴻⴽⵍⴻⵙ ⵙⴰⴽⵉⵏ ⴼⴼⴻⵖ",
	"scenarioEditor.exitWithoutSaving": "ⴼⴼⴻⵖ ⵡⴰⵔ ⴰⵙⴻⴽⵍⴻⵙ",
	"scenarioEditor.editDetails": "ⵥⵔⴻⴳ ⵜⴰⵍⵇⴰⵢⵜ",
	"scenarioEditor.closeDetails": "ⵎⴷⴻⵍ ⴷⴻⵜⴰⵉⵍ ⵠⵉⴻⵡ",
	"scenarioEditor.displayName": "ⵉⵙⴻⵎ ⵏ ⵓⵙⴽⴰⵏ ({language})",
	"scenarioEditor.order": "Order",
	"scenarioEditor.teamOrder": "ⴰⵎⵉⵣⵣⵡⴻⵔ ⵏ ⵜⵉⵔⵓⴱⴰⵄ",
	"scenarioEditor.targetCount": "Number of targets",
	"scenarioEditor.killTargetCount": "Number of kill targets",
	"scenarioEditor.resurrectTargetCount": "Number of resurrection targets",
	"game.night.targetNumber": "Target {number}",
	"game.night.noTarget": "No target",
	"game.night.zeroTargets": "This ability has 0 targets.",
	"scenarioEditor.defaultDuration": "ⴰⵎⴻⵣⵡⴻⵔ ⴰⵏⵣⴰⵢ ⴷⴻⴳ ⵏⵉⴳⵀⵜⵙ (0 = ⵉⵏⴼⵉⵏⵉⵜⴻ)",
	"scenarioEditor.team": "ⵜⴰⵔⴱⴰⵄⵜ",
	"scenarioEditor.firstNightOrder": "ⴰⵎⵉⵣⵣⵡⴻⵔ ⵖⴻⴼ ⵉⴹ ⴰⵎⴻⵣⵡⴰⵔⵓ",
	"scenarioEditor.otherNightOrder": "ⴰⵎⵉⵣⵣⵡⴻⵔ ⵙⴻⴳ ⵉⴹ ⵡⵉⵙ ⵙⵉⵏ",
	"scenarioEditor.unique": "ⴰⵙⵓⴼ?",
	"scenarioEditor.activeAbilities": "ⵓⵔⵎⵉⴷ ⵜⵉⵣⴻⵎⵎⴰⵔ",
	"scenarioEditor.canKill": "ⵉⵣⵎⴻⵔ ⵏⵖ",
	"scenarioEditor.canResurrect": "ⵉⵣⵎⴻⵔ ⵙⵉⴷⴻⵔ",
	"scenarioEditor.canApplyStatuses": "ⵉⵣⵎⴻⵔ ⵙⵏⴻⵙ ⴰⴷⴷⴰⴷⴻⵏ",
	"scenarioEditor.noStatuses": "ⵓⵀⵓ ⴰⴷⴷⴰⴷⴻⵏ ⵀⴰⵠⴻ ⵉⵍⵍⴰ ⴷⴻⴼⵉⵏⴻⴷ ⵢⴻⵜ.",
	"scenarioEditor.unicodeSymbol": "Unicode ⵙⵢⵎⴱⵓⵍ",
	"scenarioEditor.unicodePreview": "Unicode ⵜⴰⵙⴽⴰⵏⵜ",
	"scenarioEditor.useColor": "ⵙⴻⵇⴷⴻⵛ ⵉⵏⵉ",
	"scenarioEditor.editColor": "ⵥⵔⴻⴳ ⵉⵏⵉ",
	"scenarioEditor.colorPickerTitle": "ⴼⵔⴻⵏ ⵉⵏⵉ",
	"scenarioEditor.colorCode": "RGB ⵀⴻⵅ ⵜⴰⵏⴳⴰⵍⵜ",
	"scenarioEditor.colorPreview": "ⵜⴰⵙⴽⴰⵏⵜ ⵏ ⵢⵉⵏⵉ",
	"scenarioEditor.apply": "ⵙⵏⴻⵙ",
	"scenarioEditor.deleteQuestion": "ⵔⴻⴰⵍⵍⵢ ⴽⴽⴻⵙ “{name}”?",
	"scenarioEditor.workingCopy": "ⴰⵏⵖⴰⵍ ⵏ ⵓⵎⴰⵀⵉⵍ",
	"app.closeError": "ⵎⴷⴻⵍ ⵉⵣⴻⵏ ⵏ ⵜⵓⵛⵛⴹⵢⴰⵏ",
	"app.exited": "ⴰⵒⵒ ⵀⴰⵙ ⴻⵅⵉⵜⴻⴷ.",
	"app.restart": "ⴰⵍⴻⵙ ⴰⵙⴻⵏⴽⴻⵔ ⴰⵒⵒ",
	"appError.checkFiles": "ⵉⴼⵓⵢⵍⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵛⵀⴻⵛⴽⴻⴷ.",
	"appError.settingsUpdate": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ.",
	"appError.settingsOpen": "ⵉⵖⴻⵡⵡⴰⵔⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵓⵒⴻⵏⴻⴷ.",
	"appError.continueLastGame": "ⵍⴰⵙⵜ ⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵛⵓⵏⵜⵉⵏⵓⴻⴷ.",
	"appError.continueGame": "ⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵛⵓⵏⵜⵉⵏⵓⴻⴷ.",
	"appError.openPreparedGame": "ⵒⵔⴻⵒⴰⵔⴻⴷ ⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵓⵒⴻⵏⴻⴷ.",
	"appError.restoreOldFile": "ⴰⵇⴱⵓⵔ ⴰⴼⴰⵢⵍⵓ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⵔⵔⴰⴷ.",
	"appError.retryStorageCommand": "ⵜⴰⵍⴰⴷⵏⴰ ⵏ ⵓⵃⵔⴰⵣ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵔⴻⵜⵔⵉⴻⴷ.",
	"appError.finishStorageCommand": "ⵜⴰⵍⴰⴷⵏⴰ ⵏ ⵓⵃⵔⴰⵣ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵛⵓⵎⵒⵍⴻⵜⴻⴷ.",
	"appError.continueStorageCommand": "ⵜⴰⵍⴰⴷⵏⴰ ⵏ ⵓⵃⵔⴰⵣ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵛⵓⵏⵜⵉⵏⵓⴻⴷ.",
	"appError.saveGamesUnavailable": "ⵉⵔⴰⵔⴻⵏ ⵢⴻⵜⵜⵡⴰⵙⴽⴻⵍⵙⴻⵏ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ.",
	"appError.saveTemplatesUnavailable": "ⵜⵉⵍⵖⵉⵡⵉⵏ ⵓⵔ ⵉⵣⵎⵉⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ.",
	"appError.changeSeatOrder": "ⵙⴻⴰⵜⵉⵏⴳ ⴰⵎⵉⵣⵣⵡⴻⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⴱⴻⴷⴷⴻⵍ.",
	"appError.savePlayer": "ⴰⵎⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵙⴰⵠⴻⴷ.",
	"appError.deleteEmptySeat": "ⵉⵍⴻⵎ ⴰⵎⴽⴰⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴷⴻⵍⴻⵜⴻⴷ.",
	"appError.deletePlayer": "ⴰⵎⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴷⴻⵍⴻⵜⴻⴷ.",
	"appError.advanceTime": "ⴰⴽⵓⴷ ⵏ ⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴰⴷⵠⴰⵏⵛⴻⴷ.",
	"appError.rewindTime": "ⴰⴽⵓⴷ ⵏ ⵓⵔⴰⵔ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵔⴻⵡⵓⵓⵏⴷ.",
	"appError.applyGameChanges": "ⵓⵔⴰⵔ ⵉⴱⴻⴷⴷⵉⵍⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⴰⵒⵒⵍⵉⴻⴷ.",
	"appError.distributeRoles": "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵢⴻⵜⵜⵡⴰⴱⴹⴰ.",
	"startup.initializeFiles": "ⴰⵒⵒ ⵉⴼⵓⵢⵍⴰ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵉⵏⵉⵜⵉⴰⵍⵉⵣⴻⴷ.",
	"startup.repairFileNames": "ⴰⴳⴻⵏⵙⵓ ⴰⴼⴰⵢⵍⵓ ⵏⴰⵎⴻⵙ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵔⴻⵒⴰⵉⵔⴻⴷ.",
	"startup.loadSettings":
		"ⵉⵖⴻⵡⵡⴰⵔⴻⵏ ⵉⵣⵎⴻⵔ ⵓⵔ ⵉⵍⵉ ⵍⵓⴰⴷⴻⴷ. ⴰⵎⴻⵣⵡⴻⵔ ⴰⵣⴰⵍⴻⵏ ⵔⴰⴷ ⵉⵍⵉ ⵓⵙⴻⴷ.",
	"startup.rootMissing": "HTML element ⵙ ID “root” ⴷ ⵉⵅⵚⵚⴰ.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
