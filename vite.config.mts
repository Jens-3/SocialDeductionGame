import { execFile } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import { dirname, relative, resolve } from "node:path";
import { promisify } from "node:util";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { isImageAssetCategory } from "./src/application/ports/imageResourceStorage";
import { InternalStorageCommandQueue } from "./src/persistence/internalStorageCommandQueue";
import type { DataFileCategory } from "./src/persistence/ports/dataFileStorage";
import { isRecoverableStorageWriteError } from "./src/persistence/ports/dataFileStorage";
import { DevDataFileStorage } from "./src/storage/dataFileStorage.dev";
import { initializeDevDataFromBundle } from "./src/storage/devSeed";
import { DevImageResourceStorage } from "./src/storage/imageResourceStorage.dev";
import { DevStorageInputError } from "./src/storage/storageError";

export default defineConfig(({ command, isPreview, mode }) => ({
	appType: "mpa",
	base: mode === "android" ? "/" : process.env.SDG_PWA_BASE_PATH || "/",
	plugins: [
		react(),
		devGameFilesPlugin(),
		notFoundPlugin(),
		pwaPlugin(mode === "android"),
	],
	define: {
		__DEV__: JSON.stringify(command === "serve" && !isPreview),
	},
	server: {
		host: "127.0.0.1",
	},
	preview: {
		host: "127.0.0.1",
	},
	build: {
		chunkSizeWarningLimit: 4096,
	},
}));

const devStorageCommandQueue = new InternalStorageCommandQueue();

function notFoundPlugin(): Plugin {
	const template = readFileSync(
		new URL("./website/404.html", import.meta.url),
		"utf8",
	);
	let page = template;
	const install = (
		server: {
			middlewares: {
				use: (
					handler: (
						request: IncomingMessage,
						response: ServerResponse,
						next: () => void,
					) => void,
				) => void;
			};
		},
		root: string,
	) => {
		server.middlewares.use((request, response, next) => {
			let pathname: string;
			try {
				pathname = decodeURIComponent(
					new URL(request.url ?? "/", "http://localhost").pathname,
				);
			} catch {
				return sendJson(response, 400, { error: "Ungültige Anfrage-URL." });
			}
			if (pathname === "/api" || pathname.startsWith("/api/"))
				return sendJson(response, 404, {
					error: "API-Endpunkt nicht gefunden.",
				});
			const filePath = resolve(root, `.${pathname}`);
			const withinRoot = relative(root, filePath);
			if (
				(request.method === "GET" || request.method === "HEAD") &&
				pathname.endsWith(".html") &&
				!withinRoot.startsWith("..") &&
				existsSync(filePath)
			)
				return next();
			response.statusCode = 404;
			response.setHeader("Content-Type", "text/html; charset=utf-8");
			response.setHeader("Cache-Control", "no-store");
			response.end(request.method === "HEAD" ? undefined : page);
		});
	};
	return {
		name: "not-found",
		configResolved(config) {
			page = template.replaceAll(
				"%BASE_URL%",
				config.base.replaceAll("&", "&amp;").replaceAll('"', "&quot;"),
			);
		},
		configureServer: (server) => () => install(server, server.config.root),
		configurePreviewServer: (server) => () =>
			install(server, resolve(server.config.root, server.config.build.outDir)),
		generateBundle() {
			this.emitFile({ type: "asset", fileName: "404.html", source: page });
		},
	};
}

function devGameFilesPlugin(): Plugin {
	const storage = new DevDataFileStorage(devStorageCommandQueue);
	const imageStorage = new DevImageResourceStorage();
	const installMiddleware = async (
		server: {
			middlewares: {
				use: (
					handler: (
						request: import("node:http").IncomingMessage,
						response: import("node:http").ServerResponse,
						next: () => void,
					) => void,
				) => void;
			};
		},
		showLibraryMessage: boolean,
	) => {
		const resetLibrary = process.env.SDG_DEV_RESET_LIBRARY === "1";
		await initializeDevDataFromBundle({ resetLibrary });
		if (showLibraryMessage)
			console.info(
				resetLibrary
					? "[info] Development library reset from app-seed/library.json."
					: "[info] Reset the development library with: pnpm run dev --reset-library",
			);
		server.middlewares.use((request, response, next) => {
			void handleDevGameRequest(request, response, next, storage, imageStorage);
		});
	};
	return {
		name: "dev-game-files",
		configureServer: (server) => installMiddleware(server, true),
	};
}

async function handleDevGameRequest(
	request: import("node:http").IncomingMessage,
	response: import("node:http").ServerResponse,
	next: () => void,
	storage: DevDataFileStorage,
	imageStorage: DevImageResourceStorage,
): Promise<void> {
	let requestUrl: URL;
	try {
		requestUrl = new URL(request.url ?? "/", "http://localhost");
	} catch {
		return sendJson(response, 400, { error: "Ungültige Anfrage-URL." });
	}
	const isExternalImageRequest =
		requestUrl.searchParams.get("external") === "1";

	try {
		if (
			request.method === "PATCH" &&
			requestUrl.pathname === "/api/dev/storage-command"
		) {
			const commandId = requestUrl.searchParams.get("commandId");
			const decision = requestUrl.searchParams.get("decision");
			if (
				!commandId ||
				(decision !== "retry" &&
					decision !== "finishLater" &&
					decision !== "keepOld" &&
					decision !== "keepNew" &&
					decision !== "keepBoth" &&
					decision !== "cancel" &&
					decision !== "overwrite")
			)
				throw new DevStorageInputError(
					"Ungültige Entscheidung für den Storage-Befehl.",
				);
			const continuation =
				requestUrl.searchParams.get("continuation") === "1"
					? {
							file:
								dataFileReferenceFromUrl(requestUrl) ??
								(() => {
									throw new DevStorageInputError("Fortsetzungsdatei fehlt.");
								})(),
							bytes: await readRequestBytes(request),
						}
					: undefined;
			const status = await storage.continueInternalCommand(
				commandId,
				decision,
				continuation,
			);
			return sendJson(response, 200, { status });
		}
		if (requestUrl.pathname === "/api/dev/storage-recoveries") {
			if (request.method === "GET") {
				return sendJson(
					response,
					200,
					(
						await storage.listRecoveries(
							dataFileCategoryFromOptionalUrl(requestUrl),
						)
					).map(
						({
							category,
							recoveryKey,
							fileName,
							recoverySource,
							oldBytes,
							newBytes,
						}) => ({
							category,
							recoveryKey,
							fileName,
							...(recoverySource ? { recoverySource } : {}),
							oldBytesBase64: Buffer.from(oldBytes).toString("base64"),
							...(newBytes
								? {
										newBytesBase64: Buffer.from(newBytes).toString("base64"),
									}
								: {}),
						}),
					),
				);
			}
			if (request.method === "POST") {
				const recoveryKey = requestUrl.searchParams.get("recoveryKey");
				if (!recoveryKey)
					throw new DevStorageInputError("Recovery-Schlüssel fehlt.");
				const result = await storage.requestRecovery(recoveryKey);
				return sendJson(
					response,
					200,
					result.status === "discarded"
						? result
						: {
								status: result.status,
								commandId: result.commandId,
								candidate: encodeRecoveryCandidate(result.candidate),
							},
				);
			}
			return next();
		}
		const imageMatch = requestUrl.pathname.match(
			/^\/api\/dev\/assets\/([^/]+)\/([^/]+)$/,
		);
		if (imageMatch && (request.method === "HEAD" || request.method === "GET")) {
			let category: string;
			let imageId: string;
			try {
				category = decodeURIComponent(imageMatch[1] ?? "");
				imageId = decodeURIComponent(imageMatch[2] ?? "");
			} catch {
				return sendJson(response, 400, { error: "Ungültige Anfrage-URL." });
			}
			if (!isImageAssetCategory(category))
				return sendJson(response, 404, {
					error: "Asset-Kategorie nicht gefunden.",
				});
			const image = await imageStorage.readImage(
				category,
				imageId,
				isExternalImageRequest,
			);
			if (!image)
				return sendJson(response, 404, { error: "Bild nicht gefunden." });
			response.statusCode = 200;
			response.setHeader("Content-Type", image.mimeType);
			response.setHeader("Content-Length", String(image.bytes.byteLength));
			response.setHeader("Cache-Control", "no-cache");
			if (request.method === "HEAD") response.end();
			else response.end(image.bytes);
			return;
		}
		if (
			requestUrl.pathname !== "/api/dev/data-files" ||
			!["GET", "PUT", "DELETE", "PATCH"].includes(request.method ?? "")
		)
			return next();
		const file = dataFileReferenceFromUrl(requestUrl);
		if (request.method === "GET" && !file) {
			const category = dataFileCategoryFromUrl(requestUrl);
			if (requestUrl.searchParams.get("names") === "1") {
				if (category === "library")
					throw new DevStorageInputError(
						"Für die Library gibt es keine Dateinamenliste.",
					);
				return sendJson(
					response,
					200,
					await storage.listInternalFileNames(category),
				);
			}
			if (requestUrl.searchParams.get("metadata") === "1")
				return sendJson(
					response,
					200,
					await storage.listInternalFiles(category),
				);
			return sendJson(
				response,
				200,
				(await storage.readAllInternal(category)).map(
					({ category: storedCategory, fileName, bytes }) => ({
						category: storedCategory,
						fileName,
						bytesBase64: Buffer.from(bytes).toString("base64"),
					}),
				),
			);
		}
		if (!file) throw new DevStorageInputError("Dateiname fehlt.");
		if (request.method === "GET") {
			const requestedVersion = requestUrl.searchParams.get("version");
			if (
				requestedVersion !== null &&
				requestedVersion !== "primary" &&
				requestedVersion !== "backup"
			)
				throw new DevStorageInputError("Ungültige Datei-Version.");
			const result = await storage.readInternal(
				file,
				requestedVersion ?? "primary",
			);
			if (result.status === "success") return sendBytes(response, result.bytes);
			return sendJson(
				response,
				result.error.reason === "notFound"
					? 404
					: result.error.reason === "unreadable"
						? 422
						: 503,
				result,
			);
		}
		if (request.method === "PUT") {
			const previousFileName = requestUrl.searchParams.get("previousFileName");
			const previousCategory = requestUrl.searchParams.get("previousCategory");
			if (
				previousCategory !== null &&
				previousCategory !== "game" &&
				previousCategory !== "template" &&
				previousCategory !== "library"
			)
				throw new DevStorageInputError("Ungültige vorherige Datei-Kategorie.");
			await storage.writeInternal(file, await readRequestBytes(request), {
				createOnly: requestUrl.searchParams.get("createOnly") === "1",
				backup: requestUrl.searchParams.get("backup") === "1",
				...(previousFileName && previousCategory
					? {
							previousFile: {
								category: previousCategory,
								fileName: previousFileName,
							},
						}
					: {}),
			});
			return sendJson(response, 200, { ok: true });
		}
		if (request.method === "DELETE") {
			await storage.deleteInternal(file, {
				includeBackup: requestUrl.searchParams.get("includeBackup") === "1",
				includeRecovery: requestUrl.searchParams.get("includeRecovery") === "1",
			});
			return sendJson(response, 200, { ok: true });
		}
		if (request.method === "PATCH") {
			const newFileName = requestUrl.searchParams.get("newFileName");
			const newCategory = requestUrl.searchParams.get("newCategory");
			if (!newFileName)
				throw new DevStorageInputError("Neuer Dateiname fehlt.");
			if (newCategory !== "game" && newCategory !== "template")
				throw new DevStorageInputError("Ungültige neue Datei-Kategorie.");
			const result = await storage.renameInternal(file, {
				category: newCategory,
				fileName: newFileName,
			});
			if (result?.status === "conflict") return sendJson(response, 409, result);
			return sendJson(response, 200, { ok: true });
		}
		return next();
	} catch (error) {
		const recoverable = isRecoverableStorageWriteError(error);
		let status = 500;
		if (recoverable) status = 409;
		else if (error instanceof DevStorageInputError) status = 400;
		else if (
			error instanceof Error &&
			"code" in error &&
			(error.code === "ENOENT" || error.code === "ENOTDIR")
		)
			status = 404;
		return sendJson(response, status, {
			error: error instanceof Error ? error.message : String(error),
			...(recoverable
				? {
						code: error.code,
						commandId: error.commandId,
						reason: error.reason,
					}
				: {}),
		});
	}
}

function encodeRecoveryCandidate(candidate: {
	category: DataFileCategory;
	recoveryKey: string;
	fileName: string;
	recoverySource?: "temporary" | "backup";
	oldBytes: Uint8Array;
	newBytes?: Uint8Array;
}) {
	return {
		category: candidate.category,
		recoveryKey: candidate.recoveryKey,
		fileName: candidate.fileName,
		...(candidate.recoverySource
			? { recoverySource: candidate.recoverySource }
			: {}),
		oldBytesBase64: Buffer.from(candidate.oldBytes).toString("base64"),
		...(candidate.newBytes
			? { newBytesBase64: Buffer.from(candidate.newBytes).toString("base64") }
			: {}),
	};
}

function dataFileCategoryFromUrl(requestUrl: URL): DataFileCategory {
	const category = requestUrl.searchParams.get("category");
	if (category !== "library" && category !== "template" && category !== "game")
		throw new DevStorageInputError("Ungültige Datei-Kategorie.");
	return category;
}

function dataFileCategoryFromOptionalUrl(
	requestUrl: URL,
): DataFileCategory | undefined {
	return requestUrl.searchParams.has("category")
		? dataFileCategoryFromUrl(requestUrl)
		: undefined;
}

function dataFileReferenceFromUrl(requestUrl: URL):
	| {
			category: DataFileCategory;
			fileName: string;
	  }
	| undefined {
	const fileName = requestUrl.searchParams.get("fileName");
	if (!fileName) return undefined;
	return {
		category: dataFileCategoryFromUrl(requestUrl),
		fileName,
	};
}

async function readRequestBytes(
	request: import("node:http").IncomingMessage,
): Promise<Uint8Array> {
	const chunks: Uint8Array[] = [];
	for await (const chunk of request) {
		const value: unknown = chunk;
		if (typeof value === "string") chunks.push(Buffer.from(value));
		else if (value instanceof Uint8Array) chunks.push(value);
		else throw new DevStorageInputError("Ungültige Schreibdaten empfangen.");
	}
	return Buffer.concat(chunks);
}

function sendBytes(
	response: import("node:http").ServerResponse,
	bytes: Uint8Array,
): void {
	response.statusCode = 200;
	response.setHeader("Content-Type", "application/octet-stream");
	response.end(bytes);
}

function sendJson(
	response: import("node:http").ServerResponse,
	statusCode: number,
	value: unknown,
): void {
	response.statusCode = statusCode;
	response.setHeader("Content-Type", "application/json; charset=utf-8");
	response.end(JSON.stringify(value));
}

/** Copy seed assets before Workbox scans the finished build. */
function pwaPlugin(disabled: boolean) {
	return VitePWA({
		disable: disabled,
		registerType: "prompt",
		injectRegister: "script-defer",
		manifest: {
			name: "Social Deduction Game",
			short_name: "Social Deduction",
			lang: "de",
			start_url: "./",
			scope: "./",
			display: "standalone",
			background_color: "#18202b",
			theme_color: "#18202b",
			icons: [
				{
					src: "icons/icon-192.png",
					sizes: "192x192",
					type: "image/png",
					purpose: "any",
				},
				{
					src: "icons/icon-512.png",
					sizes: "512x512",
					type: "image/png",
					purpose: "any",
				},
			],
		},
		workbox: {
			navigateFallbackAllowlist: [
				new RegExp(
					`^${(process.env.SDG_PWA_BASE_PATH || "/").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:index\\.html)?(?:\\?.*)?$`,
				),
			],
			globPatterns: [
				"**/*.{js,css,html,json,png,jpg,jpeg,webp,svg,woff,woff2,txt}",
			],
			maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
			navigateFallbackDenylist: [/^\/api\//, /\/native-seed\//],
			cleanupOutdatedCaches: true,
		},
		integration: {
			beforeBuildServiceWorker: async ({ swDest }) => {
				await promisify(execFile)(
					process.execPath,
					["scripts/copy-capacitor-seed.mjs", dirname(swDest)],
					{ cwd: import.meta.dirname },
				);
			},
		},
	});
}
