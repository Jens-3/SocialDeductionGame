// @vitest-environment jsdom
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
	assemblePickerConfig,
	type EmojiNames,
	pickerCategories,
	pickerLocale,
	type SharedEmojis,
} from "../src/gui/emojiPicker/settings";
import { germanGuiMessages } from "../src/gui/i18n/de";
import { englishGuiMessages } from "../src/gui/i18n/en";
import { guiMessagesByLanguageTag } from "../src/gui/i18n/registry";
import { loadGuiLanguage } from "../src/gui/i18n/translate";

function config(locale: string) {
	const emojis = JSON.parse(
		readFileSync("src/gui/emojiPicker/shared-emojis.json", "utf8"),
	) as SharedEmojis;
	const names =
		pickerLocale(locale) === "de"
			? (JSON.parse(
					readFileSync("src/gui/emojiPicker/de-names.json", "utf8"),
				) as EmojiNames)
			: undefined;
	return assemblePickerConfig(locale, emojis, names);
}
function shield(locale: string) {
	return Object.values(config(locale).reactData.emojis)
		.flat()
		.find((emoji) => emoji.u.startsWith("1f6e1"));
}
async function freshLoader() {
	vi.resetModules();
	const shared = vi.fn(() => ({
		default: JSON.parse(
			readFileSync("src/gui/emojiPicker/shared-emojis.json", "utf8"),
		) as SharedEmojis,
	}));
	const names = vi.fn(() => ({
		default: JSON.parse(
			readFileSync("src/gui/emojiPicker/de-names.json", "utf8"),
		) as EmojiNames,
	}));
	vi.doMock("../src/gui/emojiPicker/shared-emojis.json", shared);
	vi.doMock("../src/gui/emojiPicker/de-names.json", names);
	vi.stubGlobal(
		"fetch",
		vi.fn(() => {
			throw new Error("Picker data must use dynamic imports");
		}),
	);
	const { loadPickerConfig: load, retainPickerLanguage: retain } = await import(
		"../src/gui/emojiPicker/settings"
	);
	return { load, retain, shared, names };
}

describe("emoji picker data", () => {
	beforeAll(() => loadGuiLanguage("fr"));
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.doUnmock("../src/gui/emojiPicker/shared-emojis.json");
		vi.doUnmock("../src/gui/emojiPicker/de-names.json");
	});
	it("provides all emoji UI messages in every language and preserves reference texts and count placeholders", () => {
		const keys = Object.keys(englishGuiMessages).filter((key) =>
			key.startsWith("emoji."),
		) as Array<keyof typeof englishGuiMessages>;
		expect(keys).toHaveLength(30);
		for (const [language, messages] of Object.entries(
			guiMessagesByLanguageTag,
		)) {
			for (const key of keys) {
				if (key !== "emoji.results") {
					expect(messages[key], `${language}.${key}`).toBeTypeOf("string");
					expect(messages[key], `${language}.${key}`).not.toBe("");
				}
				if (language === "de" || language === "en")
					expect(messages[key], `${language}.${key}`).toEqual(
						(language === "de" ? germanGuiMessages : englishGuiMessages)[key],
					);
			}
			const results = messages["emoji.results"];
			expect(typeof results).toBe("object");
			if (typeof results !== "string")
				for (const template of Object.values(results.plural))
					expect(template).toContain("{count}");
		}
	});
	it("imports shared data lazily once and German names only when German is opened", async () => {
		const { load, shared, names } = await freshLoader();
		expect(shared).not.toHaveBeenCalled();
		expect(names).not.toHaveBeenCalled();
		const english = await load("en");
		expect(shared).toHaveBeenCalledTimes(1);
		expect(names).not.toHaveBeenCalled();
		const results = await Promise.all([load("de"), load("en"), load("fr")]);
		expect(shared).toHaveBeenCalledTimes(1);
		expect(names).toHaveBeenCalledTimes(1);
		expect(results[1]).toBe(english);
		for (const result of results) {
			const emoji = Object.values(result.reactData.emojis)
				.flat()
				.find((entry) => entry.u.startsWith("1f6e1"));
			expect(emoji?.n.join(" ").toLowerCase()).toContain("shield");
			expect(emoji?.n.join(" ").toLowerCase()).toContain("schild");
		}
		expect(results[1].reactData.emojis).toBe(results[2].reactData.emojis);
		expect(results[0].reactData.emojis).not.toBe(results[1].reactData.emojis);
		const englishShield = Object.values(results[1].reactData.emojis)
			.flat()
			.find((entry) => entry.u.startsWith("1f6e1"));
		expect(englishShield?.n.at(-1)).toBe("shield");
		expect(config("fr").reactData.emojis).toEqual(results[2].reactData.emojis);
	});
	it("stores only shared inventory and German names, and obtains categories from GUI messages", () => {
		expect(
			readdirSync("src/gui/emojiPicker")
				.filter((name) => name.endsWith(".json"))
				.sort(),
		).toEqual(["de-names.json", "shared-emojis.json"]);
		expect(
			readdirSync("src/gui/emojiPicker", { withFileTypes: true }).some(
				(entry) => entry.isDirectory(),
			),
		).toBe(false);
		expect(shield("fr")?.n.at(-1)).toBe("shield");
		expect(pickerCategories("de").objects?.name).toBe(
			germanGuiMessages["emoji.category.objects"],
		);
		expect(pickerCategories("fr").objects?.name).not.toBe(
			pickerCategories("en").objects?.name,
		);
		expect(pickerCategories("jbn").objects?.name).toBe(
			englishGuiMessages["emoji.category.objects"],
		);
	});
	it("retains only the selected locale without reloading shared data", async () => {
		const { load, retain, shared, names } = await freshLoader();
		retain("de-DE");
		expect(shared).not.toHaveBeenCalled();
		expect(names).not.toHaveBeenCalled();
		const german = load("de");
		const english = load("en");
		const french = load("fr");
		const [germanConfig, englishConfig, frenchConfig] = await Promise.all([
			german,
			english,
			french,
		]);
		expect(englishConfig.reactData.emojis).toBe(frenchConfig.reactData.emojis);
		retain("de-DE");
		expect(load("de")).toBe(german);
		const englishReloaded = load("en");
		const frenchReloaded = load("fr");
		expect(englishReloaded).not.toBe(english);
		expect(frenchReloaded).not.toBe(french);
		const [reloadedEnglishConfig, reloadedFrenchConfig] = await Promise.all([
			englishReloaded,
			frenchReloaded,
		]);
		expect(reloadedEnglishConfig.reactData.emojis).toBe(
			englishConfig.reactData.emojis,
		);
		expect(reloadedFrenchConfig.reactData.emojis).toBe(
			englishConfig.reactData.emojis,
		);
		retain("xh");
		expect(load("en")).toBe(englishReloaded);
		const germanReloaded = load("de");
		expect(germanReloaded).not.toBe(german);
		const reloadedGermanConfig = await germanReloaded;
		const findShield = (data: SharedEmojis) =>
			Object.values(data)
				.flat()
				.find((entry) => entry.u.startsWith("1f6e1"));
		expect(findShield(germanConfig.reactData.emojis)?.n).toEqual(
			findShield(reloadedGermanConfig.reactData.emojis)?.n,
		);
		expect(findShield(reloadedGermanConfig.reactData.emojis)?.n.at(-1)).toBe(
			findShield(germanConfig.reactData.emojis)?.n.at(-1),
		);
		expect(findShield(englishConfig.reactData.emojis)?.n.at(-1)).toBe("shield");
		expect(shared).toHaveBeenCalledTimes(1);
		expect(names).toHaveBeenCalledTimes(1);
	});
	it("ships deduplicated search names in the inventory without a separate search file", () => {
		expect(existsSync("public/emoji-data")).toBe(false);
		for (const emoji of Object.values(config("en").reactData.emojis).flat()) {
			expect(emoji.n.length, emoji.u).toBeGreaterThan(0);
			expect(new Set(emoji.n).size, emoji.u).toBe(emoji.n.length);
		}
	});
	it("applies German labels without losing prepared search terms or mutating shared names", () => {
		const prepared = config("en").reactData.emojis;
		const before = structuredClone(prepared);
		const localized = JSON.parse(
			readFileSync("src/gui/emojiPicker/de-names.json", "utf8"),
		) as EmojiNames;
		const german = assemblePickerConfig("de", prepared, localized);
		const germanShield = Object.values(german.reactData.emojis)
			.flat()
			.find((emoji) => emoji.u.startsWith("1f6e1"));
		expect(germanShield?.n).toContain("shield");
		expect(germanShield?.n.map((name) => name.toLowerCase())).toContain(
			"schild",
		);
		expect(germanShield?.n.at(-1)).toBe(localized["1F6E1"]);
		expect(prepared).toEqual(before);
	});
	it("does not restore an evicted locale when its pending import completes", async () => {
		vi.resetModules();
		let finishGerman: ((module: { default: EmojiNames }) => void) | undefined;
		vi.doMock(
			"../src/gui/emojiPicker/de-names.json",
			() =>
				new Promise((resolve) => {
					finishGerman = resolve;
				}),
		);
		const { loadPickerConfig: load, retainPickerLanguage: retain } =
			await import("../src/gui/emojiPicker/settings");
		const german = load("de");
		await vi.waitFor(() => expect(finishGerman).toBeDefined());
		retain("en");
		finishGerman?.({
			default: JSON.parse(
				readFileSync("src/gui/emojiPicker/de-names.json", "utf8"),
			) as EmojiNames,
		});
		await german;
		const reloaded = load("de");
		expect(reloaded).not.toBe(german);
		await reloaded;
	});
	it("resolves regional locales and falls back to English", () => {
		expect(pickerLocale("de-DE")).toBe("de");
		expect(pickerLocale("en-US")).toBe("en");
		expect(pickerLocale("fr-CA")).toBe("en");
		expect(pickerLocale("xh")).toBe("en");
	});
	for (const locale of ["de", "en", "fr"]) {
		it(`${locale}: supports German and English shield search terms`, () => {
			expect(shield(locale)?.n.join(" ").toLowerCase()).toContain("schild");
			expect(shield(locale)?.n.join(" ").toLowerCase()).toContain("shield");
		});
	}
	it("keeps localized display names and English fallback labels", () => {
		for (const locale of ["de", "en", "bn"]) {
			expect(config(locale)).not.toHaveProperty("i18n");
		}
		expect(shield("de")?.n.at(-1)?.toLowerCase()).toContain("schild");
		expect(shield("en")?.n.at(-1)).toBe("shield");
	});
});
