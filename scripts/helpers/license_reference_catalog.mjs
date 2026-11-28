import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export function normalizeReferenceLicenseText(text, identifier) {
	let normalized = text
		// Strip only paired, unescaped double-asterisk emphasis. Keep its content
		// and leave incomplete, empty or nested/ambiguous markers untouched.
		.replace(/(?<![\\*])\*\*(?![\s*])([^*]*?[^*\s])(?<!\\)\*\*(?!\*)/gu, "$1")
		.replace(/\s/gu, " ")
		.replace(/\p{Cc}/gu, "")
		.trim()
		.replace(/ +/gu, " ")
		.toLowerCase();
	// Only the Apache reference has an appendix after this terms marker.
	// Original texts remain intact; this copy is solely for later comparisons.
	if (identifier === "Apache-2.0") {
		const marker = "end of terms and conditions";
		const end = normalized.indexOf(marker);
		if (end >= 0) normalized = normalized.slice(0, end + marker.length);
	}
	return normalized;
}

export async function loadLicenseReferences(directory) {
	const sources = JSON.parse(
		await fs.readFile(path.join(directory, "sources.json"), "utf8"),
	);
	if (
		!sources ||
		typeof sources !== "object" ||
		Array.isArray(sources) ||
		!Object.keys(sources).length
	)
		throw new Error(
			"License reference sources.json must contain a non-empty object",
		);
	const entries = await Promise.all(
		Object.entries(sources).map(async ([identifier, source]) => {
			const file = source?.file;
			if (
				typeof file !== "string" ||
				!file ||
				/[\\/:\0]/u.test(file) ||
				file === "." ||
				file === ".."
			)
				throw new Error(
					`${identifier} reference file must be a plain file name`,
				);
			if (
				typeof source.sha256 !== "string" ||
				!/^[a-f\d]{64}$/iu.test(source.sha256)
			)
				throw new Error(`${identifier} reference SHA-256 is invalid`);
			const bytes = await fs.readFile(path.join(directory, file));
			const actual = createHash("sha256").update(bytes).digest("hex");
			if (actual !== source.sha256.toLowerCase())
				throw new Error(
					`${identifier} reference SHA-256 mismatch: expected ${source.sha256}, got ${actual}`,
				);
			const text = bytes.toString("utf8");
			return [
				identifier,
				{
					file,
					text,
					normalizedText: normalizeReferenceLicenseText(text, identifier),
				},
			];
		}),
	);
	return new Map(entries);
}
