import { describe, expect, it, vi } from "vitest";
import { GameObjectPersistence } from "../src/persistence/gameObjectPersistence";
import type { StoredByteDocument } from "../src/persistence/ports/dataFileStorage";
import { createGameExportDocument } from "../src/serialization/gameExport";
import { fixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

function setup() {
	const game = createTestGame();
	const template = {
		...createTestGame(),
		id: "template_cache",
		isTemplate: true,
	};
	const stored = [game, template].map(
		(document): StoredByteDocument => ({
			category: document.isTemplate ? "template" : "game",
			fileName: `${document.id}.json`,
			bytes: new TextEncoder().encode(
				JSON.stringify(createGameExportDocument(document)),
			),
		}),
	);
	const readInternal = vi.fn(() =>
		Promise.resolve({ status: "success" as const, bytes: stored[0].bytes }),
	);
	const readAllInternal = vi.fn((category: string) =>
		Promise.resolve(stored.filter((entry) => entry.category === category)),
	);
	const persistence = new GameObjectPersistence(
		{ readInternal, readAllInternal },
		fixedDomainServices,
	);
	return { persistence, readInternal, readAllInternal, stored, game, template };
}

describe("game JSON text cache", () => {
	it("releases all game texts while retaining template texts", async () => {
		const { persistence, readInternal, game, template } = setup();
		await persistence.readAllObjectMetadata("game", "de");
		await persistence.readAllObjectMetadata("template", "de");
		persistence.clearTextCache("game");
		await persistence.loadObject("template", template.id, "de");
		expect(readInternal).not.toHaveBeenCalled();
		await persistence.loadObject("game", game.id, "de");
		expect(readInternal).toHaveBeenCalledOnce();
	});

	it("does not restore texts from a list request that finishes after release", async () => {
		const { persistence, readInternal, readAllInternal, stored, game } =
			setup();
		let finish!: (documents: StoredByteDocument[]) => void;
		readAllInternal.mockImplementationOnce(
			() =>
				new Promise((resolve) => {
					finish = resolve;
				}),
		);
		const listing = persistence.readAllObjectMetadata("game", "de");
		persistence.clearTextCache("game");
		finish([stored[0]]);
		await listing;
		await persistence.loadObject("game", game.id, "de");
		expect(readInternal).toHaveBeenCalledOnce();
	});

	it("does not restore texts from an individual read that finishes after release", async () => {
		const { persistence, readInternal, stored, game } = setup();
		let finish!: (result: { status: "success"; bytes: Uint8Array }) => void;
		readInternal.mockImplementationOnce(
			() =>
				new Promise((resolve) => {
					finish = resolve;
				}),
		);
		const loading = persistence.loadObject("game", game.id, "de");
		persistence.clearTextCache("game");
		finish({ status: "success", bytes: stored[0].bytes });
		await loading;
		await persistence.loadObject("game", game.id, "de");
		expect(readInternal).toHaveBeenCalledTimes(2);
	});
});
