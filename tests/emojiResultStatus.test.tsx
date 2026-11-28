// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import EmojiPickerReact from "../src/gui/emojiPicker/EmojiPickerReact";
import {
	assemblePickerConfig,
	type SharedEmojis,
} from "../src/gui/emojiPicker/settings";
import {
	createGuiTranslator,
	loadGuiLanguage,
} from "../src/gui/i18n/translate";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("emoji search result plural announcements", () => {
	it.each(["de", "ja", "ar", "ru"])(
		"uses the actual count and app plural rules for %s",
		async (language) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
				350,
			);
			vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(
				380,
			);
			vi.stubGlobal(
				"IntersectionObserver",
				class {
					observe() {}
					unobserve() {}
					disconnect() {}
				},
			);
			const config = assemblePickerConfig(
				"en",
				JSON.parse(
					readFileSync("src/gui/emojiPicker/shared-emojis.json", "utf8"),
				) as SharedEmojis,
			);
			const counts = [1, 2, 3, 11, 21, 100];
			const emojis = config.reactData.emojis.smileys_people
				.slice(0, 100)
				.map((emoji, index) => ({
					...emoji,
					n: counts
						.filter((count) => index < count)
						.map((count) => `probe${count}x`),
				}));
			config.reactData.emojis = { smileys_people: emojis };
			const onSelect = vi.fn();
			const { container } = render(
				<EmojiPickerReact
					config={config}
					language={language}
					theme="dark"
					onSelect={onSelect}
				/>,
			);
			expect(container.querySelector(".epr-theme-dark")).not.toBeNull();
			const search = screen.getByRole("textbox", {
				name: t("emoji.search_label"),
			});
			for (const count of counts) {
				fireEvent.change(search, { target: { value: `probe${count}x` } });
				expect(
					await screen.findByText(t("emoji.results", { count }), {
						selector: '[role="status"]',
					}),
				).toBeDefined();
				expect(
					screen.getAllByRole("status").filter((node) => node.textContent),
				).toHaveLength(1);
			}
			fireEvent.change(search, { target: { value: "non-matching-probe" } });
			expect(
				await screen.findByText(t("emoji.no_results"), {
					selector: '[role="status"]',
				}),
			).toBeDefined();
			expect(onSelect).not.toHaveBeenCalled();
		},
		15_000,
	);
});
