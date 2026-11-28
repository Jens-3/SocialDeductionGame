import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import {
	createMavenPomStore,
	mavenPomLocation,
} from "../scripts/helpers/maven_pom_store.mjs";

const directories = [];
afterEach(async () => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
	await Promise.all(
		directories
			.splice(0)
			.map((directory) => fs.rm(directory, { recursive: true, force: true })),
	);
});

it("does not rewrite unchanged POMs or the manifest", async () => {
	const directory = await target();
	await populated(directory);
	const file = path.join(directory, mavenPomLocation(...parts).file);
	const manifest = path.join(directory, "manifest.json");
	const past = new Date("2000-01-01T00:00:00Z");
	await fs.utimes(file, past, past);
	await fs.utimes(manifest, past, past);
	const writes = vi.spyOn(fs, "writeFile");
	const renames = vi.spyOn(fs, "rename");
	const deletes = vi.spyOn(fs, "unlink");
	const store = createMavenPomStore(directory, { update: true });
	await store.read(...parts);
	expect(await store.commit()).toEqual({ total: 1, updated: 0 });
	expect(writes).not.toHaveBeenCalled();
	expect(renames).not.toHaveBeenCalled();
	expect(deletes).not.toHaveBeenCalled();
	expect((await fs.stat(file)).mtime.toISOString()).toBe(past.toISOString());
	expect((await fs.stat(manifest)).mtime.toISOString()).toBe(
		past.toISOString(),
	);
});

it.each(["missing", "modified"])(
	"repairs a %s local file despite an unchanged manifest hash",
	async (damage) => {
		const directory = await target();
		await populated(directory);
		const file = path.join(directory, mavenPomLocation(...parts).file);
		if (damage === "missing") await fs.unlink(file);
		else await fs.appendFile(file, "tampered");
		const writes = vi.spyOn(fs, "writeFile");
		const store = createMavenPomStore(directory, { update: true });
		const downloaded = await store.read(...parts);
		await store.commit();
		expect(await fs.readFile(file, "utf8")).toBe(downloaded.text);
		expect(writes.mock.calls.map(([name]) => path.basename(name))).toEqual([
			"library-1.0.pom.tmp",
		]);
	},
);

it("overwrites a same-version POM only when downloaded content changes", async () => {
	const directory = await target();
	await populated(directory);
	const updated = xml.replace(
		"</project>",
		"<description>changed metadata</description></project>",
	);
	vi.stubGlobal(
		"fetch",
		vi.fn(() => Promise.resolve(new Response(updated))),
	);
	const store = createMavenPomStore(directory, { update: true });
	const result = await store.read(...parts);
	await store.commit();
	expect(
		await fs.readFile(
			path.join(directory, mavenPomLocation(...parts).file),
			"utf8",
		),
	).toBe(result.text);
});

it("removes obsolete managed versions, retaining needed parents and unknown files", async () => {
	const directory = await target();
	const parentParts = ["test.group", "parent", "1.0"];
	const parentXml = xml.replace(
		"<artifactId>library</artifactId>",
		"<artifactId>parent</artifactId>",
	);
	const secondXml = xml
		.replace("<version>1.0</version>", "<version>2.0</version>")
		.replace(
			"</project>",
			"<parent><groupId>test.group</groupId><artifactId>parent</artifactId><version>1.0</version></parent></project>",
		);
	vi.stubGlobal(
		"fetch",
		vi.fn((url) =>
			Promise.resolve(
				new Response(
					url.includes("/parent/")
						? parentXml
						: url.includes("/2.0/")
							? secondXml
							: xml,
				),
			),
		),
	);
	const initial = createMavenPomStore(directory, { update: true });
	await initial.read(...parts);
	await initial.read(...parentParts);
	await initial.commit();
	const parentFile = path.join(
		directory,
		mavenPomLocation(...parentParts).file,
	);
	const past = new Date("2000-01-01T00:00:00Z");
	await fs.utimes(parentFile, past, past);
	const foreign = path.join(directory, "unknown.pom");
	await fs.writeFile(foreign, "user data");
	const update = createMavenPomStore(directory, { update: true });
	await update.read("test.group", "library", "2.0");
	await update.read(...parentParts);
	await update.commit();
	await expect(
		fs.access(path.join(directory, mavenPomLocation(...parts).file)),
	).rejects.toThrow();
	expect(await fs.readFile(foreign, "utf8")).toBe("user data");
	expect((await fs.stat(parentFile)).mtime.toISOString()).toBe(
		past.toISOString(),
	);
	const manifest = JSON.parse(
		await fs.readFile(path.join(directory, "manifest.json"), "utf8"),
	);
	expect(Object.keys(manifest.artifacts).sort()).toEqual([
		"test.group:library:2.0",
		"test.group:parent:1.0",
	]);
});

it("preserves the entire old set if any downloaded POM is invalid", async () => {
	const directory = await target();
	await populated(directory);
	const manifest = await fs.readFile(path.join(directory, "manifest.json"));
	const file = path.join(directory, mavenPomLocation(...parts).file);
	const old = await fs.readFile(file);
	const writes = vi.spyOn(fs, "writeFile");
	const deletes = vi.spyOn(fs, "unlink");
	vi.stubGlobal(
		"fetch",
		vi.fn(() => Promise.resolve(new Response("<html>not a POM</html>"))),
	);
	const store = createMavenPomStore(directory, { update: true });
	await expect(store.read("test.group", "library", "2.0")).rejects.toThrow(
		"invalid Maven POM",
	);
	await expect(store.commit()).rejects.toThrow("invalid Maven POM");
	expect(writes).not.toHaveBeenCalled();
	expect(deletes).not.toHaveBeenCalled();
	expect(await fs.readFile(file)).toEqual(old);
	expect(await fs.readFile(path.join(directory, "manifest.json"))).toEqual(
		manifest,
	);
});

it("rejects unsafe previous-manifest paths before changing any file", async () => {
	const directory = await target();
	await populated(directory);
	const manifestPath = path.join(directory, "manifest.json");
	const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
	manifest.artifacts[parts.join(":")].file = "../outside.pom";
	await fs.writeFile(manifestPath, JSON.stringify(manifest));
	const writes = vi.spyOn(fs, "writeFile");
	const deletes = vi.spyOn(fs, "unlink");
	const store = createMavenPomStore(directory, { update: true });
	await store.read(...parts);
	await expect(store.commit()).rejects.toThrow(
		"Invalid managed Maven POM entry",
	);
	expect(writes).not.toHaveBeenCalled();
	expect(deletes).not.toHaveBeenCalled();
});

it("validates stale deletion targets before writing a new version", async () => {
	const directory = await target();
	await populated(directory);
	const oldFile = path.join(directory, mavenPomLocation(...parts).file);
	await fs.unlink(oldFile);
	await fs.mkdir(oldFile);
	vi.stubGlobal(
		"fetch",
		vi.fn(() =>
			Promise.resolve(
				new Response(
					xml.replace("<version>1.0</version>", "<version>2.0</version>"),
				),
			),
		),
	);
	const store = createMavenPomStore(directory, { update: true });
	await store.read("test.group", "library", "2.0");
	const writes = vi.spyOn(fs, "writeFile");
	await expect(store.commit()).rejects.toThrow(
		"Managed Maven POM path is not a file",
	);
	expect(writes).not.toHaveBeenCalled();
});

it("rejects a directory junction or symlink before overwriting or deleting POMs", async () => {
	const directory = await target();
	await populated(directory);
	const parent = path.dirname(directory);
	const outside = path.join(parent, "outside");
	const saved = path.join(parent, "saved");
	await fs.mkdir(outside);
	await fs.rename(path.join(directory, "test"), saved);
	const link = path.join(directory, "test");
	await fs.symlink(
		outside,
		link,
		process.platform === "win32" ? "junction" : "dir",
	);
	try {
		const store = createMavenPomStore(directory, { update: true });
		await store.read(...parts);
		await expect(store.commit()).rejects.toThrow("Linked Maven POM path");
		expect(await fs.readdir(outside)).toEqual([]);
	} finally {
		await fs.unlink(link);
	}
});
async function target() {
	const root = await fs.mkdtemp(path.join(os.tmpdir(), "maven-pom-test-"));
	directories.push(root);
	return path.join(root, "maven");
}
const parts = ["test.group", "library", "1.0"];
const xml =
	"<project>\r\n<modelVersion>4.0.0</modelVersion><groupId>test.group</groupId><artifactId>library</artifactId><version>1.0</version>\r\n<licenses>MIT</licenses>\r\n</project>\r\n";
async function populated(directory) {
	vi.stubGlobal(
		"fetch",
		vi.fn(() => Promise.resolve(new Response(xml))),
	);
	const store = createMavenPomStore(directory, { update: true });
	await store.read(...parts);
	await store.commit();
}

it("downloads once per coordinate, normalizes LF and verifies the same bytes offline", async () => {
	const directory = await target();
	vi.stubGlobal(
		"fetch",
		vi.fn(() => Promise.resolve(new Response(xml))),
	);
	const store = createMavenPomStore(directory, { update: true });
	const [first, second] = await Promise.all([
		store.read(...parts),
		store.read(...parts),
	]);
	expect(first).toEqual(second);
	expect(first.text).not.toContain("\r");
	expect(fetch).toHaveBeenCalledTimes(1);
	await expect(fs.access(directory)).rejects.toThrow();
	expect(await store.commit()).toEqual({ total: 1, updated: 1 });
	const manifest = JSON.parse(
		await fs.readFile(path.join(directory, "manifest.json"), "utf8"),
	);
	const entry = manifest.artifacts[parts.join(":")];
	const bytes = await fs.readFile(path.join(directory, entry.file));
	expect(entry.sha256).toBe(createHash("sha256").update(bytes).digest("hex"));
	expect(entry.normalization).toBe("LF");
	const offlineFetch = vi.fn(() => {
		throw new Error("Network forbidden");
	});
	vi.stubGlobal("fetch", offlineFetch);
	expect(await createMavenPomStore(directory).read(...parts)).toEqual(first);
	expect(offlineFetch).not.toHaveBeenCalled();
	await expect(createMavenPomStore(directory).commit()).rejects.toThrow(
		"offline mode",
	);
});

it("does not save a partial download set when a request fails", async () => {
	const directory = await target();
	vi.stubGlobal(
		"fetch",
		vi.fn((url) =>
			Promise.resolve(
				new Response(xml, { status: url.includes("/broken/") ? 503 : 200 }),
			),
		),
	);
	const store = createMavenPomStore(directory, { update: true });
	await store.read(...parts);
	await expect(store.read("test.group", "broken", "1.0")).rejects.toThrow(
		"503",
	);
	await expect(store.commit()).rejects.toThrow("503");
	await expect(fs.access(directory)).rejects.toThrow();
});

it("rejects a missing manifest without attempting a network fallback", async () => {
	const directory = await target();
	const network = vi.fn(() => {
		throw new Error("Network forbidden");
	});
	vi.stubGlobal("fetch", network);
	await expect(createMavenPomStore(directory).read(...parts)).rejects.toThrow(
		"pnpm licenses:update",
	);
	expect(network).not.toHaveBeenCalled();
});

it.each([
	"modified file",
	"missing file",
	"wrong path",
	"wrong source",
	"wrong hash",
	"missing entry",
])("rejects offline metadata: %s", async (change) => {
	const directory = await target();
	await populated(directory);
	const manifestPath = path.join(directory, "manifest.json");
	const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
	const entry = manifest.artifacts[parts.join(":")];
	if (change === "modified file")
		await fs.appendFile(path.join(directory, entry.file), "tampered");
	if (change === "missing file")
		await fs.unlink(path.join(directory, entry.file));
	if (change === "wrong path") entry.file = "../outside.pom";
	if (change === "wrong source") entry.source = "https://example.invalid/pom";
	if (change === "wrong hash") entry.sha256 = "0".repeat(64);
	if (change === "missing entry") delete manifest.artifacts[parts.join(":")];
	await fs.writeFile(manifestPath, JSON.stringify(manifest));
	const network = vi.fn(() => {
		throw new Error("Network forbidden");
	});
	vi.stubGlobal("fetch", network);
	await expect(createMavenPomStore(directory).read(...parts)).rejects.toThrow(
		"pnpm licenses:update",
	);
	expect(network).not.toHaveBeenCalled();
});

it.each(["../escape", "a/b", "a\\b", "..", "a..b"])(
	"rejects unsafe Maven group %s",
	(group) => {
		expect(() => mavenPomLocation(group, "library", "1.0")).toThrow(
			"Invalid Maven coordinate",
		);
	},
);
