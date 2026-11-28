export type GuiPluralCategory = Intl.LDMLPluralRule;

export type GuiPluralMessage = Readonly<{
	// Integer-only overrides for noun changes not captured by CLDR categories.
	integerRanges?: readonly Readonly<{
		min: number;
		max: number;
		template: string;
	}>[];
	plural: Readonly<
		Partial<Record<GuiPluralCategory, string>> & { other: string }
	>;
}>;

export type GuiTranslationMessage = string | GuiPluralMessage;
