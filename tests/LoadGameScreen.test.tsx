// @vitest-environment jsdom
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SavedGameImportResult } from "../src/application/gameUseCases";
import type { ApplicationObjectListResult } from "../src/application/objectList";
import { LoadGameScreen } from "../src/gui/LoadGameScreen";
import {
	createGuiScenarioServices,
	deferred,
	loadedGames,
	savedGameSummary,
} from "./guiScenarioTestSupport";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});

function setup() {
	const { game } = createGuiScenarioServices();
	const list = vi
		.spyOn(game.persistence, "listObjects")
		.mockResolvedValue(loadedGames([savedGameSummary()]));
	const onLoadGame = vi.fn<(id: string) => Promise<void>>().mockResolvedValue();
	const waitForAccessibilityWindow = vi.fn<() => Promise<boolean>>();
	waitForAccessibilityWindow.mockResolvedValue(false);
	return {
		game,
		list,
		onLoadGame,
		waitForAccessibilityWindow,
		render: (canShare = false) =>
			render(
				<LoadGameScreen
					canShare={canShare}
					waitForAccessibilityWindow={waitForAccessibilityWindow}
					gamePersistenceService={game.persistence}
					gameSessionService={game.session}
					onLoadGame={onLoadGame}
					onBack={vi.fn()}
				/>,
			),
	};
}

async function openActions() {
	fireEvent.click(
		await screen.findByRole("button", { name: "Weitere Aktionen für Alpha" }),
	);
	return screen.getByRole("dialog", { name: "Alpha" });
}

it("führt den Fokus in die Aktionsformulare und zurück zum Auslöser", async () => {
	const context = setup();
	vi.spyOn(
		context.game.persistence,
		"suggestSavedGameCopyName",
	).mockResolvedValue("Kopie");
	context.render();
	const opener = await screen.findByRole("button", {
		name: "Weitere Aktionen für Alpha",
	});
	opener.focus();
	const dialog = within(await openActions());
	for (const action of ["Umbenennen", "Duplizieren", "Löschen"]) {
		fireEvent.click(dialog.getByRole("button", { name: action }));
		const cancel = await dialog.findByRole("button", { name: "Abbrechen" });
		expect(document.activeElement).toBe(
			action === "Löschen"
				? cancel
				: dialog.getByRole("textbox", { name: "Name" }),
		);
		fireEvent.click(cancel);
		expect(document.activeElement).toBe(
			dialog.getByRole("button", { name: action }),
		);
	}
	fireEvent.click(dialog.getByRole("button", { name: "Schließen" }));
	expect(document.activeElement).toBe(opener);
});

it.each([
	{
		label: "Umbenennen",
		method: "renameSavedGame",
		actionLabel: "umbenennen",
		sameSource: false,
	},
	{
		label: "Duplizieren",
		method: "duplicateSavedGame",
		actionLabel: "duplizieren",
		sameSource: false,
	},
	{
		label: "Duplizieren",
		method: "duplicateSavedGame",
		actionLabel: "duplizieren",
		sameSource: true,
	},
] as const)(
	"sendet die Entscheidung für $label mit der Auftrags-ID (Quelle als Ziel: $sameSource)",
	async ({ label, method, actionLabel, sameSource }) => {
		const context = setup();
		vi.spyOn(
			context.game.persistence,
			"suggestSavedGameCopyName",
		).mockResolvedValue("Kopie");
		vi.spyOn(context.game.persistence, method).mockRejectedValue({
			code: "OBJECT_SAVE_INTERRUPTED",
			commandId: "file-command",
			reason: "targetExists",
			file: {
				category: "game",
				fileName: sameSource ? "opaque-alpha.json" : "game_belegt.json",
			},
		});
		const continueFileAction = vi
			.spyOn(context.game.persistence, "continueGameFileAction")
			.mockImplementation((_commandId, decision) =>
				Promise.resolve({
					status: decision === "cancel" ? "cancelled" : "saved",
				}),
			);
		context.render();
		const sheet = await openActions();
		fireEvent.click(within(sheet).getByRole("button", { name: label }));
		fireEvent.change(await within(sheet).findByLabelText("Name"), {
			target: { value: "Belegt" },
		});
		fireEvent.click(within(sheet).getByRole("button", { name: label }));
		const conflict = await screen.findByRole("alertdialog");
		expect(
			Boolean(
				within(conflict).queryByRole("button", { name: "Überschreiben" }),
			),
		).toBe(!sameSource);
		context.list.mockResolvedValue(
			loadedGames([savedGameSummary({ name: "Belegt 2" })]),
		);
		fireEvent.click(
			within(conflict).getByRole("button", {
				name: `Unter freiem Namen ${actionLabel}`,
			}),
		);
		await screen.findByRole("button", {
			name: "Weitere Aktionen für Belegt 2",
		});
		expect(continueFileAction).toHaveBeenCalledExactlyOnceWith(
			"file-command",
			"keepBoth",
		);
		expect(screen.queryByRole("alertdialog")).toBeNull();
	},
);

it("unterscheidet die laufende Listenabfrage von einer leeren Liste", async () => {
	const context = setup();
	const pending = deferred<ApplicationObjectListResult<"game">>();
	context.list.mockReturnValue(pending.promise);
	context.render();
	expect(screen.getByText("Spielstände werden gelesen …")).toBeDefined();
	expect(
		screen.queryByText("Keine passenden Spielstände gefunden."),
	).toBeNull();
	await act(async () => {
		pending.resolve(loadedGames([]));
		await Promise.resolve();
	});
	expect(screen.queryByText("Spielstände werden gelesen …")).toBeNull();
	expect(
		screen.getByText("Keine passenden Spielstände gefunden."),
	).toBeDefined();
});

it.each(["throw", "expectedFailure"])(
	"zeigt einen Listenfehler (%s) statt einer leeren Liste",
	async (failure) => {
		const context = setup();
		if (failure === "throw")
			context.list.mockRejectedValue(new Error("Liste nicht lesbar"));
		else
			context.list.mockResolvedValue({
				status: "expectedFailure",
				problem: {
					problemId: "list-failed",
					source: "storage",
					operation: "list",
					subject: "game",
					reference: { kind: "game", storageKey: "store" },
					scope: "store",
					category: "storage",
					kind: "game",
					reason: "storageFailure",
					retryable: true,
					repairable: false,
					availableActions: [],
				},
			});
		context.render();
		expect((await screen.findByRole("alert")).textContent).not.toBe("");
		expect(screen.queryByText("Spielstände werden gelesen …")).toBeNull();
		expect(
			screen.queryByText("Keine passenden Spielstände gefunden."),
		).toBeNull();
	},
);

it.each([" alpha ", "DORF"])(
	"sucht nach Spiel- und Regelwerknamen (%s)",
	async (query) => {
		const context = setup();
		context.list.mockResolvedValue(
			loadedGames([
				savedGameSummary(),
				savedGameSummary({
					id: "game_beta",
					storageKey: "opaque-beta",
					name: "Beta",
					ruleSetName: "Stadt",
				}),
			]),
		);
		context.render();
		await screen.findByRole("button", { name: "Weitere Aktionen für Beta" });
		fireEvent.change(screen.getByRole("searchbox"), {
			target: { value: query },
		});
		expect(
			screen.getByRole("button", { name: "Weitere Aktionen für Alpha" }),
		).toBeDefined();
		expect(
			screen.queryByRole("button", { name: "Weitere Aktionen für Beta" }),
		).toBeNull();
	},
);

it("lädt über den undurchsichtigen Storage-Schlüssel und erlaubt nach einem Fehler einen neuen Versuch", async () => {
	const context = setup();
	const pending = deferred<void>();
	context.onLoadGame.mockReturnValueOnce(pending.promise);
	context.render();
	const button = await screen.findByRole<HTMLButtonElement>("button", {
		name: /^Alpha/,
	});
	fireEvent.click(button);
	expect(button.disabled).toBe(true);
	await act(async () => {
		pending.reject(new Error("Laden fehlgeschlagen"));
		await Promise.resolve();
	});
	expect(screen.getByRole("alert").textContent).toContain(
		"Laden fehlgeschlagen",
	);
	expect(button.disabled).toBe(false);
	fireEvent.click(button);
	await waitFor(() => expect(context.onLoadGame).toHaveBeenCalledTimes(2));
	expect(context.onLoadGame.mock.calls).toEqual([
		["opaque-alpha"],
		["opaque-alpha"],
	]);
});

describe.each(["rename", "duplicate", "delete"] as const)(
	"Spielverwaltung: %s",
	(action) => {
		it("behält nach einem Fehler die Liste und aktualisiert sie erst nach erfolgreichem Wiederholen", async () => {
			const context = setup();
			const method =
				action === "rename"
					? "renameSavedGame"
					: action === "duplicate"
						? "duplicateSavedGame"
						: "deleteSavedGame";
			const pending = deferred<void>();
			const operation = vi
				.spyOn(context.game.persistence, method)
				.mockRejectedValueOnce(new Error("Aktion fehlgeschlagen"))
				.mockReturnValueOnce(pending.promise);
			vi.spyOn(
				context.game.persistence,
				"suggestSavedGameCopyName",
			).mockResolvedValue("Kopie");
			context.render();
			const dialog = await openActions();
			const label =
				action === "rename"
					? "Umbenennen"
					: action === "duplicate"
						? "Duplizieren"
						: "Löschen";
			fireEvent.click(within(dialog).getByRole("button", { name: label }));
			if (action !== "delete")
				fireEvent.change(await within(dialog).findByLabelText("Name"), {
					target: { value: "Neu" },
				});
			const submit = within(dialog).getByRole<HTMLButtonElement>("button", {
				name: action === "delete" ? "Endgültig löschen" : label,
			});
			fireEvent.click(submit);
			const error = await within(dialog).findByRole("alert");
			expect(error.textContent).toContain("Aktion fehlgeschlagen");
			expect(context.list).toHaveBeenCalledTimes(1);
			expect(screen.getByRole("dialog", { name: "Alpha" })).toBeDefined();
			if (action !== "delete") {
				const name = within(dialog).getByLabelText<HTMLInputElement>("Name");
				expect(name.value).toBe("Neu");
				expect(name.getAttribute("aria-describedby")).toBe(error.id);
				fireEvent.change(name, { target: { value: "Korrigiert" } });
			}
			fireEvent.click(submit);
			expect(submit.disabled).toBe(true);
			expect(within(dialog).queryByRole("alert")).toBeNull();
			fireEvent.click(submit);
			await waitFor(() => expect(operation).toHaveBeenCalledTimes(2));
			expect(context.list).toHaveBeenCalledTimes(1);
			context.list.mockResolvedValue(
				loadedGames(
					action === "delete" ? [] : [savedGameSummary({ name: "Neu" })],
				),
			);
			await act(async () => {
				pending.resolve();
				await Promise.resolve();
			});
			expect(screen.queryByRole("dialog")).toBeNull();
			expect(context.list).toHaveBeenCalledTimes(2);
			if (action === "delete") {
				expect(
					screen.getByText("Keine passenden Spielstände gefunden."),
				).toBeDefined();
				expect(document.activeElement).toBe(
					screen.getByRole("heading", { name: "Spielstand laden" }),
				);
			} else
				expect(
					screen.getByRole("button", { name: "Weitere Aktionen für Neu" }),
				).toBeDefined();
			expect(operation.mock.calls).toEqual(
				action === "delete"
					? [["opaque-alpha"], ["opaque-alpha"]]
					: [
							["opaque-alpha", "Neu"],
							["opaque-alpha", "Korrigiert"],
						],
			);
		});
	},
);

it("zeigt einen Listenfehler nach erfolgreichem Umbenennen außerhalb des geschlossenen Dialogs", async () => {
	const context = setup();
	const rename = vi
		.spyOn(context.game.persistence, "renameSavedGame")
		.mockResolvedValue({ id: "game_neu", storageKey: "game_neu", name: "Neu" });
	context.render();
	const dialog = await openActions();
	context.list.mockRejectedValueOnce(new Error("Liste nicht lesbar"));
	fireEvent.click(within(dialog).getByRole("button", { name: "Umbenennen" }));
	fireEvent.change(within(dialog).getByLabelText("Name"), {
		target: { value: "Neu" },
	});
	fireEvent.click(within(dialog).getByRole("button", { name: "Umbenennen" }));
	expect((await screen.findByRole("alert")).textContent).toContain(
		"Liste nicht lesbar",
	);
	expect(screen.queryByRole("dialog")).toBeNull();
	expect(rename).toHaveBeenCalledExactlyOnceWith("opaque-alpha", "Neu");
});

it("verhindert das Löschen des aktuell geladenen Spiels", async () => {
	const context = setup();
	render(
		<LoadGameScreen
			gamePersistenceService={context.game.persistence}
			currentGameStorageKey="opaque-alpha"
			onLoadGame={context.onLoadGame}
			onBack={vi.fn()}
		/>,
	);
	const dialog = await openActions();
	expect(
		within(dialog).getByRole<HTMLButtonElement>("button", { name: "Löschen" })
			.disabled,
	).toBe(true);
});

it.each([
	["Exportieren", "exportSavedGame"],
	["Teilen", "shareSavedGame"],
] as const)(
	"behält beim Abbruch von %s Fokus und Aktionsmenü ohne Fehlermeldung",
	async (name, method) => {
		const context = setup();
		const transfer = vi
			.spyOn(context.game.persistence, method)
			.mockResolvedValue({ status: "cancelled" });
		context.render(true);
		const dialog = await openActions();
		const action = within(dialog).getByRole("button", { name });
		action.focus();
		fireEvent.click(action);
		await waitFor(() => {
			expect(context.waitForAccessibilityWindow).toHaveBeenCalledOnce();
		});
		expect(transfer).toHaveBeenCalledExactlyOnceWith("opaque-alpha");
		expect(screen.getByRole("dialog", { name: "Alpha" })).toBe(dialog);
		expect(document.activeElement).toBe(action);
		expect(screen.queryByRole("alert", { hidden: true })).toBeNull();
	},
);

it.each([
	["exported", "„Alpha“ exportiert."],
	["downloadRequested", "Download für Spielstand angefordert."],
] as const)(
	"meldet %s und synchronisiert den Fokus mit der Spielstandkarte",
	async (status, message) => {
		const context = setup();
		vi.spyOn(context.game.persistence, "exportSavedGame").mockResolvedValue({
			status,
		});
		context.render();
		const opener = await screen.findByRole("button", {
			name: "Weitere Aktionen für Alpha",
		});
		const dialog = await openActions();
		fireEvent.click(
			within(dialog).getByRole("button", { name: "Exportieren" }),
		);
		await waitFor(() => {
			expect(screen.getByRole("status").textContent).toBe(message);
		});
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(opener);
		expect(context.waitForAccessibilityWindow).toHaveBeenCalledOnce();
	},
);

it("kündigt einen Android-Export über eine vorübergehende Kartenbeschreibung an", async () => {
	const context = setup();
	context.waitForAccessibilityWindow.mockResolvedValue(true);
	vi.spyOn(context.game.persistence, "exportSavedGame").mockResolvedValue({
		status: "exported",
	});
	context.render();
	const dialog = await openActions();
	const label = "Weitere Aktionen für Alpha";
	const message = "„Alpha“ exportiert.";
	vi.useFakeTimers();
	try {
		await act(() => {
			fireEvent.click(
				within(dialog).getByRole("button", { name: "Exportieren" }),
			);
			return Promise.resolve();
		});
		const opener = screen.getByRole("button", {
			name: label,
			description: message,
		});
		expect(document.activeElement).toBe(opener);
		expect(screen.getByRole("status").textContent).toBe("");
		expect(
			screen.getAllByText(message).some((element) => element.matches("p")),
		).toBe(true);
		await act(() => vi.advanceTimersByTimeAsync(2000));
		expect(opener.getAttribute("aria-describedby")).toBeNull();
		expect(document.activeElement).toBe(opener);
		expect(window.location.hash).toBe(`#${opener.id}`);
		fireEvent.keyDown(opener, { key: "Tab" });
		expect(window.location.hash).toBe("");
	} finally {
		vi.useRealTimers();
	}
});

const conflict = {
	status: "decisionRequired",
	decisionKind: "importConflict",
	commandId: "import-command",
	reason: "targetExists",
	availableActions: ["overwrite", "keepBoth", "cancel"],
	existing: { id: "game_alpha", name: "Alpha" },
	imported: { id: "game_alpha", name: "Import" },
} as const satisfies SavedGameImportResult;
const repair = {
	status: "decisionRequired",
	decisionKind: "serializationRepair",
	commandId: "repair-command",
	reason: "invalidJson",
	availableActions: ["repair", "cancel"],
} as const satisfies SavedGameImportResult;

async function importFile(
	context: ReturnType<typeof setup>,
	decision: SavedGameImportResult = conflict,
) {
	const importGame = vi
		.spyOn(context.game.persistence, "importSavedGame")
		.mockResolvedValue(decision);
	const view = context.render();
	await screen.findByRole("button", { name: "Weitere Aktionen für Alpha" });
	const input =
		view.container.querySelector<HTMLInputElement>('input[type="file"]');
	if (!input) throw new Error("Importfeld fehlt");
	const file = new File(["{}"], "import.json", { type: "application/json" });
	fireEvent.change(input, { target: { files: [file] } });
	await screen.findByRole("alertdialog");
	expect(importGame).toHaveBeenCalledExactlyOnceWith(file);
	expect(input.value).toBe("");
}

it("meldet den erfolgreichen Import im vorhandenen Statusbereich", async () => {
	const context = setup();
	const importGame = vi
		.spyOn(context.game.persistence, "importSavedGame")
		.mockResolvedValueOnce({
			status: "imported",
			kind: "game",
			id: "game_copy",
			name: "Kopie",
		})
		.mockRejectedValueOnce(new Error("Import fehlgeschlagen"));
	const view = context.render();
	await screen.findByRole("button", { name: "Weitere Aktionen für Alpha" });
	const status = screen.getByRole("status");
	expect(status.textContent).toBe("");
	const input =
		view.container.querySelector<HTMLInputElement>('input[type="file"]');
	if (!input) throw new Error("Importfeld fehlt");
	const file = new File(["{}"], "import.json", { type: "application/json" });
	fireEvent.change(input, { target: { files: [file] } });
	await waitFor(() => expect(status.textContent).toContain("Kopie"));
	fireEvent.change(input, { target: { files: [file] } });
	await screen.findByRole("alert");
	expect(status.textContent).toBe("");
	expect(importGame).toHaveBeenCalledTimes(2);
});

it("behält einen unterbrochenen Import nach einem fehlgeschlagenen Abbruch im Dialog", async () => {
	const context = setup();
	const recovery = {
		status: "decisionRequired",
		decisionKind: "importWriteRecovery",
		commandId: conflict.commandId,
		reason: "diskFull",
		availableActions: ["retry", "cancel"],
	} as const satisfies SavedGameImportResult;
	const resolve = vi
		.spyOn(context.game.persistence, "resolveSavedGameImport")
		.mockResolvedValueOnce(recovery)
		.mockRejectedValueOnce(new Error("Abbruch fehlgeschlagen"))
		.mockResolvedValueOnce(recovery)
		.mockResolvedValueOnce({ status: "cancelled" });
	await importFile(context);
	fireEvent.click(
		within(screen.getByRole("alertdialog")).getByRole("button", {
			name: "Bisherige Datei überschreiben",
		}),
	);
	const retry = await screen.findByRole("button", { name: "Erneut versuchen" });
	const dialog = within(screen.getByRole("alertdialog"));
	expect(
		dialog.getAllByRole("button").map((button) => button.textContent),
	).toEqual(["Erneut versuchen", "Abbrechen"]);
	const cancel = dialog.getByRole("button", { name: "Abbrechen" });
	fireEvent.click(cancel);
	await dialog.findByRole("alert");
	fireEvent.click(retry);
	await waitFor(() =>
		expect((cancel as HTMLButtonElement).disabled).toBe(false),
	);
	fireEvent.click(cancel);
	await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	expect(resolve.mock.calls).toEqual([
		[conflict.commandId, "overwrite"],
		[conflict.commandId, "cancel"],
		[conflict.commandId, "retry"],
		[conflict.commandId, "cancel"],
	]);
});

it.each([
	{
		decision: conflict,
		labels: [
			"Import abbrechen",
			"Bisherige Datei überschreiben",
			"Beide behalten",
		],
	},
	{ decision: repair, labels: ["Import abbrechen", "Reparatur versuchen"] },
])(
	"bietet nur die Aktionen der Importentscheidung $decision.decisionKind an",
	async ({ decision, labels }) => {
		const context = setup();
		await importFile(context, decision);
		expect(
			within(screen.getByRole("alertdialog"))
				.getAllByRole("button")
				.map((button) => button.textContent),
		).toEqual(labels);
	},
);

it.each(["overwrite", "keepBoth", "repair", "cancel"] as const)(
	"führt die Importentscheidung %s genau einmal aus",
	async (resolution) => {
		const context = setup();
		const decision = resolution === "repair" ? repair : conflict;
		const pending = deferred<SavedGameImportResult>();
		const resolve = vi
			.spyOn(context.game.persistence, "resolveSavedGameImport")
			.mockReturnValue(pending.promise);
		await importFile(context, decision);
		const labels = {
			overwrite: "Bisherige Datei überschreiben",
			keepBoth: "Beide behalten",
			repair: "Reparatur versuchen",
			cancel: "Import abbrechen",
		};
		const button = within(
			screen.getByRole("alertdialog"),
		).getByRole<HTMLButtonElement>("button", { name: labels[resolution] });
		fireEvent.click(button);
		fireEvent.click(button);
		expect(button.disabled).toBe(true);
		expect(resolve).toHaveBeenCalledExactlyOnceWith(
			decision.commandId,
			resolution,
		);
		context.list.mockResolvedValue(
			loadedGames([savedGameSummary({ id: "game_new", name: "Neu" })]),
		);
		await act(async () => {
			pending.resolve(
				resolution === "cancel"
					? { status: "cancelled" }
					: { status: "imported", kind: "game", id: "game_new", name: "Neu" },
			);
			await Promise.resolve();
		});
		expect(screen.queryByRole("alertdialog")).toBeNull();
		expect(context.list).toHaveBeenCalledTimes(resolution === "cancel" ? 1 : 2);
		expect(
			screen.getByRole("button", {
				name: `Weitere Aktionen für ${resolution === "cancel" ? "Alpha" : "Neu"}`,
			}),
		).toBeDefined();
	},
);

it("behält die Importentscheidung nach einem Fehler und lässt einen neuen Versuch zu", async () => {
	const context = setup();
	const resolve = vi
		.spyOn(context.game.persistence, "resolveSavedGameImport")
		.mockRejectedValueOnce(new Error("Import fehlgeschlagen"))
		.mockResolvedValueOnce({
			status: "imported",
			kind: "game",
			id: "game_copy",
			name: "Kopie",
		});
	await importFile(context);
	const button = within(
		screen.getByRole("alertdialog"),
	).getByRole<HTMLButtonElement>("button", { name: "Beide behalten" });
	fireEvent.click(button);
	await screen.findByRole("alert");
	expect(button.disabled).toBe(false);
	expect(context.list).toHaveBeenCalledTimes(1);
	fireEvent.click(button);
	await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	expect(resolve.mock.calls).toEqual([
		["import-command", "keepBoth"],
		["import-command", "keepBoth"],
	]);
	expect(screen.queryByRole("alert")).toBeNull();
});

it("wechselt nach der Reparatur zur nächsten Importentscheidung mit neuer Command-ID", async () => {
	const context = setup();
	const resolve = vi
		.spyOn(context.game.persistence, "resolveSavedGameImport")
		.mockResolvedValueOnce(conflict)
		.mockResolvedValueOnce({ status: "cancelled" });
	await importFile(context, repair);
	fireEvent.click(
		within(screen.getByRole("alertdialog")).getByRole("button", {
			name: "Reparatur versuchen",
		}),
	);
	await screen.findByRole("button", { name: "Beide behalten" });
	expect(
		within(screen.getByRole("alertdialog")).queryByRole("button", {
			name: "Reparatur versuchen",
		}),
	).toBeNull();
	fireEvent.click(
		within(screen.getByRole("alertdialog")).getByRole("button", {
			name: "Import abbrechen",
		}),
	);
	await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	expect(resolve.mock.calls).toEqual([
		["repair-command", "repair"],
		["import-command", "cancel"],
	]);
});
