// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScenarioEditorFactory } from "../src/application/scenarioEditor";
import {
	createGuiTranslator,
	loadGuiLanguage,
} from "../src/gui/i18n/translate";
import { CurrentGameEditorScreen } from "../src/gui/ScenarioLibrary";
import { createTestGame, createTestLoadedGameDocument } from "./fixtures";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("Rollen-Editor: Emoji-Suche", () => {
	it.each([
		{
			language: "de",
			pick: "Emoji auswählen",
			searchLabel: "Emoji-Suche",
			placeholder: "Emojis suchen",
			noResults: "Keine passenden Emojis gefunden.",
			shield: "Schutzschild",
			neutral: "Hautfarbe: neutral",
			clear: "Suchfeld leeren",
		},
		{
			language: "en",
			pick: "Select an emoji",
			searchLabel: "Emoji search",
			placeholder: "Search emojis",
			noResults: "No matching emojis found.",
			shield: "shield",
			neutral: "Skin tone: neutral",
			clear: "Clear search field",
		},
		{
			language: "fr",
			pick: "Select an emoji",
			searchLabel: "Emoji search",
			placeholder: "Search emojis",
			noResults: "No matching emojis found.",
			shield: "shield",
			neutral: "Skin tone: neutral",
			clear: "Clear search field",
		},
		{
			language: "xh",
			pick: "Select an emoji",
			searchLabel: "Emoji search",
			placeholder: "Search emojis",
			noResults: "No matching emojis found.",
			shield: "shield",
			neutral: "Skin tone: neutral",
			clear: "Clear search field",
		},
	])(
		"$language: verwendet GUI-Texte und findet Schild/Shield ohne Auswahl",
		async ({
			language,
			pick,
			searchLabel,
			placeholder,
			noResults,
			shield,
			neutral,
			clear,
		}) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			if (language === "fr" || language === "xh") {
				pick = t("emoji.pick");
				searchLabel = t("emoji.search_label");
				placeholder = t("emoji.search");
				noResults = t("emoji.no_results");
				neutral = t("emoji.skinTone.neutral");
				clear = t("emoji.clear_search");
			}
			// Only browser observation and file transport are adapted for jsdom.
			// The editor, picker, search engine and shipped JSON data are real.
			vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
				350,
			);
			vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockImplementation(
				function (this: HTMLElement) {
					return this.getAttribute("data-epr-part") === "viewport" ? 380 : 0;
				},
			);
			vi.stubGlobal(
				"IntersectionObserver",
				class {
					constructor(private callback: IntersectionObserverCallback) {}
					observe(target: Element) {
						this.callback(
							[
								{
									target,
									isIntersecting: true,
									intersectionRatio: 1,
									boundingClientRect: target.getBoundingClientRect(),
									intersectionRect: target.getBoundingClientRect(),
									rootBounds: null,
									time: 0,
								},
							],
							this as unknown as IntersectionObserver,
						);
					}
					unobserve() {}
					disconnect() {}
				},
			);
			vi.stubGlobal(
				"fetch",
				vi.fn((url: string) => {
					throw new Error(`Unexpected picker HTTP request: ${url}`);
				}),
			);
			const game = createTestGame();
			const original = JSON.stringify(game);
			const onSave = vi.fn();
			const onCancel = vi.fn();
			render(
				<CurrentGameEditorScreen
					game={createTestLoadedGameDocument(game, {
						id: game.id,
						name: game.name,
					})}
					editorFactory={new ScenarioEditorFactory()}
					language={language}
					onSave={onSave}
					onCancel={onCancel}
				/>,
			);
			fireEvent.click(
				screen.getByRole("button", { name: t("scenarioEditor.roles") }),
			);
			fireEvent.click(screen.getByRole("button", { name: /^Seer/ }));
			const heading = screen.getByRole("heading", {
				name: t("scenarioEditor.editDetails"),
			});
			const form = heading.closest("form");
			if (!form) throw new Error("Rollenformular fehlt");
			const editor = within(form);
			const input = editor.getByTestId<HTMLInputElement>(
				"scenario-object-unicode",
			);
			const initialSymbol = input.value;
			const preview = editor.getByLabelText(t("scenarioEditor.unicodePreview"));
			const initialPreview = preview.textContent;
			fireEvent.click(editor.getByText(pick, { exact: true }));
			const search = await editor.findByRole<HTMLInputElement>("textbox", {
				name: searchLabel,
			});
			expect(search.placeholder).toBe(placeholder);
			expect(
				editor.getByRole("tab", {
					name: t("emoji.category.objects"),
				}),
			).toBeDefined();
			expect(editor.getByRole("button", { name: neutral })).toBeDefined();

			for (const query of ["Schild", "Shield"]) {
				// Reject stale results: first wait until a non-matching search is empty.
				fireEvent.change(search, {
					target: { value: "smoke-no-matching-emoji-987654" },
				});
				await waitFor(() =>
					expect(editor.queryAllByRole("gridcell")).toHaveLength(0),
				);
				expect(
					await editor.findByText(noResults, { selector: '[role="status"]' }),
				).toBeDefined();
				expect(editor.getByRole("button", { name: clear })).toBeDefined();
				fireEvent.change(search, { target: { value: query } });
				// A grid result is required: preview text or a hidden emoji cannot pass.
				const result = await editor.findByRole("gridcell", {
					name: shield,
				});
				expect(
					result.textContent?.normalize("NFC").replaceAll("\uFE0F", ""),
				).toBe("🛡");
				expect(result.closest('[role="grid"]')).not.toBeNull();
				expect(result.closest("[hidden], [aria-hidden='true']")).toBeNull();
				expect(window.getComputedStyle(result).display).not.toBe("none");
				expect(window.getComputedStyle(result).visibility).toBe("visible");
				// Searching must not select an emoji or submit the role form.
				expect(input.value).toBe(initialSymbol);
				expect(preview.textContent).toBe(initialPreview);
				expect(onSave).not.toHaveBeenCalled();
			}

			fireEvent.click(editor.getByRole("button", { name: t("common.cancel") }));
			await waitFor(() =>
				expect(
					screen.queryByRole("heading", {
						name: t("scenarioEditor.editDetails"),
					}),
				).toBeNull(),
			);
			expect(JSON.stringify(game)).toBe(original);
			expect(onSave).not.toHaveBeenCalled();
			expect(onCancel).not.toHaveBeenCalled();
		},
	);
});
