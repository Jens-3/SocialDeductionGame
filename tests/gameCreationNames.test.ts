import { expect, it } from "vitest";
import { GamePreparationService } from "../src/application/gamePreparationService";
import type { GameState } from "../src/domain/gameState";
import {
	convertTemplateToGame,
	hydrateGameState,
} from "../src/domain/gameValidation";
import { getDisplayName } from "../src/domain/localizedNames";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame, createTestRuleSet } from "./fixtures";

it("bewahrt explizite Spielnamen bei übersetzten Standardnamen", () => {
	const game = new GamePreparationService(
		createFixedDomainServices(),
	).createGameFromRuleSet({
		ruleSet: createTestRuleSet(),
		playerCount: 1,
		name: "Unser Abend",
		defaultNames: {
			language: "en",
			playerLabel: "Player",
			playerCountLabel: "1 player",
		},
	});
	expect(game.name).toBe("Unser Abend");
	expect(game.playersById.p_player1?.name).toBe("Player 1");
});

it("übernimmt Vorlagennamen dauerhaft in der Erstellungssprache und erhält die mehrsprachige Vorlage", () => {
	const template = createTestGame(2);
	template.id = "template_evening";
	template.isTemplate = true;
	template.name = "Spieleabend";
	template.names = { de: "Spieleabend", en: "Evening game" };
	const player = template.playersById.p_player1;
	if (!player) throw new Error("Testspieler fehlt");
	player.name = "Spieler 1";
	player.names = { de: "Spieler 1", en: "Player 1" };
	const original = structuredClone(template);
	const game = convertTemplateToGame(template, "en-US");
	const reloaded = hydrateGameState(
		JSON.parse(JSON.stringify(game)) as GameState,
	);
	for (const language of ["de", "en", "fr"]) {
		expect(getDisplayName(reloaded, language)).toBe("Evening game");
		expect(
			getDisplayName(reloaded.playersById.p_player1 ?? player, language),
		).toBe("Player 1");
	}
	expect(template).toEqual(original);
	expect(game.names).toBeUndefined();
	expect(game.playersById.p_player1?.names).toBeUndefined();
	expect(game.playersById.p_player2?.name).toBe(
		template.playersById.p_player2?.name,
	);
});
