import { describe, expect, it } from "vitest";
import { toHexColor } from "../src/domain/color";
import {
	convertTemplateToGame,
	hydrateGameState,
} from "../src/domain/gameValidation";
import { type PlayerStatus, Role, Team } from "../src/domain/models";
import { applyStatusToPlayer } from "../src/domain/playerActions";
import { deleteStatusDefinition } from "../src/domain/statusDefinitions";
import { createTemplateFromGame } from "../src/domain/templateFactory";
import { decodeCurrentGameDocument } from "../src/serialization/gameDocumentFormat";
import { createGameExportDocument } from "../src/serialization/gameExport";
import { createFixedDomainServices, fixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

describe("Historische Setup-Statusdaten", () => {
	const validStatus: PlayerStatus = {
		id: "s_valid",
		statusId: "d_marked",
		fromNight: 0,
		untilNight: null,
		note: "Gültig",
	};
	function gameWithHistoricalPayload(
		payload: Record<string, unknown> | undefined,
	) {
		const game = createTestGame(1);
		const definition = { id: "d_marked", name: "Marked" };
		game.ruleSetSnapshot.statuses = [definition];
		game.statusDefinitionsById = { d_marked: definition };
		game.log = [
			{
				id: "log_valid",
				night: 0,
				phase: "setup",
				createdAt: "2026-01-02T03:04:05.000Z",
				type: "status_added",
				text: "Gültig",
				payload: { playerId: "p_player1", status: validStatus },
			},
			{
				id: "log_historical",
				night: 0,
				phase: "setup",
				createdAt: "2026-01-02T03:04:05.000Z",
				type: "status_added",
				text: "Historisch",
				payload,
			},
		];
		return game;
	}

	it.each([
		[undefined],
		[{}],
		[{ playerId: 42, status: validStatus }],
		[{ playerId: "p_player1", status: {} }],
		...[
			{ id: 42 },
			{ statusId: 42 },
			{ fromNight: 0.5 },
			{ untilNight: "forever" },
			{ note: 42 },
			{ source: { playerId: 42 } },
			{ source: { playerId: "p_player1", roleSourceType: "invalid" } },
			{ source: { playerId: "p_player1", roleIdAtTime: 42 } },
			{ source: { playerId: "p_player1", roleNameAtTime: 42 } },
		].map((invalid): [Record<string, unknown>] => [
			{
				playerId: "p_player1",
				status: { ...validStatus, id: "s_invalid", ...invalid },
			},
		]),
	])(
		"ignoriert unvollständige oder ungültige historische Payloads (%j) ohne gültige Zustände zu verlieren",
		(payload) => {
			const game = gameWithHistoricalPayload(payload);
			const before = structuredClone(game);
			const { template } = createTemplateFromGame({
				game,
				services: fixedDomainServices,
			});
			expect(template.playersById.p_player1?.statuses).toEqual([validStatus]);
			expect(template.time).toEqual({ currentNight: 0, phase: "setup" });
			expect(game).toEqual(before);
		},
	);

	it("ignoriert Zustände für unbekannte Spieler und meldet den betroffenen Logeintrag", () => {
		const game = gameWithHistoricalPayload({
			playerId: "p_missing",
			status: { ...validStatus, id: "s_missing" },
		});
		const { template, warnings } = createTemplateFromGame({
			game,
			services: fixedDomainServices,
		});
		expect(template.playersById.p_player1?.statuses).toEqual([validStatus]);
		expect(template.playersById.p_missing).toBeUndefined();
		expect(
			warnings.find(({ code }) => code === "SETUP_STATUS_LOG_PLAYER_MISSING")
				?.message,
		).toContain("log_historical");
	});

	it("stellt gelöschte Zustandsdefinitionen aus dem Setup-Log nicht wieder her", () => {
		const game = gameWithHistoricalPayload(undefined);
		const definition = { id: "d_removed", name: "Removed" };
		game.ruleSetSnapshot.statuses?.push(definition);
		game.statusDefinitionsById[definition.id] = definition;
		const { logEntry } = applyStatusToPlayer(
			game,
			fixedDomainServices,
			"p_player1",
			definition.id,
		);
		const edited = deleteStatusDefinition(game, definition.id).game;
		expect(logEntry).not.toBeNull();
		expect(edited.log).toContain(logEntry);

		const { template } = createTemplateFromGame({
			game: edited,
			services: fixedDomainServices,
		});
		const hydrated = hydrateGameState(template);
		expect(hydrated.playersById.p_player1?.statuses).toEqual([validStatus]);
		expect(hydrated.statusDefinitionsById[definition.id]).toBeUndefined();
		expect(hydrated.log).toEqual([]);
	});

	it("übernimmt einen flachen historischen Zustand mit Standardzeiten und verwirft ungültige optionale Felder", () => {
		const game = gameWithHistoricalPayload({
			playerId: "p_player1",
			id: "s_flat",
			statusId: "d_marked",
			fromNight: "unknown",
			untilNight: "unknown",
			source: { playerId: 42 },
			note: 42,
		});
		const { template } = createTemplateFromGame({
			game,
			services: fixedDomainServices,
		});
		expect(template.playersById.p_player1?.statuses).toEqual([
			validStatus,
			{
				id: "s_flat",
				statusId: "d_marked",
				fromNight: 0,
				untilNight: 0,
				source: undefined,
				note: undefined,
			},
		]);
	});
});

describe("Vorlagen mit freien Sitzplätzen", () => {
	it.each(["status", "playerStatus", "flat"])(
		"stellt Setup-Zustände aus dem Logformat %s wieder her und anonymisiert die Quelle",
		(format) => {
			const game = createTestGame(2);
			const definition = { id: "d_marked", name: "Marked" };
			game.ruleSetSnapshot.statuses = [definition];
			game.statusDefinitionsById = { d_marked: definition };
			game.seatOrder = ["p_player2", "p_player1"];
			const status: PlayerStatus = {
				id: "s_setup",
				statusId: "d_marked",
				fromNight: 2,
				untilNight: 3,
				source: {
					playerId: "p_player2",
					roleSourceType: "actual",
					roleIdAtTime: "r_seer",
					roleNameAtTime: "Seer",
				},
				note: "Setup-Vorgabe",
			};
			game.log = [
				{
					id: "log_setup",
					night: 0,
					phase: "setup",
					createdAt: "2026-01-02T03:04:05.000Z",
					type: "status_added",
					text: "Setup-Zustand",
					payload: {
						playerId: "p_player1",
						...(format === "flat"
							? { ...status, statusInstanceId: status.id }
							: { [format]: status }),
					},
				},
			];
			const before = structuredClone(game);
			const { template } = createTemplateFromGame({
				game,
				services: fixedDomainServices,
			});
			expect(template.playersById.p_player2?.statuses).toEqual([
				{
					...status,
					fromNight: 0,
					source: { ...status.source, playerId: "p_player1" },
				},
			]);
			expect(template.playersById.p_player1?.statuses).toEqual([]);
			expect(template.log).toEqual([]);
			expect(game).toEqual(before);
		},
	);

	it("behält aktuelle Setup-Zustände einmalig und ignoriert spätere Logzustände", () => {
		const game = createTestGame(1);
		const definition = { id: "d_marked", name: "Marked" };
		game.ruleSetSnapshot.statuses = [definition];
		game.statusDefinitionsById = { d_marked: definition };
		const status: PlayerStatus = {
			id: "s_setup",
			statusId: "d_marked",
			fromNight: 0,
			untilNight: null,
			note: "Aktuell",
		};
		game.playersById.p_player1.statuses = [status];
		game.log = [
			{
				id: "log_setup",
				night: 0,
				phase: "setup",
				createdAt: "2026-01-02T03:04:05.000Z",
				type: "status_added",
				text: "Setup",
				payload: {
					playerId: "p_player1",
					status: { ...status, note: "Historisch" },
				},
			},
			{
				id: "log_later",
				night: 1,
				phase: "night",
				createdAt: "2026-01-02T03:04:05.000Z",
				type: "status_added",
				text: "Später",
				payload: {
					playerId: "p_player1",
					status: { ...status, id: "s_later", fromNight: 1 },
				},
			},
		];
		const { template } = createTemplateFromGame({
			game,
			services: fixedDomainServices,
		});
		expect(template.playersById.p_player1?.statuses).toEqual([status]);
	});

	it("anonymisiert ein Savegame zum fachlich neutralen Template", () => {
		const game = createTestGame(2);
		const firstPlayer = game.playersById.p_player1;
		const secondPlayer = game.playersById.p_player2;
		if (!firstPlayer || !secondPlayer) throw new Error("Testspieler fehlen.");

		game.ruleSetSnapshot.teams[0] = new Team({
			id: "t_good",
			name: "Good",
			names: { de: "Gut" },
			color: "123456",
			teamOrder: 7,
		});
		game.ruleSetSnapshot.roles[0] = new Role({
			id: "r_seer",
			name: "Seer",
			names: { de: "Seherin" },
			teamId: "t_good",
			night: { first: { order: 2 }, other: { order: 4 } },
			isUnique: true,
		});
		const statusDefinition = {
			id: "d_marked",
			name: "Marked",
			names: { de: "Markiert" },
			defaultDuration: 2,
		};
		game.ruleSetSnapshot.statuses = [statusDefinition];
		game.statusDefinitionsById = { d_marked: statusDefinition };

		firstPlayer.name = "Alice Example";
		firstPlayer.names = { de: "Alice Beispiel" };
		firstPlayer.color = toHexColor("AABBCC");
		firstPlayer.lifeState = "dead_vote_spent";
		firstPlayer.removed = { night: 2, phase: "day" };
		firstPlayer.roles = {
			actualRoleId: "r_seer",
			shownRoleIds: ["r_villager"],
			nightRoleId: "r_seer",
			claimedRoleId: "r_villager",
		};
		firstPlayer.statuses = [
			{
				id: "status_1",
				statusId: "d_marked",
				fromNight: 1,
				untilNight: 3,
			},
		];
		secondPlayer.name = "Bob Example";
		secondPlayer.names = { de: "Bob Beispiel" };
		secondPlayer.color = toHexColor("112233");
		secondPlayer.lifeState = "doubledead_vote_available";
		secondPlayer.roles = {
			actualRoleId: "r_villager",
			shownRoleIds: ["r_villager"],
			nightRoleId: "r_villager",
		};
		secondPlayer.statuses = [
			{
				id: "status_2",
				statusId: "d_marked",
				fromNight: 0,
				untilNight: null,
			},
		];
		game.time = { currentNight: 3, phase: "night" };
		game.log = [
			{
				id: "log_1",
				night: 3,
				phase: "night",
				createdAt: "2026-07-14T11:00:00.000Z",
				type: "test",
				text: "Darf nicht im Template bleiben",
			},
		];

		const originalRoles = game.ruleSetSnapshot.roles.map((role) => ({
			id: role.id,
			name: role.name,
			teamId: role.teamId,
			night: structuredClone(role.night),
		}));
		const originalTeams = game.ruleSetSnapshot.teams.map((team) => ({
			id: team.id,
			name: team.name,
			teamOrder: team.teamOrder,
			color: team.color,
		}));
		const originalDefinitions = Object.values(game.statusDefinitionsById).map(
			(definition) => ({ id: definition.id, name: definition.name }),
		);
		const originalPlayerRoles = {
			"Alice Example": structuredClone(firstPlayer.roles),
			"Bob Example": structuredClone(secondPlayer.roles),
		};
		const aliceId = "p_player1";
		const bobId = "p_player2";

		const { template } = createTemplateFromGame({
			services: fixedDomainServices,
			game,
		});

		expect(template.isTemplate).toBe(true);
		expect(template.time).toEqual({ currentNight: 0, phase: "setup" });
		expect(template.log).toEqual([]);
		expect(
			template.ruleSetSnapshot.roles.map((role) => ({
				id: role.id,
				name: role.name,
				teamId: role.teamId,
				night: role.night,
			})),
		).toEqual(originalRoles);
		expect(
			template.ruleSetSnapshot.teams.map((team) => ({
				id: team.id,
				name: team.name,
				teamOrder: team.teamOrder,
				color: team.color,
			})),
		).toEqual(originalTeams);
		expect(
			Object.values(template.statusDefinitionsById).map((definition) => ({
				id: definition.id,
				name: definition.name,
			})),
		).toEqual(originalDefinitions);
		expect(template.seatOrder).toEqual([aliceId, bobId]);
		expect(Object.keys(template.playersById)).toEqual([aliceId, bobId]);

		const alice = template.playersById[aliceId];
		const bob = template.playersById[bobId];
		expect(alice).toEqual(
			expect.objectContaining({
				id: aliceId,
				name: "Player 1",
				color: "AABBCC",
				lifeState: "alive",
				roles: originalPlayerRoles["Alice Example"],
			}),
		);
		expect(bob).toEqual(
			expect.objectContaining({
				id: bobId,
				name: "Player 2",
				color: "112233",
				lifeState: "alive",
				roles: originalPlayerRoles["Bob Example"],
			}),
		);
		expect(alice?.names).toBeUndefined();
		expect(bob?.names).toBeUndefined();
		expect(alice?.removed).toBeUndefined();
		expect(bob?.removed).toBeUndefined();
	});

	it("ordnet archivierte und nicht sitzende Spieler deterministisch hinter den Sitzplätzen ein", () => {
		const game = createTestGame(5);
		game.seatOrder = ["p_player1", "p_empty", "p_player2"];
		const third = game.playersById.p_player3;
		const fourth = game.playersById.p_player4;
		const fifth = game.playersById.p_player5;
		if (!third || !fourth || !fifth) throw new Error("Testspieler fehlen.");
		third.removed = { night: 2, phase: "day" };
		fifth.removed = { night: 1, phase: "night" };

		const result = createTemplateFromGame({
			services: fixedDomainServices,
			game,
		});

		expect(result.template.seatOrder).toEqual([
			"p_player1",
			"p_empty",
			"p_player3",
			"p_player4",
			"p_player5",
			"p_player6",
		]);
		expect(
			result.template.seatOrder.map(
				(id) => result.template.playersById[id]?.name ?? id,
			),
		).toEqual([
			"Player 1",
			"p_empty",
			"Player 3",
			"Player 4",
			"Player 5",
			"Player 6",
		]);
		expect(result.warnings.map(({ code }) => code)).toEqual([
			"ARCHIVED_PLAYER_REINSERTED",
			"ARCHIVED_PLAYER_REINSERTED",
			"UNSEATED_PLAYER_REINSERTED",
		]);
	});

	it("ändert den Basisnamen und bewahrt lokalisierte Namen ohne Rename-Sprache", () => {
		const game = createTestGame(1);
		game.name = "Abendrunde";
		game.names = { en: "Evening game" };

		const result = createTemplateFromGame({
			services: createFixedDomainServices("2026-08-09T10:11:12.000Z"),
			game,
			language: "en",
			name: "Reusable setup",
		});

		expect(result.template).toMatchObject({
			id: "template_reusable_setup",
			name: "Reusable setup",
			names: { en: "Evening game" },
			createdAt: "2026-08-09T10:11:12.000Z",
			isTemplate: true,
		});
		expect(result.message).toBe(
			"Vorlage Evening game aus Spielstand Evening game erstellt.",
		);
	});

	it("erstellt und repariert die Vorlage ohne das Quellspiel zu verändern", () => {
		const game = createTestGame(2);
		(game.ruleSetSnapshot.teams[0] as { id: string }).id = "Ungültiges Team";
		const role = game.ruleSetSnapshot.roles[0];
		if (!role) throw new Error("Testrolle fehlt.");
		role.teamId = "Ungültiges Team";
		const sourceSnapshot = structuredClone(game);

		const result = createTemplateFromGame({
			services: fixedDomainServices,
			game,
		});

		expect(game).toEqual(sourceSnapshot);
		expect(result.template.ruleSetSnapshot).not.toBe(game.ruleSetSnapshot);
		expect(result.template.playersById).not.toBe(game.playersById);
		expect(result.template.ruleSetSnapshot.teams[0]?.id).toBe(
			"t_ungultiges_team",
		);
		expect(result.warnings).toContainEqual(
			expect.objectContaining({ code: "IDS_REPAIRED" }),
		);
	});

	it("bewahrt mehrfaches p_empty beim Erstellen einer Vorlage", () => {
		const game = createTestGame(2);
		game.seatOrder = ["p_player1", "p_empty", "p_empty", "p_player2"];

		const { template } = createTemplateFromGame({
			services: createFixedDomainServices("2026-07-14T12:00:00.000Z"),
			game,
		});

		expect(template.seatOrder).toEqual([
			"p_player1",
			"p_empty",
			"p_empty",
			"p_player4",
		]);
		expect(template.playersById.p_empty).toBeUndefined();
		expect(template).not.toHaveProperty("fileType");
		expect(template).not.toHaveProperty("schemaVersion");
		expect(Object.keys(template.playersById)).toEqual([
			"p_player1",
			"p_player4",
		]);
	});

	it("stellt freie Sitzplätze beim Laden einer Vorlage wieder her", () => {
		const game = createTestGame(2);
		game.seatOrder = ["p_player1", "p_empty", "p_empty", "p_player2"];
		const template = createTemplateFromGame({
			services: fixedDomainServices,
			game,
		}).template;

		const loaded = convertTemplateToGame(
			hydrateGameState(
				decodeCurrentGameDocument(
					JSON.parse(JSON.stringify(createGameExportDocument(template))),
				),
			),
		);

		expect(loaded.seatOrder).toEqual(template.seatOrder);
		expect(loaded.playersById.p_empty).toBeUndefined();
		expect(Object.keys(loaded.playersById)).toEqual(["p_player1", "p_player4"]);
	});
});
