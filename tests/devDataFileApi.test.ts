import {
	createServer as createHttpServer,
	request as httpRequest,
	type Server,
} from "node:http";
import type { AddressInfo } from "node:net";
import { createServer, type Plugin, type ViteDevServer } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { repairInternalDataFileNames } from "../src/persistence/internalDataFileNameRepair";
import { RecoverableStorageWriteError } from "../src/persistence/ports/dataFileStorage";
import { BrowserDataFileStorage } from "../src/storage/browserDataFileStorage";
import { DevDataFileStorage } from "../src/storage/dataFileStorage.dev";
import viteConfig from "../vite.config.mjs";

vi.mock("../src/storage/devSeed", () => ({
	initializeDevDataFromBundle: vi.fn().mockResolvedValue(undefined),
}));

const source = { category: "game", fileName: "Test.json" } as const;
const target = { category: "game", fileName: "game_test.json" } as const;
const conflict = {
	status: "conflict",
	reason: "targetExists",
	file: source,
	targetFile: target,
} as const;
const endpoint =
	"/api/dev/data-files?category=game&fileName=Test.json&newFileName=game_test.json&newCategory=game";

describe("Entwicklungs-API für Dateien", () => {
	let vite: ViteDevServer | undefined;
	let http: Server | undefined;
	const originalFetch = globalThis.fetch;
	let baseUrl: string;
	let resetLibraryMessages = 0;
	const expectedResetLibraryMessage =
		"[info] Reset the development library with: pnpm run dev --reset-library";

	beforeEach(async () => {
		resetLibraryMessages = 0;
		const originalInfo = console.info.bind(console);
		vi.spyOn(console, "info").mockImplementation((...args: unknown[]) => {
			if (args.length === 1 && args[0] === expectedResetLibraryMessage) {
				resetLibraryMessages += 1;
				return;
			}
			originalInfo(...args);
		});
		if (typeof viteConfig !== "function")
			throw new Error("Vite-Konfiguration muss eine Factory sein.");
		const config = viteConfig({ command: "serve", mode: "development" });
		const plugins = config.plugins?.filter(
			(value): value is Plugin =>
				!!value &&
				typeof value === "object" &&
				"name" in value &&
				(value.name === "dev-game-files" || value.name === "not-found"),
		);
		if (plugins?.length !== 2)
			throw new Error("Entwicklungs-API- oder 404-Plugin fehlt.");
		vite = await createServer({
			configFile: false,
			appType: config.appType,
			plugins,
			server: { middlewareMode: true, hmr: false, watch: null },
		});
		http = createHttpServer(vite.middlewares);
		await new Promise<void>((resolve) => http?.listen(0, "127.0.0.1", resolve));
		const address = http.address() as AddressInfo;
		baseUrl = `http://127.0.0.1:${address.port}`;
		vi.stubGlobal("fetch", (input: string | URL, init?: RequestInit) =>
			originalFetch(new URL(input, baseUrl), init),
		);
	});

	afterEach(async () => {
		if (http) {
			http.closeAllConnections();
			await new Promise<void>((resolve, reject) =>
				http?.close((error) => (error ? reject(error) : resolve())),
			);
		}
		await vite?.close();
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		expect(
			resetLibraryMessages,
			`Erwartete genau einmal: ${expectedResetLibraryMessage}`,
		).toBe(1);
	});

	it("liefert bei belegtem Ziel HTTP 409 mit dem Konfliktergebnis", async () => {
		const rename = vi
			.spyOn(DevDataFileStorage.prototype, "renameInternal")
			.mockResolvedValue(conflict);
		const response = await fetch(new URL(endpoint, baseUrl), {
			method: "PATCH",
		});
		expect(response.status).toBe(409);
		expect(await response.json()).toEqual(conflict);
		expect(rename).toHaveBeenCalledExactlyOnceWith(source, target);
	});

	it("reicht den Konflikt bis zur Dateinamenreparatur weiter", async () => {
		vi.spyOn(
			DevDataFileStorage.prototype,
			"listInternalFileNames",
		).mockResolvedValue([source.fileName]);
		const rename = vi
			.spyOn(DevDataFileStorage.prototype, "renameInternal")
			.mockResolvedValue(conflict);
		await expect(
			repairInternalDataFileNames(new BrowserDataFileStorage()),
		).rejects.toMatchObject({
			name: "ObjectStorageError",
			reason: "targetExists",
		});
		expect(rename).toHaveBeenCalledExactlyOnceWith(source, target);
	});

	it("meldet eine erfolgreiche Umbenennung weiterhin als Erfolg", async () => {
		const rename = vi
			.spyOn(DevDataFileStorage.prototype, "renameInternal")
			.mockResolvedValue(undefined);
		await expect(
			new BrowserDataFileStorage().renameInternal(source, target),
		).resolves.toBeUndefined();
		expect(rename).toHaveBeenCalledExactlyOnceWith(source, target);
	});

	it.each([
		["GET", "/api/dev/data-files?category=unbekannt"],
		["GET", "/api/dev/data-files?category=game&fileName=test.txt"],
		["POST", "/api/dev/storage-recoveries?recoveryKey=game%3A%25"],
		["GET", "/api/dev/assets/roles/%FF"],
		["GET", "/api/dev/assets/roles/TEST"],
	])(
		"meldet ungültige Eingaben bei %s %s als HTTP 400",
		async (method, path) => {
			const response = await fetch(new URL(path, baseUrl), { method });
			expect(response.status).toBe(400);
			expect(await response.json()).toHaveProperty("error");
		},
	);

	it.each([
		["ENOENT", 404],
		["EACCES", 500],
	])(
		"meldet Dateisystemfehler %s bei Umbenennungen als HTTP %i",
		async (code, status) => {
			const message = "Datei konnte nicht umbenannt werden.";
			vi.spyOn(
				DevDataFileStorage.prototype,
				"renameInternal",
			).mockRejectedValue(Object.assign(new Error(message), { code }));
			const response = await fetch(new URL(endpoint, baseUrl), {
				method: "PATCH",
			});
			expect(response.status).toBe(status);
			expect(await response.json()).toEqual({ error: message });
		},
	);

	it("meldet einen wiederaufnehmbaren Schreibfehler als HTTP 409", async () => {
		const error = new RecoverableStorageWriteError(
			"Datei konnte nicht geschrieben werden.",
			"command-id",
			"diskFull",
		);
		vi.spyOn(DevDataFileStorage.prototype, "writeInternal").mockRejectedValue(
			error,
		);
		const response = await fetch(
			new URL(
				"/api/dev/data-files?category=game&fileName=game_test.json",
				baseUrl,
			),
			{ method: "PUT", body: "{}" },
		);
		expect(response.status).toBe(409);
		expect(await response.json()).toEqual({
			error: error.message,
			code: error.code,
			commandId: error.commandId,
			reason: error.reason,
		});
	});

	it("weist ungültige Anfrage-URLs mit HTTP 400 ab und verarbeitet weitere Anfragen", async () => {
		const rename = vi
			.spyOn(DevDataFileStorage.prototype, "renameInternal")
			.mockResolvedValue(undefined);
		const invalidResponse = await new Promise<{
			statusCode: number | undefined;
			body: string;
		}>((resolve, reject) => {
			const request = httpRequest(baseUrl, { path: "//[" }, (response) => {
				let body = "";
				response.setEncoding("utf8");
				response.on("data", (chunk: string) => {
					body += chunk;
				});
				response.on("end", () =>
					resolve({ statusCode: response.statusCode, body }),
				);
				response.on("error", reject);
			});
			request.setTimeout(2000, () => {
				request.destroy(new Error("Keine Antwort auf ungültige Anfrage-URL."));
			});
			request.on("error", reject);
			request.end();
		});
		expect(invalidResponse).toEqual({
			statusCode: 400,
			body: JSON.stringify({ error: "Ungültige Anfrage-URL." }),
		});
		expect(rename).not.toHaveBeenCalled();

		const response = await fetch(new URL(endpoint, baseUrl), {
			method: "PATCH",
		});
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true });
		expect(rename).toHaveBeenCalledExactlyOnceWith(source, target);
	});
});
