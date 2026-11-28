import {
	createGameUseCases,
	type SavedGameSummary,
} from "../src/application/gameUseCases";
import { createLibraryUseCases } from "../src/application/libraryUseCases";
import { RuleSetExportService } from "../src/application/ruleSetExportService";
import { createObjectPersistence } from "../src/persistence/objectPersistence";
import type { DataFileStorage } from "../src/persistence/ports/dataFileStorage";
import { createFixedDomainServices } from "./fixedClock";
import { missingRead } from "./storageReadResult";

export function createGuiScenarioServices(
	storage: DataFileStorage = {
		readInternal: (file) => Promise.resolve(missingRead(file)),
	},
) {
	const domain = createFixedDomainServices();
	const persistence = createObjectPersistence(storage, domain);
	return {
		game: createGameUseCases(persistence, domain),
		library: createLibraryUseCases(persistence, domain),
		ruleSetExport: new RuleSetExportService(persistence.transfer),
	};
}

export function savedGameSummary(
	overrides: Partial<SavedGameSummary> = {},
): SavedGameSummary {
	return {
		id: "game_alpha",
		storageKey: "opaque-alpha",
		name: "Alpha",
		ruleSetName: "Dorf",
		storedAt: "2026-01-02T03:04:05.000Z",
		playerCount: 3,
		currentNight: 1,
		phase: "night",
		...overrides,
	};
}

export function loadedGames(metadata: SavedGameSummary[]) {
	return {
		status: "loaded" as const,
		metadata,
		ids: metadata.map(({ id }) => id),
		problems: [],
	};
}

export function deferred<T>() {
	let resolve!: (value: T | PromiseLike<T>) => void;
	let reject!: (reason: unknown) => void;
	const promise = new Promise<T>((accept, fail) => {
		resolve = accept;
		reject = fail;
	});
	return { promise, resolve, reject };
}
