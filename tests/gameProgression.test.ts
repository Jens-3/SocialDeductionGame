import { expect, it } from "vitest";
import type { GameState } from "../src/domain/gameFactory";
import {
	type AdvanceTimeOptions,
	advanceGameTime,
	rewindGameTime as rewindTime,
} from "../src/domain/gameProgression";
import { createFixedDomainServices, fixedDomainServices } from "./fixedClock";

const rewindGameTime = (game: GameState, options: AdvanceTimeOptions = {}) =>
	rewindTime(game, fixedDomainServices, options);

function gameAt(
	currentNight: number,
	phase: "setup" | "night" | "day",
): GameState {
	return {
		id: "game_test",
		name: "Test",
		isTemplate: false,
		createdAt: "2026-01-01T00:00:00.000Z",
		ruleSetSnapshot: {
			id: "rules_test",
			name: "Test",
			version: 1,
			teams: [],
			roles: [],
		},
		statusDefinitionsById: {},
		playersById: {},
		seatOrder: [],
		time: { currentNight, phase },
		log: [],
	};
}

it("schaltet die Spielzeit über Nacht, Tag und Setup zurück", () => {
	expect(
		rewindGameTime(gameAt(2, "night"), { addLogEntry: false }).time,
	).toEqual({
		currentNight: 1,
		phase: "day",
	});
	expect(rewindGameTime(gameAt(1, "day"), { addLogEntry: false }).time).toEqual(
		{
			currentNight: 1,
			phase: "night",
		},
	);
	expect(
		rewindGameTime(gameAt(1, "night"), { addLogEntry: false }).time,
	).toEqual({
		currentNight: 0,
		phase: "setup",
	});
});

it.each([
	["setup", 0, "night", 1],
	["night", 1, "day", 1],
	["day", 1, "night", 2],
] as const)(
	"schaltet %s %s weiter auf %s %s und protokolliert beide Zeitpunkte",
	(phase, night, nextPhase, nextNight) => {
		const game = gameAt(night, phase);
		const before = structuredClone(game);
		const next = advanceGameTime(
			game,
			createFixedDomainServices("2026-01-02T03:04:05.000Z"),
		);
		expect(next.time).toEqual({ currentNight: nextNight, phase: nextPhase });
		expect(next.log).toEqual([
			expect.objectContaining({
				id: "log_test_1",
				type: "time_advanced",
				night: nextNight,
				phase: nextPhase,
				createdAt: "2026-01-02T03:04:05.000Z",
				payload: { oldTime: before.time, newTime: next.time },
			}),
		]);
		expect(game).toEqual(before);
	},
);

it.each([advanceGameTime, rewindTime])(
	"weist ungültige Spielzeiten vor Änderungen zurück (%s)",
	(changeTime) => {
		const invalidTimes = [
			{ currentNight: -1, phase: "night" },
			{ currentNight: 1.5, phase: "day" },
			{ currentNight: Number.NaN, phase: "night" },
			{ currentNight: 0, phase: "night" },
			{ currentNight: 1, phase: "setup" },
			{ currentNight: 1, phase: "invalid" },
		];
		for (const time of invalidTimes) {
			const game = gameAt(0, "setup");
			game.time = time as GameState["time"];
			const before = structuredClone(game);
			expect(() => changeTime(game, fixedDomainServices)).toThrow();
			expect(game).toEqual(before);
		}
	},
);

it.each([advanceGameTime, rewindTime])(
	"bewahrt bei Vorlagen das vorhandene Log (%s)",
	(changeTime) => {
		const game = gameAt(1, "night");
		game.isTemplate = true;
		const next = changeTime(game, fixedDomainServices);
		expect(next.log).toBe(game.log);
		expect(next.time).not.toEqual(game.time);
	},
);

it("bleibt beim Zurückschalten aus Setup im Setup", () => {
	const game = gameAt(0, "setup");
	const next = rewindGameTime(game, { addLogEntry: false });
	expect(next.time).toEqual({ currentNight: 0, phase: "setup" });
	expect(next.log).toBe(game.log);
});
