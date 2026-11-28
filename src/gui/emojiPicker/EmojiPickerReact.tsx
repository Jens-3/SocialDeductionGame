import {
	CategoryNav,
	EmojiStyle,
	Empty,
	List,
	LoadError,
	Loading,
	Preview,
	Root,
	Search,
	SkinTone,
	useEmojiDataState,
	useSearchState,
	Viewport,
} from "emoji-picker-react/primitives";
import { useMemo } from "react";
import { createGuiTranslator } from "../i18n/translate";
import { type EmojiPickerProps, pickerCategories } from "./settings";

export default function EmojiPickerReact({
	config,
	language,
	theme,
	onSelect,
}: EmojiPickerProps) {
	const t = createGuiTranslator(language);
	const emojiData = useMemo(
		() => ({ ...config.reactData, categories: pickerCategories(language) }),
		[config.reactData, language],
	);
	return (
		<Root
			appearance="default"
			className="role-symbol-emoji-picker"
			emojiData={emojiData}
			emojiStyle={EmojiStyle.NATIVE}
			colorScheme={theme}
			style={{ width: "100%", height: 380 }}
			autoFocusSearch={false}
			labels={{
				searchPlaceholder: t("emoji.search"),
				searchLabel: t("emoji.search_label"),
				searchResultsNone: t("emoji.no_results"),
				searchClear: t("emoji.clear_search"),
				// Positive counts are announced by our CLDR-aware status below.
				searchResultsOne: "",
				searchResultsMany: "",
				categoryNavigation: t("emoji.category_navigation"),
				reactions: t("emoji.reactions"),
				expandReactions: t("emoji.expand_reactions"),
				loading: t("emoji.loading"),
				loadingError: t("emoji.loading_error"),
				retryLoading: t("emoji.retry_loading"),
				skinToneNeutral: t("emoji.skinTone.neutral"),
				skinToneLight: t("emoji.skinTone.light"),
				skinToneMediumLight: t("emoji.skinTone.mediumLight"),
				skinToneMedium: t("emoji.skinTone.medium"),
				skinToneMediumDark: t("emoji.skinTone.mediumDark"),
				skinToneDark: t("emoji.skinTone.dark"),
			}}
			previewConfig={{ defaultCaption: t("emoji.pick") }}
			onEmojiClick={(emoji) => onSelect(emoji.emoji)}
		>
			<div className="epr-header">
				<Search>
					<SkinTone />
				</Search>
				<CategoryNav />
			</div>
			<Viewport>
				<List />
				<Empty />
				<Loading />
				<LoadError />
			</Viewport>
			<Preview />
			<SearchResultStatus language={language} />
		</Root>
	);
}

function SearchResultStatus({ language }: { language: string }) {
	const { resultCount } = useSearchState();
	const { loading, error } = useEmojiDataState();
	const t = createGuiTranslator(language);
	return (
		<span
			role="status"
			aria-live="polite"
			aria-atomic="true"
			className="role-symbol-picker-status"
		>
			{!loading && !error && resultCount !== null && resultCount > 0
				? t("emoji.results", { count: resultCount })
				: ""}
		</span>
	);
}
