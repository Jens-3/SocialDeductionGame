// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { loadGuiLanguage } from "../src/gui/i18n/translate";
import { ModalDialog } from "../src/gui/ModalDialog";
import { NewGameScreen } from "../src/gui/NewGameScreen";
import { TutorialEntry, TutorialScreen } from "../src/gui/TutorialScreen";

afterEach(cleanup);

it.each([
	["de", "English", "Deutsch", "Run Your First Game", "Zurück"],
	["en", "Deutsch", "English", "Deine erste Partie leiten", "Back"],
])(
	"focuses the button for the previous tutorial language after switching from %s",
	async (language, switchLabel, previousLanguageLabel, targetTitle, backLabel) => {
		const user = userEvent.setup();
		render(<TutorialEntry language={language} />);
		const entry = screen.getByRole("button", { name: "Tutorial" });
		await user.click(entry);
		expect(document.activeElement).toBe(
			within(screen.getByRole("dialog")).getByRole("button", {
				name: backLabel,
			}),
		);
		await user.tab();
		expect(document.activeElement).toBe(
			screen.getByRole("button", { name: switchLabel }),
		);
		await user.keyboard("{Enter}");
		const dialog = screen.getByRole("dialog", { name: targetTitle });
		expect(document.activeElement).toBe(
			within(dialog).getByRole("button", { name: previousLanguageLabel }),
		);
		await user.keyboard("{Enter}");
		expect(document.activeElement).toBe(
			within(dialog).getByRole("button", { name: switchLabel }),
		);
		await user.tab();
		expect(document.activeElement).toBe(within(dialog).getAllByRole("link")[0]);
		await user.keyboard("{Escape}");
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(entry);
	},
);

it("preserves entered game details when returning from the tutorial", async () => {
	render(<NewGameScreen onBack={vi.fn()} />);
	const name = await screen.findByTestId<HTMLInputElement>("new-game-name");
	fireEvent.change(name, { target: { value: "Unsere Partie" } });
	fireEvent.click(screen.getByRole("button", { name: "Tutorial" }));
	expect(
		screen.getByRole("heading", {
			name: "1.1 Regelwerk bzw. Vorlage auswählen",
		}),
	).toBeTruthy();
	expect(
		screen.getByRole("heading", {
			name: "2.6 Lebenszustand und Status verwalten",
		}),
	).toBeTruthy();
	const dialog = screen.getByRole("dialog");
	fireEvent.keyDown(dialog, { key: "Escape" });
	expect(screen.queryByRole("dialog")).toBeNull();
	expect(name.value).toBe("Unsere Partie");
});

it("closes only the tutorial when opened from another dialog", () => {
	const closeMenu = vi.fn();
	render(
		<ModalDialog open onClose={closeMenu} label="Spielmenü">
			<TutorialEntry language="en" />
		</ModalDialog>,
	);
	fireEvent.click(screen.getByRole("button", { name: "Tutorial" }));
	fireEvent.keyDown(
		screen.getByRole("dialog", { name: "Run Your First Game" }),
		{ key: "Escape" },
	);
	expect(closeMenu).not.toHaveBeenCalled();
	expect(screen.getByRole("dialog", { name: "Spielmenü" })).toBeTruthy();
	expect(
		screen.queryByRole("dialog", { name: "Run Your First Game" }),
	).toBeNull();
});

it.each([
	["de", "de", "Deine erste Partie leiten"],
	["de-DE", "de", "Deine erste Partie leiten"],
	["de-AT", "de", "Deine erste Partie leiten"],
	["de-CH", "de", "Deine erste Partie leiten"],
	["DE_ch", "de", "Deine erste Partie leiten"],
	["en", "en", "Run Your First Game"],
	["en-US", "en", "Run Your First Game"],
	["fr", "en", "Run Your First Game"],
	["", "en", "Run Your First Game"],
	["invalid-language-tag", "en", "Run Your First Game"],
])(
	"selects the tutorial language for %s",
	(language, contentLanguage, title) => {
		const { container } = render(
			<TutorialScreen language={language} onBack={vi.fn()} />,
		);
		expect(screen.getByRole("dialog", { name: title })).toBeTruthy();
		expect(container.querySelector("article")?.lang).toBe(contentLanguage);
		expect(
			container.querySelector("header [aria-current]")?.parentElement?.lang,
		).toBe(contentLanguage);
	},
);

it.each([
	[
		"de-CH",
		"Deine erste Partie leiten",
		"English",
		"Run Your First Game",
		"Zurück",
	],
	[
		"fr",
		"Run Your First Game",
		"Deutsch",
		"Deine erste Partie leiten",
		"Retour",
	],
])(
	"switches only tutorial content and resets on reopening for %s",
	async (language, initialTitle, targetLanguage, targetTitle, backLabel) => {
		await loadGuiLanguage(language);
		const documentLanguage = document.documentElement.lang;
		render(<TutorialEntry language={language} />);
		const entry = screen.getByRole("button");
		fireEvent.click(entry);
		expect(screen.getByRole("dialog", { name: initialTitle })).toBeTruthy();
		fireEvent.click(screen.getByRole("button", { name: targetLanguage }));
		const dialog = screen.getByRole("dialog", { name: targetTitle });
		expect(
			within(dialog).queryByRole("button", { name: targetLanguage }),
		).toBeNull();
		expect(document.documentElement.lang).toBe(documentLanguage);
		fireEvent.click(within(dialog).getByRole("button", { name: backLabel }));
		expect(screen.queryByRole("dialog")).toBeNull();
		fireEvent.click(entry);
		expect(screen.getByRole("dialog", { name: initialTitle })).toBeTruthy();
	},
);
