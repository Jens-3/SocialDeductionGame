import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer, type Plugin, preview } from "vite";
import { afterEach, expect, it, vi } from "vitest";
import viteConfig from "../vite.config.mjs";

vi.mock("../src/storage/devSeed", () => ({
	initializeDevDataFromBundle: vi.fn().mockResolvedValue(undefined),
}));

afterEach(() => vi.unstubAllEnvs());

it.each([
	{ kind: "development", base: "/" },
	{ kind: "development", base: "/repository/" },
	{ kind: "preview", base: "/" },
	{ kind: "preview", base: "/repository/" },
])(
	"liefert passende Seiten- und API-Antworten ($kind, $base)",
	async ({ kind, base }) => {
		vi.stubEnv("SDG_PWA_BASE_PATH", base);
		if (typeof viteConfig !== "function")
			throw new Error("Vite-Konfiguration muss eine Factory sein.");
		const config = viteConfig({ command: "serve", mode: "development" });
		const plugins = config.plugins?.filter(
			(value): value is Plugin =>
				!!value &&
				typeof value === "object" &&
				"name" in value &&
				(value.name === "not-found" ||
					(kind === "preview" && value.name === "dev-game-files")),
		);
		if (plugins?.length !== (kind === "preview" ? 2 : 1))
			throw new Error("404- oder Entwicklungs-API-Plugin fehlt.");
		const output = await mkdtemp(join(tmpdir(), "sdg-http-not-found-"));
		await mkdir(join(output, "legal/de"), { recursive: true });
		await mkdir(join(output, "icons"));
		await writeFile(join(output, "index.html"), "<h1>App</h1>");
		await writeFile(
			join(output, "legal/de/privacy-policy.html"),
			"<h1>Datenschutz</h1>",
		);
		await writeFile(join(output, "icons/icon-192.png"), "test asset");
		const options = {
			configFile: false as const,
			appType: config.appType,
			base,
			plugins,
			build: { outDir: output },
			server: { host: "127.0.0.1", port: 0, hmr: false as const, watch: null },
			preview: { host: "127.0.0.1", port: 0 },
		};
		const server =
			kind === "preview" ? await preview(options) : await createServer(options);
		try {
			if ("listen" in server) await server.listen();
			const address = server.httpServer?.address() as AddressInfo;
			const url = `http://127.0.0.1:${address.port}${base}`;
			for (const path of [
				"",
				"index.html?test=1",
				"legal/de/privacy-policy.html",
				"icons/icon-192.png",
			]) {
				const response = await fetch(url + path, {
					headers: { Accept: "text/html" },
				});
				expect(response.status, path).toBe(200);
				await response.text();
			}
			for (const path of [
				"existiert-nicht",
				"verschachtelt/fehlt",
				"fehlt.html",
			]) {
				const response = await fetch(url + path, {
					headers: { Accept: "text/html" },
				});
				expect(response.status, path).toBe(404);
				expect(response.headers.get("content-type")).toContain("text/html");
				const body = await response.text();
				expect(body).toContain("Seite nicht gefunden");
				expect(body).toContain(`href="${base}"`);
			}
			for (const accept of ["text/html", "application/json", "*/*"]) {
				for (const method of ["GET", "POST"]) {
					const response = await fetch(`${url}api/dev/existiert-nicht`, {
						method,
						headers: { Accept: accept },
					});
					expect(response.status).toBe(404);
					expect(response.headers.get("content-type")).toContain(
						"application/json",
					);
					expect(await response.json()).toEqual({
						error: "API-Endpunkt nicht gefunden.",
					});
				}
			}
			if (kind === "preview") {
				for (const endpoint of [
					"api/dev/data-files?category=game",
					"api/dev/storage-recoveries",
				]) {
					const response = await fetch(url + endpoint);
					expect(response.status, endpoint).toBe(404);
					expect(await response.json()).toEqual({
						error: "API-Endpunkt nicht gefunden.",
					});
				}
			}
			const head = await fetch(`${url}existiert-nicht`, { method: "HEAD" });
			expect(head.status).toBe(404);
			expect(await head.text()).toBe("");
		} finally {
			await server.close();
			await rm(output, { recursive: true, force: true });
		}
	},
);
