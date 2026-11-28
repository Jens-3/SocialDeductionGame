import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import {
	loadLicenseReferences,
	normalizeReferenceLicenseText,
} from "../scripts/helpers/license_reference_catalog.mjs";

const temporaryDirectories = [];
afterEach(async () => {
	vi.unstubAllGlobals();
	await Promise.all(
		temporaryDirectories
			.splice(0)
			.map((directory) => fs.rm(directory, { recursive: true, force: true })),
	);
});

async function createCatalog(text) {
	const directory = await fs.mkdtemp(
		path.join(os.tmpdir(), "license-reference-test-"),
	);
	temporaryDirectories.push(directory);
	const bytes = Buffer.from(text);
	const sources = {
		MIT: {
			file: "MIT.txt",
			source: "https://example.invalid/MIT",
			sha256: createHash("sha256").update(bytes).digest("hex"),
		},
	};
	await fs.writeFile(path.join(directory, "MIT.txt"), bytes);
	await fs.writeFile(
		path.join(directory, "sources.json"),
		JSON.stringify(sources),
	);
	return directory;
}

it("normalizes whitespace, control characters and case without joining separated words", () => {
	expect(
		normalizeReferenceLicenseText(
			" \r\nMIT\rLicense\nTEXT\tWITH\u00a0 Unicode\u2028SPACE\u0000\u007f\u0085 \t",
			"MIT",
		),
	).toBe("mit license text with unicode space");
});

it("cuts only the normalized Apache reference after its terms marker", () => {
	const text = " Terms\nEND OF TERMS AND CONDITIONS\nAppendix\n";
	expect(normalizeReferenceLicenseText(text, "Apache-2.0")).toBe(
		"terms end of terms and conditions",
	);
	expect(normalizeReferenceLicenseText(text, "MIT")).toBe(
		"terms end of terms and conditions appendix",
	);
});

it.each([
	["to **deal** in the Software", "to deal in the software"],
	["**MIT**", "mit"],
	["(**deal**), **copy**.", "(deal), copy."],
	["**one\ntwo**", "one two"],
	["**x**", "x"],
	["**unfinished", "**unfinished"],
	["unfinished**", "unfinished**"],
	["****", "****"],
	["***deal***", "***deal***"],
	["** deal **", "** deal **"],
	[String.raw`\**deal**`, String.raw`\**deal**`],
	[String.raw`**deal\**`, String.raw`**deal\**`],
])("normalizes only paired Markdown emphasis: %s", (text, expected) => {
	expect(normalizeReferenceLicenseText(text, "MIT")).toBe(expected);
});

it("reads all checked-in references offline and keeps originals alongside normalized copies", async () => {
	const fetch = vi.fn(() => {
		throw new Error("Network must not be used");
	});
	vi.stubGlobal("fetch", fetch);
	const directory = path.resolve("scripts/license-texts");
	const sources = JSON.parse(
		await fs.readFile(path.join(directory, "sources.json"), "utf8"),
	);
	const catalog = await loadLicenseReferences(directory);
	expect([...catalog.keys()]).toEqual(Object.keys(sources));
	expect(catalog.size).toBe(11);
	for (const [identifier, entry] of catalog) {
		expect(entry.text).toBe(
			await fs.readFile(path.join(directory, sources[identifier].file), "utf8"),
		);
		expect(entry.normalizedText.length).toBeGreaterThan(0);
		expect(entry.normalizedText).not.toMatch(/[A-Z\r\n\t]/u);
	}
	expect(catalog.get("Apache-2.0").normalizedText).toMatch(
		/end of terms and conditions$/u,
	);
	expect(catalog.get("Apache-2.0").text).toContain("APPENDIX:");
	expect(fetch).not.toHaveBeenCalled();
});

it("verifies raw file bytes before applying normalization", async () => {
	const directory = await createCatalog("MIT\r\nLicense\n");
	const catalog = await loadLicenseReferences(directory);
	expect(catalog.get("MIT").normalizedText).toBe("mit license");
	await fs.writeFile(path.join(directory, "MIT.txt"), "MIT\nLicense\n");
	await expect(loadLicenseReferences(directory)).rejects.toThrow(
		"MIT reference SHA-256 mismatch",
	);
});

it("rejects missing reference files", async () => {
	const directory = await createCatalog("MIT");
	await fs.unlink(path.join(directory, "MIT.txt"));
	await expect(loadLicenseReferences(directory)).rejects.toThrow("ENOENT");
});
