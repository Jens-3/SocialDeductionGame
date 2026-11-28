// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
	ScenarioEditorFactory,
	type ScenarioEditorSession,
} from "../src/application/scenarioEditor";
import type { RuleSet } from "../src/domain/ruleSet";
import {
	ScenarioObjectForm,
	type ScenarioObjectFormHandle,
	type ScenarioObjectValues,
} from "../src/gui/ScenarioObjectForm";
import { createRuleSetExportJsonText } from "../src/serialization/ruleSetExport";
import { abilityTargetCounts } from "./abilityTargetCountCases";
import { createTestRuleSet } from "./fixtures";
import { importRuleSetFromJsonText } from "./ruleSetImportTestHelper";

afterEach(cleanup);

it.each([
	{ section: "statuses", label: "Anzahl Ziele", field: "targetCount" },
	{
		section: "roles",
		label: "Anzahl Ziele für Kill",
		field: "killTargetCount",
	},
	{
		section: "roles",
		label: "Anzahl Ziele für Heilung",
		field: "resurrectTargetCount",
	},
] as const)(
	"validiert $label im Generator ohne ungültige Werte zu übernehmen",
	({ section, label, field }) => {
		const controllerRef = createRef<ScenarioObjectFormHandle>();
		const onSubmit = vi.fn(() => true);
		render(
			<ScenarioObjectForm
				controllerRef={controllerRef}
				language="de"
				section={section}
				item={{
					id: "d_test",
					name: "Test",
					displayName: "Test",
					localizedName: "",
					killsSomeone: true,
					resurrectSomeone: true,
				}}
				teams={[]}
				statuses={[]}
				onSubmit={onSubmit}
				onDelete={vi.fn()}
				onClose={vi.fn()}
			/>,
		);
		const input = screen.getByRole<HTMLInputElement>("spinbutton", {
			name: label,
		});
		expect(input.value).toBe("1");
		for (const value of ["-1", "1.5", "100", ""]) {
			fireEvent.change(input, { target: { value } });
			expect(input.checkValidity()).toBe(false);
			expect(controllerRef.current?.apply()).toBe(false);
			expect(onSubmit).not.toHaveBeenCalled();
		}
		fireEvent.change(input, { target: { value: "0" } });
		expect(input.checkValidity()).toBe(true);
		expect(controllerRef.current?.apply()).toBe(true);
		expect(onSubmit).toHaveBeenCalledExactlyOnceWith(
			expect.objectContaining({ [field]: 0 }),
		);
	},
);

function renderEditorForm(
	editor: ScenarioEditorSession,
	section: "statuses" | "roles",
	id: string,
) {
	const item = editor.getItem(section, id);
	if (!item) throw new Error(`Editorobjekt fehlt: ${id}`);
	const onSubmit = vi.fn((values: ScenarioObjectValues) => {
		editor.update(section, id, values);
		return true;
	});
	const view = render(
		<ScenarioObjectForm
			controllerRef={createRef<ScenarioObjectFormHandle>()}
			language="de"
			section={section}
			item={item}
			teams={editor.items("teams").map(({ id, name }) => ({ id, name }))}
			statuses={editor.items("statuses").map(({ id, name }) => ({ id, name }))}
			onSubmit={onSubmit}
			onDelete={vi.fn()}
			onClose={vi.fn()}
		/>,
	);
	return { ...view, onSubmit };
}

function reopenEditor(editor: ScenarioEditorSession) {
	const serialized = createRuleSetExportJsonText(
		editor.toDocument() as RuleSet,
	);
	return new ScenarioEditorFactory().fromRuleSet(
		importRuleSetFromJsonText(serialized).ruleSet,
	);
}

describe("Zustandsgenerator", () => {
	it.each(abilityTargetCounts)(
		"speichert Zielanzahl %i und zeigt sie nach erneutem Öffnen unverändert an",
		(count) => {
			const editor = new ScenarioEditorFactory().fromRuleSet(
				createTestRuleSet(),
			);
			const id = editor.create("statuses", "Schlafend");
			const view = renderEditorForm(editor, "statuses", id);
			const input = screen.getByRole<HTMLInputElement>("spinbutton", {
				name: "Anzahl Ziele",
			});
			expect(input.value).toBe("1");
			fireEvent.change(input, { target: { value: String(count) } });
			// Also change the duration so the default case 1 performs a real save.
			fireEvent.change(
				screen.getByRole("spinbutton", {
					name: "Standarddauer in Nächten (0 = unendlich)",
				}),
				{ target: { value: "2" } },
			);
			fireEvent.click(screen.getByTestId("scenario-object-apply"));
			expect(view.onSubmit).toHaveBeenCalledExactlyOnceWith(
				expect.objectContaining({ targetCount: count }),
			);
			view.unmount();
			renderEditorForm(reopenEditor(editor), "statuses", id);
			expect(
				screen.getByRole<HTMLInputElement>("spinbutton", {
					name: "Anzahl Ziele",
				}).value,
			).toBe(String(count));
		},
	);
});

describe("Zuweisung von Zustandsdefinition, Heilung und Kill an eine Rolle", () => {
	it.each(abilityTargetCounts)(
		"erhält alle Fähigkeiten mit Zielanzahl %i nach dem Speichern und Öffnen",
		(count) => {
			const editor = new ScenarioEditorFactory().fromRuleSet(
				createTestRuleSet(),
			);
			const statusId = editor.create("statuses", "Schlafend");
			editor.update("statuses", statusId, {
				name: "Schlafend",
				targetCount: count,
			});
			const view = renderEditorForm(editor, "roles", "r_seer");
			for (const name of ["Kann töten", "Kann wiederbeleben", "Schlafend"]) {
				fireEvent.click(screen.getByRole("checkbox", { name }));
			}
			for (const name of [
				"Anzahl Ziele für Kill",
				"Anzahl Ziele für Heilung",
			]) {
				fireEvent.change(screen.getByRole("spinbutton", { name }), {
					target: { value: String(count) },
				});
			}
			fireEvent.click(screen.getByTestId("scenario-object-apply"));
			expect(view.onSubmit).toHaveBeenCalledExactlyOnceWith(
				expect.objectContaining({
					killsSomeone: true,
					resurrectSomeone: true,
					killTargetCount: count,
					resurrectTargetCount: count,
					applyStatusEffect: [statusId],
				}),
			);
			const reopened = reopenEditor(editor);
			expect(reopened.getItem("statuses", statusId)?.targetCount).toBe(count);
			view.unmount();
			renderEditorForm(reopened, "roles", "r_seer");
			for (const name of ["Kann töten", "Kann wiederbeleben", "Schlafend"]) {
				expect(
					screen.getByRole<HTMLInputElement>("checkbox", { name }).checked,
				).toBe(true);
			}
			for (const name of [
				"Anzahl Ziele für Kill",
				"Anzahl Ziele für Heilung",
			]) {
				expect(
					screen.getByRole<HTMLInputElement>("spinbutton", { name }).value,
				).toBe(String(count));
			}
		},
	);
});
