// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GamePreparationService } from "../src/application/gamePreparationService";
import type {
	GamePersistenceService,
	GameState,
} from "../src/application/gameUseCases";
import type { LibraryBrowseService } from "../src/application/libraryUseCases";
import { getDisplayName } from "../src/domain/localizedNames";
import { loadGuiLanguage } from "../src/gui/i18n/translate";
import { NewGameScreen } from "../src/gui/NewGameScreen";
import { decodeGameDocument } from "../src/serialization/gameDocument";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { createFixedDomainServices } from "./fixedClock";
import { createTestRuleSet } from "./fixtures";
import { missingRead } from "./storageReadResult";

afterEach(cleanup);

it.each([
	["de", "Deutsches Regelwerk", "2 Spieler", "Spieler"],
	["en-US", "English rules", "2 players", "Player"],
	["fr", "Règles françaises", "2 joueurs", "Joueur"],
	["it", "Regole italiane", "2 giocatori", "Giocatore"],
])(
	"hält die bei der Erstellung gewählten Namen für %s fest",
	async (language, ruleSetName, countLabel, playerLabel) => {
		await loadGuiLanguage(language);
		const ruleSet = createTestRuleSet();
		ruleSet.names = {
			de: "Deutsches Regelwerk",
			en: "English rules",
			fr: "Règles françaises",
			it: "Regole italiane",
		};
		const onGamePrepared = vi.fn<(game: GameState) => void>();
		const props = {
			onBack: vi.fn(),
			onGamePrepared,
			gamePreparationService: new GamePreparationService(
				createFixedDomainServices(),
			),
			libraryBrowseService: {
				listObjects: () => loadedList([ruleSet]),
				loadRuleSet: () => Promise.resolve(ruleSet),
			} as unknown as LibraryBrowseService,
		};
		const view = render(<NewGameScreen {...props} language={language} />);
		await waitFor(() =>
			expect(screen.getByRole<HTMLSelectElement>("combobox").value).toBe(
				ruleSet.id,
			),
		);
		fireEvent.change(screen.getByRole("spinbutton"), {
			target: { value: "2" },
		});
		fireEvent.click(
			screen.getByRole("button", {
				name:
					language === "de"
						? "Spiel vorbereiten"
						: language === "fr"
							? "Préparer la partie"
							: language === "it"
								? "Prepara partita"
								: "Prepare game",
			}),
		);
		await screen.findByTestId("role-distribution-manual");
		view.rerender(
			<NewGameScreen {...props} language={language === "de" ? "en" : "de"} />,
		);
		fireEvent.click(screen.getByTestId("role-distribution-manual"));
		await waitFor(() => expect(onGamePrepared).toHaveBeenCalledOnce());
		const game = onGamePrepared.mock.calls[0]?.[0];
		if (!game) throw new Error("Vorbereitetes Spiel fehlt");
		expect(game.name).toBe(`${ruleSetName} — 2026-07-14 — ${countLabel}`);
		expect(game.names).toBeUndefined();
		expect(game.playersById.p_player1?.name).toBe(`${playerLabel} 1`);
		expect(game.playersById.p_player2?.name).toBe(`${playerLabel} 2`);
		expect(game.playersById.p_player1?.names).toBeUndefined();
		const documents = new Map<string, Uint8Array>();
		const persistence = createTestObjectPersistence(
			{
				readInternal: (file) => {
					const bytes = documents.get(file.fileName);
					return Promise.resolve(
						bytes ? { status: "success", bytes } : missingRead(file),
					);
				},
				writeInternal: (file, bytes) => {
					documents.set(file.fileName, bytes);
					return Promise.resolve();
				},
			},
			createFixedDomainServices(),
		);
		await persistence.write.saveObject(game, { ansiFallbackLocale: language });
		expect(documents.size).toBe(1);
		const bytes = [...documents.values()][0];
		if (!bytes) throw new Error("Gespeicherte Spieldatei fehlt");
		const saved = decodeGameDocument(
			JSON.parse(new TextDecoder().decode(bytes)),
		);
		expect(saved.name).toBe(`${ruleSetName} — 2026-07-14 — ${countLabel}`);
		expect(saved.names).toBeUndefined();
		for (const displayLanguage of ["de", "en", "fr", "it"]) {
			expect(getDisplayName(saved, displayLanguage)).toBe(game.name);
		}
	},
);

it("bereinigt freien GUI-Text unmittelbar bei der Eingabe", async () => {
	const gameReadService = {
		listObjects: () => loadedList([]),
	} as unknown as GamePersistenceService;
	const libraryReadService = {
		listObjects: () =>
			loadedList([{ id: "ruleset_one", name: "Regelwerk 1", version: 1 }]),
	} as unknown as LibraryBrowseService;

	render(
		<NewGameScreen
			onBack={vi.fn()}
			gamePersistenceService={gameReadService}
			libraryBrowseService={libraryReadService}
		/>,
	);

	await screen.findByText("Regelwerk verwenden (1)");
	const input = screen.getByRole<HTMLInputElement>("textbox", {
		name: "Spielname",
	});
	fireEvent.change(input, { target: { value: "A\u202EB\tC" } });
	expect(input.value).toBe("AB C");
});

it.each([
	["gemerkte Vorauswahl", false],
	["ausdrückliche Auswahl aus der Detailansicht", true],
])("behandelt eine fehlende Vorlage bei %s", async (_label, explicit) => {
	const createGameFromTemplate = vi.fn(() =>
		Promise.reject(new Error("Test nach dem Aufruf beenden.")),
	);
	const gameReadService = {
		listObjects: () =>
			loadedList([
				{
					storageKey: "template_available.json",
					id: "template_available",
					name: "Verfügbare Vorlage",
					storedAt: "2026-07-17T00:00:00.000Z",
					playerCount: 12,
					ruleSetName: "Testregelwerk",
					currentNight: 0,
					phase: "setup" as const,
				},
			]),
		createGameFromTemplate,
	} as unknown as GamePersistenceService;
	const libraryReadService = {
		listObjects: () => loadedList([]),
	} as unknown as LibraryBrowseService;

	render(
		<NewGameScreen
			onBack={vi.fn()}
			gamePersistenceService={gameReadService}
			libraryBrowseService={libraryReadService}
			initialSelection={{ type: "template", id: "template_missing.json" }}
			initialSelectionIsExplicit={explicit}
		/>,
	);

	await screen.findByRole("option", { name: "Verfügbare Vorlage" });
	const source = screen.getByRole<HTMLSelectElement>("combobox");
	const prepare = screen.getByRole<HTMLButtonElement>("button", {
		name: "Spiel vorbereiten",
	});
	if (explicit) {
		expect(source.value).toBe("");
		expect(screen.getByRole("alert").textContent).toBe(
			"Das angeforderte Objekt wurde nicht gefunden.",
		);
		expect(prepare.disabled).toBe(true);
		if (!prepare.form) throw new Error("Vorbereitungsformular fehlt");
		fireEvent.submit(prepare.form);
		expect(createGameFromTemplate).not.toHaveBeenCalled();
		fireEvent.change(source, { target: { value: "template_available.json" } });
		expect(screen.queryByRole("alert")).toBeNull();
	}
	expect(source.value).toBe("template_available.json");
	expect(prepare.disabled).toBe(false);
	fireEvent.click(prepare);
	await waitFor(() =>
		expect(createGameFromTemplate).toHaveBeenCalledWith(
			"template_available.json",
			undefined,
			"de",
		),
	);
});

it("wählt Regelwerke bevorzugt und zeigt Anzahlen sowie leere Kategorien", async () => {
	const gameReadService = {
		listObjects: () => loadedList([]),
	} as unknown as GamePersistenceService;
	const libraryReadService = {
		listObjects: () =>
			loadedList([
				{ id: "ruleset_one", name: "Regelwerk 1", version: 1 },
				{ id: "ruleset_two", name: "Regelwerk 2", version: 1 },
			]),
	} as unknown as LibraryBrowseService;

	render(
		<NewGameScreen
			onBack={vi.fn()}
			gamePersistenceService={gameReadService}
			libraryBrowseService={libraryReadService}
		/>,
	);

	await screen.findByText("Regelwerk verwenden (2)");
	expect(screen.getByRole<HTMLSelectElement>("combobox").value).toBe(
		"ruleset_one",
	);
	expect(screen.getByRole<HTMLSelectElement>("combobox").disabled).toBe(false);
	expect(screen.getByText("Vorlage verwenden (0)")).toBeDefined();
	fireEvent.click(screen.getByText("Vorlage verwenden (0)"));
	expect(screen.getByText("Es sind keine Vorlagen vorhanden.")).toBeDefined();
	expect(screen.getByRole<HTMLSelectElement>("combobox").disabled).toBe(true);
	expect(
		screen.getByRole<HTMLButtonElement>("button", {
			name: "Spiel vorbereiten",
		}).disabled,
	).toBe(true);
});

it("verwendet die erste Vorlage als Fallback und erklärt fehlende Regelwerke", async () => {
	const gameReadService = {
		listObjects: () =>
			loadedList([
				{
					storageKey: "template_one.json",
					id: "template_one",
					name: "Vorlage 1",
					storedAt: "2026-07-17T00:00:00.000Z",
					playerCount: 12,
					ruleSetName: "Testregelwerk",
					currentNight: 0,
					phase: "setup" as const,
				},
			]),
	} as unknown as GamePersistenceService;
	const libraryReadService = {
		listObjects: () => loadedList([]),
	} as unknown as LibraryBrowseService;

	render(
		<NewGameScreen
			onBack={vi.fn()}
			gamePersistenceService={gameReadService}
			libraryBrowseService={libraryReadService}
		/>,
	);

	await screen.findByText("Vorlage verwenden (1)");
	expect(screen.getByRole<HTMLSelectElement>("combobox").value).toBe(
		"template_one.json",
	);
	expect(screen.getByRole<HTMLSelectElement>("combobox").disabled).toBe(false);
	fireEvent.click(screen.getByText("Regelwerk verwenden (0)"));
	expect(screen.getByText("Es sind keine Regelwerke vorhanden.")).toBeDefined();
	expect(screen.getByRole<HTMLSelectElement>("combobox").disabled).toBe(true);
});

function loadedList<T extends { id: string }>(metadata: T[]) {
	return Promise.resolve({
		status: "loaded" as const,
		metadata,
		problems: [],
		ids: metadata.map(({ id }) => id),
	});
}
