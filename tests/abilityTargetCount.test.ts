import { describe, expect, it } from "vitest";
import { validateAbilityTargetCount } from "../src/domain/abilityTargetCount";
import { createGameFromRuleSet } from "../src/domain/gameFactory";
import { repairRuleSet } from "../src/domain/ruleSetRepair";
import { assertRuleSetExportable } from "../src/domain/ruleSetValidation";
import {
	createStatusDefinition,
	editStatusDefinition,
} from "../src/domain/statusDefinitions";
import {
	createRuleSetDocumentStandalone,
	createRuleSetExportJsonText,
} from "../src/serialization/ruleSetExport";
import { abilityTargetCounts } from "./abilityTargetCountCases";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame, createTestRuleSet } from "./fixtures";
import { importRuleSetFromJsonText } from "./ruleSetImportTestHelper";

describe("Zielanzahl einer Fähigkeit", () => {
	it("verwendet 1 als Standard und akzeptiert 0", () => {
		expect(validateAbilityTargetCount(undefined)).toBe(1);
		for (const count of abilityTargetCounts)
			expect(validateAbilityTargetCount(count)).toBe(count);
		const result = createStatusDefinition(createTestGame(), {
			name: "Schlafend",
		});
		expect(result.statusDefinition.targetCount).toBe(1);
		const edited = editStatusDefinition(result.game, {
			statusId: result.statusDefinition.id,
			targetCount: 0,
		});
		expect(edited.statusDefinition.targetCount).toBe(0);
	});

	it.each([-1, -0.5, 0.5, 1.5, 100, 1000, NaN, Infinity])(
		"lehnt %s beim Erstellen und Bearbeiten ab",
		(targetCount) => {
			const game = createTestGame();
			expect(() =>
				createStatusDefinition(game, { name: "Schlafend", targetCount }),
			).toThrow(/ganze Zahl zwischen 0 und 99/);
			const result = createStatusDefinition(game, {
				name: "Schlafend",
				targetCount: 2,
			});
			expect(() =>
				editStatusDefinition(result.game, {
					statusId: result.statusDefinition.id,
					targetCount,
				}),
			).toThrow(/ganze Zahl zwischen 0 und 99/);
			expect(result.statusDefinition.targetCount).toBe(2);
		},
	);

	it.each(abilityTargetCounts)(
		"erhält Zielanzahl %i für alle drei Fähigkeiten beim Export, Import und Erstellen eines Spiels",
		(count) => {
			const rules = createTestRuleSet();
			rules.roles[0].killTargetCount = count;
			rules.roles[0].resurrectTargetCount = count;
			rules.statuses = [
				{ id: "d_sleeping", name: "Schlafend", targetCount: count },
			];
			expect(() => assertRuleSetExportable(rules)).not.toThrow();
			const imported = importRuleSetFromJsonText(
				createRuleSetExportJsonText(rules),
			).ruleSet;
			const game = createGameFromRuleSet({
				ruleSet: imported,
				playerCount: 3,
				services: createFixedDomainServices(),
			});
			expect(game.ruleSetSnapshot.roles[0]).toMatchObject({
				killTargetCount: count,
				resurrectTargetCount: count,
			});
			expect(game.statusDefinitionsById.d_sleeping.targetCount).toBe(count);
		},
	);

	it.each(["killTargetCount", "resurrectTargetCount", "targetCount"] as const)(
		"lehnt ungültige %s bei Import und Exportvalidierung ab",
		(field) => {
			for (const value of [-1, 1.5, 100]) {
				const rules = createTestRuleSet();
				rules.statuses = [{ id: "d_sleeping", name: "Schlafend" }];
				const document = createRuleSetDocumentStandalone(rules);
				if (field === "targetCount") {
					const status = document.statuses?.[0];
					expect(status).toBeDefined();
					if (!status) throw new Error("Statusdefinition fehlt im Export");
					status.targetCount = value;
				} else document.roles[0][field] = value;
				expect(() =>
					importRuleSetFromJsonText(JSON.stringify(document)),
				).toThrow(/ganze Zahl zwischen 0 und 99/);
				if (field === "targetCount") rules.statuses[0].targetCount = value;
				else rules.roles[0][field] = value;
				expect(() => assertRuleSetExportable(rules)).toThrow(
					/ganze Zahl zwischen 0 und 99/,
				);
			}
		},
	);

	it.each([-1, 1.5, 100])(
		"repariert die ungültige Anzahl %s auf 1 und erhält 0",
		(invalidCount) => {
			const rules = createTestRuleSet();
			rules.roles[0].killTargetCount = invalidCount;
			rules.roles[0].resurrectTargetCount = 0;
			rules.statuses = [
				{ id: "d_sleeping", name: "Schlafend", targetCount: invalidCount },
			];
			const repaired = repairRuleSet(rules).ruleSet;
			expect(repaired.roles[0]).toMatchObject({
				killTargetCount: 1,
				resurrectTargetCount: 0,
			});
			expect(repaired.statuses?.[0].targetCount).toBe(1);
		},
	);
});
