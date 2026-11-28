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
import type { ScenarioImportResult } from "../src/application/libraryUseCases";
import { ScenarioLibrary } from "../src/gui/ScenarioLibrary";
import { InternalStorageCommandQueue } from "../src/persistence/internalStorageCommandQueue";
import {
	type DataFileStorage,
	RecoverableStorageWriteError,
} from "../src/persistence/ports/dataFileStorage";
import { createTestGame, createTestRuleSet } from "./fixtures";
import {
	createGuiScenarioServices,
	deferred,
	loadedGames,
	savedGameSummary,
} from "./guiScenarioTestSupport";
import { missingRead } from "./storageReadResult";

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});

function setup(storage?: DataFileStorage) {
	const { game, library, ruleSetExport } = createGuiScenarioServices(storage);
	const ruleSet = {
		...createTestRuleSet(),
		id: "ruleset_original",
		name: "Regelwerk",
	};
	const template = {
		...createTestGame(),
		id: "template_original",
		name: "Vorlage",
		isTemplate: true,
	};
	const rules = vi.spyOn(library.browse, "listObjects").mockResolvedValue({
		status: "loaded",
		ids: [ruleSet.id],
		problems: [],
		metadata: [
			{
				id: ruleSet.id,
				name: ruleSet.name,
				version: 1,
				teamCount: 3,
				roleCount: 3,
			},
		],
	});
	const templates = vi.spyOn(game.persistence, "listObjects").mockResolvedValue(
		loadedGames([
			savedGameSummary({
				id: template.id,
				storageKey: "opaque-template",
				name: template.name,
			}),
		]),
	);
	const loadRuleSet = vi
		.spyOn(library.browse, "loadRuleSet")
		.mockResolvedValue(ruleSet);
	const loadTemplate = vi
		.spyOn(game.persistence, "loadTemplateDocument")
		.mockResolvedValue(template);
	const clearCache = vi.spyOn(game.persistence, "clearBrowseCache");
	return {
		game,
		library,
		ruleSet,
		template,
		rules,
		templates,
		loadRuleSet,
		loadTemplate,
		clearCache,
		render: () =>
			render(
				<ScenarioLibrary
					onBack={vi.fn()}
					editorFactory={library.editor}
					libraryBrowseService={library.browse}
					gamePersistenceService={game.persistence}
					scenarioManagementService={library.management}
					ruleSetExportService={ruleSetExport}
					scenarioImportService={library.import}
				/>,
			),
	};
}

async function openActions(name: string) {
	fireEvent.click(
		await screen.findByRole("button", { name: `Weitere Aktionen für ${name}` }),
	);
	return screen.getByRole("dialog", { name });
}

it.each(["Regelwerk", "Vorlage"])(
	"meldet den Browser-Download für %s und fokussiert wieder die Karte",
	async (name) => {
		const writeExternal = vi
			.fn<NonNullable<DataFileStorage["writeExternal"]>>()
			.mockResolvedValue({ status: "downloadRequested" });
		const context = setup({
			readInternal: (file) => Promise.resolve(missingRead(file)),
			writeExternal,
		});
		context.render();
		const opener = await screen.findByRole("button", {
			name: `Weitere Aktionen für ${name}`,
		});
		const actions = await openActions(name);
		fireEvent.click(
			within(actions).getByRole("button", { name: "Exportieren" }),
		);
		await waitFor(() => {
			expect(screen.getByRole("status").textContent).toBe(
				`Download für ${name} angefordert.`,
			);
		});
		expect(writeExternal).toHaveBeenCalledOnce();
		expect(screen.queryByRole("dialog")).toBeNull();
		expect(document.activeElement).toBe(opener);
	},
);

it.each([
	["template", "retry", false],
	["template", "cancel", false],
	["ruleSet", "retry", false],
	["ruleSet", "retry", true],
	["ruleSet", "cancel", true],
] as const)(
	"setzt das Speichern im Editor fort (%s, %s, beenden: %s)",
	async (kind, decision, exitAfterSave) => {
		const queue = new InternalStorageCommandQueue();
		const files = new Map<string, Uint8Array>();
		const libraryFile = new TextEncoder().encode(
			JSON.stringify({
				storageType: "social-deduction-app-library",
				storageVersion: 1,
				ruleSetsById: {},
			}),
		);
		let failNextWrite = true;
		const context = setup({
			readInternal: (file) =>
				Promise.resolve(
					file.category === "library"
						? { status: "success", bytes: libraryFile }
						: missingRead(file),
				),
			writeInternal: (file, bytes) =>
				queue.enqueue({
					key: file.fileName,
					execute: () => {
						if (failNextWrite) {
							failNextWrite = false;
							return Promise.reject(
								new RecoverableStorageWriteError(
									"Disk full",
									undefined,
									"diskFull",
									file,
								),
							);
						}
						files.set(file.fileName, bytes);
						return Promise.resolve();
					},
					recover: () => Promise.resolve(),
				}),
			continueInternalCommand: async (commandId, action) =>
				(await queue.continue(commandId, action)) ? "completed" : "discarded",
		});
		context.render();
		const title = kind === "template" ? "Vorlage" : "Regelwerk";
		fireEvent.click(
			await screen.findByRole("button", {
				name: new RegExp(`^${title}\\s*${title}`),
			}),
		);
		await screen.findByRole("heading", { name: title });
		fireEvent.click(screen.getByRole("button", { name: /Erstellen/ }));
		if (exitAfterSave) {
			fireEvent.click(screen.getByTestId("scenario-detail-back"));
			fireEvent.click(
				within(await screen.findByRole("alertdialog")).getByRole("button", {
					name: /speichern.*beenden/i,
				}),
			);
		} else fireEvent.click(screen.getByTestId("scenario-save"));

		const dialog = await screen.findByRole("alertdialog", {
			name: "Datei konnte nicht gespeichert werden.",
		});
		const next = context.library.management.saveTemplate({
			...context.template,
			id: "template_following",
		});
		if (kind === "ruleSet")
			await expect(
				context.library.recovery.listWriteRecoveries({ pendingOnly: true }),
			).resolves.toEqual([]);
		expect(files.size).toBe(0);
		fireEvent.click(
			within(dialog).getByRole("button", {
				name: decision === "retry" ? "Erneut versuchen" : "Abbrechen",
			}),
		);
		await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
		await next;
		expect(files.has("template_following.json")).toBe(true);
		expect(
			files.has(
				kind === "template" ? "template_original.json" : "library.json",
			),
		).toBe(decision === "retry");
		if (decision === "retry" && exitAfterSave) {
			await screen.findByRole("heading", { name: "Szenarien verwalten" });
			return;
		}
		if (decision === "retry")
			await screen.findByText("Änderungen gespeichert.");
		await waitFor(() =>
			expect(
				screen.getByTestId<HTMLButtonElement>("scenario-save").disabled,
			).toBe(decision === "retry"),
		);
		if (decision === "cancel") {
			fireEvent.click(screen.getByTestId("scenario-detail-back"));
			expect(await screen.findByRole("alertdialog")).toBeDefined();
		}
	},
);

describe.each(["ruleSet", "template"] as const)(
	"Szenarioverwaltung: %s",
	(kind) => {
		it.each(["rename", "duplicate", "delete"] as const)(
			"erhält bei fehlgeschlagenem %s das Original und erlaubt einen neuen Versuch",
			async (action) => {
				const context = setup();
				const original =
					kind === "ruleSet" ? context.ruleSet : context.template;
				const originalJson = JSON.stringify(original);
				const rename = vi
					.spyOn(context.library.management, "renameScenario")
					.mockResolvedValue({
						id: `${kind}_neu`,
						storageKey: "opaque-neu",
						name: "Neu",
					});
				const remove = vi
					.spyOn(context.library.management, "deleteScenario")
					.mockResolvedValue();
				const saveRuleSet = vi
					.spyOn(context.library.management, "saveRuleSet")
					.mockResolvedValue();
				const saveTemplate = vi
					.spyOn(context.library.management, "saveTemplate")
					.mockResolvedValue();
				if (action === "rename")
					rename.mockRejectedValueOnce(new Error("Aktion fehlgeschlagen"));
				else if (action === "delete")
					remove.mockRejectedValueOnce(new Error("Aktion fehlgeschlagen"));
				else if (kind === "ruleSet")
					saveRuleSet.mockRejectedValueOnce(new Error("Aktion fehlgeschlagen"));
				else
					saveTemplate.mockRejectedValueOnce(
						new Error("Aktion fehlgeschlagen"),
					);
				context.render();
				const dialog = await openActions(original.name);
				const label =
					action === "rename"
						? "Umbenennen"
						: action === "duplicate"
							? "Duplizieren"
							: "Löschen";
				fireEvent.click(within(dialog).getByRole("button", { name: label }));
				if (action !== "delete")
					fireEvent.change(within(dialog).getByLabelText("Name"), {
						target: { value: "Neu" },
					});
				const submit = within(dialog).getByRole<HTMLButtonElement>("button", {
					name: action === "delete" ? "Endgültig löschen" : label,
				});
				fireEvent.click(submit);
				await screen.findByRole("alert");
				expect(
					screen.getByRole("dialog", { name: original.name }),
				).toBeDefined();
				expect(
					screen.queryByRole("button", { name: "Weitere Aktionen für Neu" }),
				).toBeNull();
				expect(context.clearCache).not.toHaveBeenCalled();
				expect(JSON.stringify(original)).toBe(originalJson);
				await waitFor(() => expect(submit.disabled).toBe(false));
				fireEvent.click(submit);
				await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
				if (action === "delete") {
					expect(remove.mock.calls).toEqual([
						[kind, original.id],
						[kind, original.id],
					]);
					expect(
						screen.queryByRole("button", {
							name: `Weitere Aktionen für ${original.name}`,
						}),
					).toBeNull();
				} else {
					expect(
						screen.getByRole("button", { name: "Weitere Aktionen für Neu" }),
					).toBeDefined();
					if (action === "rename") {
						expect(rename).toHaveBeenCalledTimes(2);
						expect(rename.mock.calls[1][0]).toMatchObject({
							type: kind,
							oldId: original.id,
							newName: "Neu",
						});
						expect(
							screen.queryByRole("button", {
								name: `Weitere Aktionen für ${original.name}`,
							}),
						).toBeNull();
					} else {
						expect(
							screen.getByRole("button", {
								name: `Weitere Aktionen für ${original.name}`,
							}),
						).toBeDefined();
						const saved =
							kind === "ruleSet"
								? saveRuleSet.mock.calls[1][0]
								: saveTemplate.mock.calls[1][0];
						expect(saved.id).not.toBe(original.id);
						expect(saved.name).toBe("Neu");
						expect(
							kind === "ruleSet" ? saveTemplate : saveRuleSet,
						).not.toHaveBeenCalled();
					}
					if (kind === "template")
						expect(context.loadTemplate).toHaveBeenCalledWith(
							"opaque-template",
						);
					else
						expect(context.loadRuleSet).toHaveBeenCalledWith(
							"ruleset_original",
						);
				}
				expect(JSON.stringify(original)).toBe(originalJson);
				expect(context.clearCache).toHaveBeenCalledTimes(
					kind === "template" ? 1 : 0,
				);
			},
		);

		it("aktualisiert den Bildschirm nach dem Import ohne Konflikt", async () => {
			const context = setup();
			const importScenario = vi
				.spyOn(context.library.import, "importScenario")
				.mockResolvedValue({
					status: "imported",
					kind,
					id: "new",
					name: "Importiert",
				});
			context.render();
			await screen.findByRole("button", {
				name: "Weitere Aktionen für Regelwerk",
			});
			if (kind === "ruleSet")
				context.rules.mockResolvedValue({
					status: "loaded",
					ids: ["new"],
					problems: [],
					metadata: [
						{
							id: "new",
							name: "Importiert",
							version: 1,
							teamCount: 0,
							roleCount: 0,
						},
					],
				});
			else
				context.templates.mockResolvedValue(
					loadedGames([
						savedGameSummary({
							id: "new",
							storageKey: "new-template",
							name: "Importiert",
						}),
					]),
				);
			const input = screen.getByLabelText<HTMLInputElement>("Importieren");
			const file = new File(["{}"], "scenario.json");
			const status = screen.getByRole("status");
			expect(status.textContent).toBe("");
			fireEvent.change(input, { target: { files: [file] } });
			await screen.findByRole("button", {
				name: "Weitere Aktionen für Importiert",
			});
			expect(status.textContent).toContain("Importiert");
			expect(importScenario).toHaveBeenCalledExactlyOnceWith(file);
			expect(context.rules).toHaveBeenCalledTimes(2);
			expect(context.templates).toHaveBeenCalledTimes(2);
			expect(input.value).toBe("");
			expect(context.clearCache).toHaveBeenCalledTimes(
				kind === "template" ? 1 : 0,
			);
		});
	},
);

it("sperrt bei wiederhergestellten Vorlagen Umbenennen und Löschen, erlaubt aber eine eigenständige Kopie", async () => {
	const context = setup();
	context.templates.mockResolvedValue(
		loadedGames([
			savedGameSummary({
				id: context.template.id,
				storageKey: "opaque-template",
				name: "Vorlage",
				restoredIndex: 1,
			}),
		]),
	);
	const save = vi
		.spyOn(context.library.management, "saveTemplate")
		.mockResolvedValue();
	const rename = vi.spyOn(context.library.management, "renameScenario");
	const remove = vi.spyOn(context.library.management, "deleteScenario");
	context.render();
	const dialog = await openActions("Vorlage");
	for (const name of ["Umbenennen", "Löschen"]) {
		const button = within(dialog).getByRole<HTMLButtonElement>("button", {
			name,
		});
		expect(button.disabled).toBe(true);
		fireEvent.click(button);
	}
	expect(rename).not.toHaveBeenCalled();
	expect(remove).not.toHaveBeenCalled();
	fireEvent.click(within(dialog).getByRole("button", { name: "Duplizieren" }));
	expect(document.activeElement).toBe(within(dialog).getByLabelText("Name"));
	fireEvent.click(within(dialog).getByRole("button", { name: "Abbrechen" }));
	expect(document.activeElement).toBe(
		within(dialog).getByRole("button", { name: "Duplizieren" }),
	);
	fireEvent.click(within(dialog).getByRole("button", { name: "Duplizieren" }));
	fireEvent.change(within(dialog).getByLabelText("Name"), {
		target: { value: "Freie Kopie" },
	});
	fireEvent.click(within(dialog).getByRole("button", { name: "Duplizieren" }));
	await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	expect(save).toHaveBeenCalledOnce();
	expect(save.mock.calls[0][0].id).not.toBe(context.template.id);
	const copyDialog = await openActions("Freie Kopie");
	expect(
		within(copyDialog).getByRole<HTMLButtonElement>("button", {
			name: "Umbenennen",
		}).disabled,
	).toBe(false);
	expect(
		within(copyDialog).getByRole<HTMLButtonElement>("button", {
			name: "Löschen",
		}).disabled,
	).toBe(false);
});

it("zeigt Fehler beim Lesen der Library an", async () => {
	const context = setup();
	context.rules.mockRejectedValueOnce(new Error("Library nicht lesbar"));
	context.render();
	expect((await screen.findByRole("alert")).textContent).toContain(
		"Library nicht lesbar",
	);
});

const conflict = {
	status: "decisionRequired",
	decisionKind: "importConflict",
	type: "ruleSet",
	commandId: "scenario-command",
	reason: "targetExists",
	availableActions: ["overwrite", "keepBoth", "cancel"],
	existing: { id: "ruleset_original", name: "Regelwerk" },
	imported: { id: "ruleset_original", name: "Import" },
} as const satisfies ScenarioImportResult;
const repair = {
	status: "decisionRequired",
	decisionKind: "serializationRepair",
	commandId: "scenario-repair",
	reason: "invalidJson",
	availableActions: ["repair", "cancel"],
} as const satisfies ScenarioImportResult;

async function importDecision(
	context: ReturnType<typeof setup>,
	decision: ScenarioImportResult,
) {
	vi.spyOn(context.library.import, "importScenario").mockResolvedValue(
		decision,
	);
	context.render();
	await screen.findByRole("button", { name: "Weitere Aktionen für Regelwerk" });
	fireEvent.change(screen.getByLabelText("Importieren"), {
		target: { files: [new File(["{}"], "scenario.json")] },
	});
	return screen.findByRole("alertdialog");
}

it.each([
	{
		decision: conflict,
		labels: [
			"Import abbrechen",
			"Bisheriges Objekt überschreiben",
			"Beide behalten",
		],
	},
	{ decision: repair, labels: ["Import abbrechen", "Reparatur versuchen"] },
])(
	"bietet nur die erlaubten Aktionen für $decision.decisionKind an",
	async ({ decision, labels }) => {
		const context = setup();
		const dialog = await importDecision(context, decision);
		expect(
			within(dialog)
				.getAllByRole("button")
				.map((button) => button.textContent),
		).toEqual(labels);
	},
);

it.each(["overwrite", "keepBoth", "repair", "cancel"] as const)(
	"führt die Importentscheidung %s einmal aus und aktualisiert nach Erfolg die Listen",
	async (resolution) => {
		const context = setup();
		const decision = resolution === "repair" ? repair : conflict;
		const pending = deferred<ScenarioImportResult>();
		const resolve = vi
			.spyOn(context.library.import, "resolveScenarioImport")
			.mockReturnValue(pending.promise);
		const dialog = await importDecision(context, decision);
		const labels = {
			overwrite: "Bisheriges Objekt überschreiben",
			keepBoth: "Beide behalten",
			repair: "Reparatur versuchen",
			cancel: "Import abbrechen",
		};
		const button = within(dialog).getByRole<HTMLButtonElement>("button", {
			name: labels[resolution],
		});
		fireEvent.click(button);
		fireEvent.click(button);
		expect(button.disabled).toBe(true);
		expect(resolve).toHaveBeenCalledExactlyOnceWith(
			decision.commandId,
			resolution,
		);
		await act(async () => {
			pending.resolve(
				resolution === "cancel"
					? { status: "cancelled" }
					: {
							status: "imported",
							kind: "ruleSet",
							id: "ruleset_new",
							name: "Neu",
						},
			);
			await Promise.resolve();
		});
		expect(screen.queryByRole("alertdialog")).toBeNull();
		expect(context.rules).toHaveBeenCalledTimes(
			resolution === "cancel" ? 1 : 2,
		);
		expect(context.templates).toHaveBeenCalledTimes(
			resolution === "cancel" ? 1 : 2,
		);
		expect(context.clearCache).toHaveBeenCalledTimes(
			resolution === "cancel" ? 0 : 1,
		);
	},
);

it("erhält einen fehlgeschlagenen Importkonflikt für einen erneuten Versuch", async () => {
	const context = setup();
	const resolve = vi
		.spyOn(context.library.import, "resolveScenarioImport")
		.mockRejectedValueOnce(new Error("Import fehlgeschlagen"))
		.mockResolvedValueOnce({
			status: "imported",
			kind: "ruleSet",
			id: "ruleset_copy",
			name: "Kopie",
		});
	const dialog = await importDecision(context, conflict);
	const button = within(dialog).getByRole<HTMLButtonElement>("button", {
		name: "Beide behalten",
	});
	fireEvent.click(button);
	await screen.findByRole("alert");
	expect(button.disabled).toBe(false);
	expect(context.rules).toHaveBeenCalledTimes(1);
	expect(context.clearCache).not.toHaveBeenCalled();
	fireEvent.click(button);
	await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	expect(resolve.mock.calls).toEqual([
		["scenario-command", "keepBoth"],
		["scenario-command", "keepBoth"],
	]);
});

it("zeigt nach einer Reparaturanforderung die nächste Entscheidung mit ihrer neuen Command-ID", async () => {
	const context = setup();
	const resolve = vi
		.spyOn(context.library.import, "resolveScenarioImport")
		.mockResolvedValueOnce(conflict)
		.mockResolvedValueOnce({ status: "cancelled" });
	let dialog = await importDecision(context, repair);
	fireEvent.click(
		within(dialog).getByRole("button", { name: "Reparatur versuchen" }),
	);
	await screen.findByRole("button", { name: "Beide behalten" });
	dialog = screen.getByRole("alertdialog");
	expect(
		within(dialog).queryByRole("button", { name: "Reparatur versuchen" }),
	).toBeNull();
	fireEvent.click(
		within(dialog).getByRole("button", { name: "Import abbrechen" }),
	);
	await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
	expect(resolve.mock.calls).toEqual([
		["scenario-repair", "repair"],
		["scenario-command", "cancel"],
	]);
});
