import type Picker from "emoji-picker-react";
import type { Categories } from "emoji-picker-react";
import type { ComponentProps } from "react";
import { useSyncExternalStore } from "react";
import { createGuiTranslator } from "../i18n/translate";

export function pickerLocale(language: string): string {
	const locale = language.toLowerCase();
	// Only emoji display names depend on these two datasets. Category labels
	// use the complete GUI language independently of this cache key.
	return locale.split("-")[0] === "de" ? "de" : "en";
}

export type PickerConfig = {
	locale: string;
	reactData: Exclude<
		NonNullable<ComponentProps<typeof Picker>["emojiData"]>,
		(...args: never[]) => unknown
	>;
};

export type SharedEmojis = PickerConfig["reactData"]["emojis"];
export type EmojiNames = Record<string, string>;

export function pickerCategories(
	language: string,
): PickerConfig["reactData"]["categories"] {
	const t = createGuiTranslator(language);
	const named = (category: `${Categories}`, name: string) => ({
		category: category as Categories,
		name,
	});
	const categories = {
		smileys_people: named("smileys_people", t("emoji.category.smileys_people")),
		animals_nature: named("animals_nature", t("emoji.category.animals_nature")),
		food_drink: named("food_drink", t("emoji.category.food_drink")),
		travel_places: named("travel_places", t("emoji.category.travel_places")),
		activities: named("activities", t("emoji.category.activities")),
		objects: named("objects", t("emoji.category.objects")),
		symbols: named("symbols", t("emoji.category.symbols")),
		flags: named("flags", t("emoji.category.flags")),
		suggested: named("suggested", t("emoji.category.suggested")),
		custom: named("custom", t("emoji.category.custom")),
		suggested_recent: {
			category: "suggested",
			name: t("emoji.category.suggested_recent"),
		},
		preview_mood: {
			category: "preview_mood",
			name: t("emoji.category.preview_mood"),
		},
	};
	return categories;
}

function emojiKey(unified: string): string {
	return unified
		.toUpperCase()
		.split("-")
		.filter((part) => part !== "FE0F")
		.join("-");
}

// The picker uses the last search name as its display label.
function withDisplayLabel(names: string[], label: string): string[] {
	return [...names.filter((name) => name !== label), label];
}

export function assemblePickerConfig(
	language: string,
	emojis: SharedEmojis,
	emojiNames?: EmojiNames,
): PickerConfig {
	// Most languages only replace categories and share the prepared inventory.
	// German display names copy only localized entries, preserving all search terms.
	const inventory = emojiNames
		? Object.fromEntries(
				Object.entries(emojis).map(([category, entries]) => [
					category,
					entries.map((emoji) => {
						const label = emojiNames[emojiKey(emoji.u)];
						return label
							? { ...emoji, n: withDisplayLabel(emoji.n, label) }
							: emoji;
					}),
				]),
			)
		: emojis;
	return {
		locale: pickerLocale(language),
		reactData: { categories: pickerCategories(language), emojis: inventory },
	};
}

let preparedEmojis: Promise<SharedEmojis> | undefined;
const configs = new Map<string, Promise<PickerConfig>>();

export function retainPickerLanguage(language: string): void {
	const currentLocale = pickerLocale(language);
	for (const locale of configs.keys()) {
		if (locale !== currentLocale) configs.delete(locale);
	}
}

export function loadPickerConfig(locale: string): Promise<PickerConfig> {
	locale = pickerLocale(locale);
	let config = configs.get(locale);
	if (!config) {
		// emoji:build already merges and deduplicates all search names.
		preparedEmojis ??= import("./shared-emojis.json").then(
			(module) => module.default as SharedEmojis,
		);
		config = Promise.all([
			locale === "de"
				? import("./de-names.json").then(
						(module) => module.default as EmojiNames,
					)
				: undefined,
			preparedEmojis,
		]).then(([names, emojis]) => assemblePickerConfig(locale, emojis, names));
		configs.set(locale, config);
	}
	return config;
}

function subscribeTheme(notify: () => void) {
	const observer = new MutationObserver(notify);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});
	return () => observer.disconnect();
}
export function usePickerTheme(): "light" | "dark" {
	return useSyncExternalStore(
		subscribeTheme,
		() =>
			document.documentElement.dataset.theme === "light" ? "light" : "dark",
		() => "dark",
	);
}

export type EmojiPickerProps = {
	config: PickerConfig;
	language: string;
	theme: "light" | "dark";
	onSelect: (emoji: string) => void;
};
