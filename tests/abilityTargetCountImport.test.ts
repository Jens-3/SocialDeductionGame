import { describe, expect, it } from "vitest";
import { hydrateGameState } from "../src/domain/gameValidation";
import type { RuleSetDraft } from "../src/domain/ruleSet";
import { repairRuleSet } from "../src/domain/ruleSetRepair";
import { createRuleSetFromDraft } from "../src/domain/ruleSetValidation";
import { createTemplateFromGame } from "../src/domain/templateFactory";
import { decodeCurrentGameDocument } from "../src/serialization/gameDocumentFormat";
import { createGameExportDocument } from "../src/serialization/gameExport";
import { decodeCurrentLibraryDocument } from "../src/serialization/libraryDocument";
import { decodeRuleSetDocument } from "../src/serialization/ruleSetDocument";
import {
	createRuleSetDocumentStandalone,
	createRuleSetExportJsonText,
} from "../src/serialization/ruleSetExport";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame, createTestRuleSet } from "./fixtures";
import { importRuleSetFromJsonText } from "./ruleSetImportTestHelper";

const cases = Array.from({ length: 8 }, (_, mask) => ({
	mask,
	kill: mask & 1 ? undefined : 0,
	heal: mask & 2 ? undefined : 0,
	status: mask & 4 ? undefined : 0,
}));
type ImportCase = (typeof cases)[number];

function legacyRuleSet({ kill, heal, status }: ImportCase) {
	const document = createRuleSetDocumentStandalone(createTestRuleSet());
	document.roles[0].kills_someone = true;
	document.roles[0].resurrect_someone = true;
	document.roles[0].killTargetCount = kill;
	document.roles[0].resurrectTargetCount = heal;
	document.roles[0].apply_status_effect = ["d_sleeping"];
	document.statuses = [
		{ id: "d_sleeping", name: "Schlafend", targetCount: status },
	];
	return document;
}

function expectInitialized(document: RuleSetDraft, values: ImportCase) {
	expect(document.roles[0].killTargetCount).toBe(values.kill ?? 1);
	expect(document.roles[0].resurrectTargetCount).toBe(values.heal ?? 1);
	expect(document.statuses?.[0].targetCount).toBe(values.status ?? 1);
}

function parseJson(value: unknown): unknown {
	// JSON serialization deliberately removes the properties with undefined values.
	return JSON.parse(JSON.stringify(value)) as unknown;
}

describe("Fehlende Zielanzahlen beim Import", () => {
	it.each(cases)(
		"initialisiert jedes fehlende Feld unabhängig mit 1 und erhält 0 (Kombination $mask)",
		(values) => {
			const input = legacyRuleSet(values);
			expectInitialized(decodeRuleSetDocument(parseJson(input)), values);
			const imported = importRuleSetFromJsonText(JSON.stringify(input)).ruleSet;
			expectInitialized(imported, values);
			expectInitialized(
				createRuleSetFromDraft(input, { mode: "stored" }).ruleSet,
				values,
			);
			const exported = createRuleSetDocumentStandalone(imported);
			expectInitialized(exported, values);
			expectInitialized(
				importRuleSetFromJsonText(createRuleSetExportJsonText(imported))
					.ruleSet,
				values,
			);
		},
	);

	it.each(cases)(
		"initialisiert eingebettete Library-Regelwerke und erhält 0 (Kombination $mask)",
		(values) => {
			const rules = legacyRuleSet(values);
			const library = decodeCurrentLibraryDocument(
				parseJson({
					storageType: "social-deduction-app-library",
					storageVersion: 1,
					ruleSetsById: { ruleset_test_rules: rules },
				}),
			);
			expectInitialized(library.ruleSetsById.ruleset_test_rules, values);
		},
	);

	it.each(cases)(
		"initialisiert fehlende Werte auch im Reparaturpfad (Kombination $mask)",
		(values) => {
			expectInitialized(repairRuleSet(legacyRuleSet(values)).ruleSet, values);
		},
	);

	it.each(
		[false, true].flatMap((isTemplate) =>
			cases.map((values) => ({ ...values, isTemplate })),
		),
	)(
		"initialisiert Spielstand/Vorlage (isTemplate=$isTemplate, Kombination $mask)",
		(values) => {
			let game = createTestGame(1);
			if (values.isTemplate)
				game = createTemplateFromGame({
					game,
					services: createFixedDomainServices(),
				}).template;
			const document = createGameExportDocument(game);
			document.ruleSetSnapshot = legacyRuleSet(values);
			const loaded = hydrateGameState(
				decodeCurrentGameDocument(parseJson(document)),
			);
			expectInitialized(loaded.ruleSetSnapshot, values);
			expect(loaded.statusDefinitionsById.d_sleeping.targetCount).toBe(
				values.status ?? 1,
			);
			expectInitialized(
				createGameExportDocument(loaded).ruleSetSnapshot,
				values,
			);
		},
	);

	it.each(["killTargetCount", "resurrectTargetCount", "targetCount"] as const)(
		"behandelt null für %s weiterhin als ungültig",
		(field) => {
			const rules = legacyRuleSet(cases[0]);
			const role = {
				...rules.roles[0],
				...(field === "targetCount" ? {} : { [field]: null }),
			};
			const statuses = [
				{
					id: "d_sleeping",
					name: "Schlafend",
					targetCount: field === "targetCount" ? null : 0,
				},
			];
			expect(() =>
				decodeRuleSetDocument({ ...rules, roles: [role], statuses }),
			).toThrow(/muss eine Zahl sein/);
		},
	);
});
