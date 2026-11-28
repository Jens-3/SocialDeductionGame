import type { GameObjectPersistence } from "./gameObjectPersistence";

export type PreparedGameSave = ReturnType<
	GameObjectPersistence["prepareSaveObject"]
>;

/** Gemeinsamer Zustand eines unterbrochenen Save-Workflows. */
export class PendingObjectSaveRegistry {
	readonly #entries = new Map<string, PreparedGameSave | undefined>();

	has(commandId: string): boolean {
		return this.#entries.has(commandId);
	}

	get(commandId: string): PreparedGameSave | undefined {
		return this.#entries.get(commandId);
	}

	set(commandId: string, prepared?: PreparedGameSave): void {
		this.#entries.set(commandId, prepared);
	}

	delete(commandId: string): void {
		this.#entries.delete(commandId);
	}
}
