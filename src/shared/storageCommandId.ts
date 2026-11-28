export function createStorageCommandId(): string {
	if (typeof globalThis.crypto?.randomUUID === "function")
		return globalThis.crypto.randomUUID();
	if (typeof globalThis.crypto?.getRandomValues === "function") {
		const values = new Uint32Array(4);
		globalThis.crypto.getRandomValues(values);
		return [...values]
			.map((value) => value.toString(16).padStart(8, "0"))
			.join("-");
	}
	throw new Error("Die Plattform stellt keine sichere Zufallsquelle bereit.");
}
