import type { GameState } from "../application/gameUseCases";
import type { RuleSet } from "../application/libraryUseCases";
import type { ScenarioEditorFactory } from "../application/scenarioEditor";
import type { createGuiTranslator } from "./i18n/translate";

export function formatRuleSetMetadata(
	t: ReturnType<typeof createGuiTranslator>,
	{ version, teams, roles }: { version: number; teams: number; roles: number },
): string {
	return [
		t("scenarios.ruleSetVersion", { version }),
		t("scenarios.ruleSetTeams", { count: teams }),
		t("scenarios.ruleSetRoles", { count: roles }),
	].join(" · ");
}

export type ScenarioType = "ruleSet" | "template";

export type ScenarioSummary = {
	storageKey: string;
	id: string;
	restoredIndex?: number;
	name: string;
	names: Record<string, string>;
	type: ScenarioType;
	metadata: string;
	detail: string;
};

export function isGameState(
	document: RuleSet | GameState,
): document is GameState {
	return "playersById" in document && "seatOrder" in document;
}

export function requireEditorFactory(
	factory: ScenarioEditorFactory | undefined,
): ScenarioEditorFactory {
	if (!factory) throw new Error("Der Szenario-Editor ist nicht initialisiert.");
	return factory;
}
