// Inherit shared translations; keep only regional differences here.
import type { GuiTranslationKey } from "./de";
import { persianGuiMessages } from "./fa";
import type { GuiTranslationMessage } from "./messages";

export const dariGuiMessages = {
	...persianGuiMessages,
	"audio.title": "صوتی",
	"audio.description":
		"موسیقی ملایم در جریان روز و شب، با صداهای کوتاه زمانیکه فازها تغییر میکنند.",
	"audio.music": "موسیقی پس زمینه",
	"audio.effectsVolume": "حجم جلوه های صوتی",
	"audio.start": "صوت را شروع کنید",
	"audio.unavailable": "صدا در این دستگاه موجود نیست.",
	"common.import": "وارد کردن",
	"common.export": "صادر کردن",
	"common.cancelImport": "لغو وارد کردن",
	"common.ok": "تایید",
	"emoji.search": "جستجوی ایموجی ها",
	"emoji.search_label": "جستجوی ایموجی",
	"emoji.pick": "یک ایموجی را انتخاب کنید",
	"emoji.clear_search": "ساحه جستجو را پاک کنید",
	"emoji.results": {
		plural: {
			one: "{count} نتیجه جستجو",
			other: "{count} نتیجه جستجو",
		},
	},
	"emoji.category_navigation": "کتگوری های ایموجی",
	"emoji.reactions": "واکنش های ایموجی",
	"emoji.expand_reactions": "تمام ایموجی ها را نشان دهید",
	"emoji.loading": "بارگذاری انتخاب کننده ایموجی ...",
	"emoji.loading_error": "انتخاب کننده ایموجی بارگذاری شده نمیتوانست.",
	"emoji.skinTone.mediumLight": "تن پوست: روشن متوسط",
	"emoji.skinTone.mediumDark": "رنگ پوست: متوسط تاریک",
	"emoji.skinTone.dark": "رنگ پوست: تاریک",

	"emoji.category.objects": "اشیا",
	"emoji.category.symbols": "سمبول ها",
	"emoji.category.suggested": "بطور مکرر استفاده میشود",
	"emoji.category.suggested_recent": "اخیراً استفاده شده",
	"newGame.useTemplate": "استفاده از قالب ({count})",
	"newGame.template": "قالب",
	"newGame.noTemplates": "هیچ قالبیی موجود نیست.",
	"newGame.noTemplateSelected": "هیچ قالبیی انتخاب نشده است.",
	"loadGame.search": "جستجوی بازی‌های ذخیره‌شده",
	"loadGame.repairImportQuestion": "فایل واردشده تعمیر شود؟",
	"loadGame.importedFile": "فایل واردشده",
	"loadGame.duplicateToAvailableName": "یک کاپی با یک نام استفاده نشده بسازید",
	"scenarios.filter.templates": "قالبها",
	"scenarios.template": "قالب",
	"scenarios.ruleSetTeams": {
		plural: {
			one: "{count} تیم",
			other: "{count} تیم ها",
		},
	},
	"scenarios.ruleSetRoles": {
		plural: {
			one: "{count} نقش",
			other: "{count} نقش ها",
		},
	},
	"scenarios.exportUnsupported":
		"فضای ذخیره‌سازی فعلی از صادر کردن پشتیبانی نمی‌کند.",
	"scenarios.exported": "«{name}» صادر شد.",
	"scenarios.detailExported": "سناریو صادر شد.",
	"scenarios.restoredRestriction":
		"قالبی بازیابی‌شده فقط می‌تواند تکثیر یا صادر شود.",
	"scenarios.repairImportQuestion": "فایل واردشده تعمیر شود؟",
	"scenarios.templateExists": "قالب از قبل وجود دارد",
	"scenarios.importedObject": "شیء واردشده",
	"settings.seatCircleNorthFirst":
		"چوکی اول را در بالای چارت دایروی نشستن قرار دهید.",
	"settings.seatCircleNorthLast":
		"آخرین چوکی را در بالای چارت دایروی نشستن قرار دهید.",
	"settings.seatCircleCounterClockwise":
		"چوکی ها را در اطراف دایره خلاف عقربه های ساعت تنظیم کنید.",
	"settings.exportLibrary": "صادر کردن کتابخانه",
	"settings.licenseSummaryDisclaimer":
		"این فقط یک خلاصه است، نه یک جاگزین برای متن کامل جواز. متن کامل جواز حکومت میکند.",
	"settings.viewLicense": "مشاهده جواز",
	"settings.feedback": "نظر جوابیه",
	"settings.licenseNotice":
		"هیچ ضمانت ارائه نشده است. شما میتوانید این سافتویر را تحت شرایط AGPL-3.0-only استفاده، اصلاح و توزیع مجدد کنید.",
	"settings.importedStorageVersion": "storageVersion واردشده",
	"settings.importValidOnly": "فقط موارد معتبر را وارد کردن کن",
	"success.imported.game": "بازی ذخیره‌شده «{name}» وارد شد.",
	"success.imported.template": "قالبی «{name}» وارد شد.",
	"success.imported.ruleSet": "مجموعه قوانین «{name}» وارد شد.",
	"success.imported.library": "کتابخانه وارد شد.",
	"success.recovered.template": "قالبی «{name}» بازیابی شد.",
	"success.repaired.template": "قالبی «{name}» تعمیر شد.",
	"game.menu.saveAsTemplate": "ذخیره بازی به‌عنوان قالب",
	"recovery.kind.template": "قالب",
	"recovery.exportBrokenFile": "صادر کردن فایل آسیب‌دیده",
	"recovery.exportObject": "صادر کردن شیء",
	"recovery.reason.invalidTemplate": "JSON یک قالبی معتبر نیست.",
	"recovery.library.export": "صادر کردن کتابخانه",
	"roleDistribution.error.teamHasNoRoles": {
		plural: {
			one: 'توزیع نقش ناکام شد: {count} بازیکن برای تیم "{teamName}" درخواست شد، مگر تیم هیچ نقشی ندارد.',
			other:
				'توزیع نقش ناکام شد: {count} بازیکنان برای تیم "{teamName}" درخواست شد، مگر تیم هیچ نقشی ندارد.',
		},
	},
	"roleDistribution.error.insufficientDistinctRoles": {
		plural: {
			one: 'توزیع نقش ناکام شد: {requestedCount} بازیکنان برای تیم "{teamName}" درخواست شد، مگر فقط {count} نقش متمایز وجود دارد و هیچ نقش قابل تکرار وجود ندارد.',
			other:
				'توزیع نقش ناکام شد: {requestedCount} بازیکنان برای تیم "{teamName}" درخواست شد، مگر فقط {count} نقش های متمایز وجود دارد و هیچ نقش قابل تکرار وجود ندارد.',
		},
	},
	"scenarioEditor.saveAsNewTemplate": "ذخیره تغییر به‌عنوان قالبی جدید",
	"scenarioEditor.newGameFromTemplate": "بازی جدید از این قالب",
	"scenarioEditor.unsavedTemplate": "قالب هنوز ذخیره نشده است.",
	"scenarioEditor.saveAndContinue": "Save & continue",
	"scenarioEditor.order": "فرمایش",
	"appError.saveTemplatesUnavailable": "قالبها قابل ذخیره‌سازی نیستند.",
} satisfies Record<GuiTranslationKey, GuiTranslationMessage>;
