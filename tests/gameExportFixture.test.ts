import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { hydrateGameState } from "../src/domain/gameValidation";
import { decodeGameDocument } from "../src/serialization/gameDocument";
import {
	createGameExportJsonText,
	type GameExportDocument,
} from "../src/serialization/gameExport";

it("initializes missing target counts in the legacy reference and exports a stable canonical document", () => {
	const text = readFileSync(
		"tests/fixtures/audio-memory-reference-v1.json",
		"utf8",
	);
	const expected = JSON.parse(text) as GameExportDocument;
	for (const role of expected.ruleSetSnapshot.roles) {
		role.killTargetCount = 1;
		role.resurrectTargetCount = 1;
	}
	const game = hydrateGameState(decodeGameDocument(JSON.parse(text)));
	const exported = createGameExportJsonText(game);
	expect(exported).toBe(JSON.stringify(expected, null, 2));
	const reimported = hydrateGameState(decodeGameDocument(JSON.parse(exported)));
	expect(createGameExportJsonText(reimported)).toBe(exported);
	expect(game.time).toEqual({ currentNight: 0, phase: "setup" });
	expect(game.seatOrder).toHaveLength(12);
	expect(game.playersById.p_bench_02.roles.actualRoleId).toBeNull();
});
