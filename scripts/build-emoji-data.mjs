// Generate local, multilingual emoji-picker-react data after package updates.
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..");
const base = path.dirname(require.resolve("emojibase-data/package.json"));
const react = path.dirname(require.resolve("emoji-picker-react/package.json"));
const output = path.join(root, "src/gui/emojiPicker");
/** @returns {unknown} */
function readJson(file) {
	const content = fs.readFileSync(file, "utf8");
	try {
		return JSON.parse(content);
	} catch (error) {
		throw new Error(`${file}: invalid JSON`, { cause: error });
	}
}

const isStringArray = (value) =>
	Array.isArray(value) && value.every((item) => typeof item === "string");

/** @returns {Array<{hexcode: string, label: string, tags?: string[] | null}>} */
function readEmojibase(file) {
	const entries = readJson(file);
	if (!Array.isArray(entries)) throw new Error(`${file}: expected an array`);
	for (const [index, emoji] of entries.entries()) {
		if (typeof emoji?.hexcode !== "string")
			throw new Error(`${file}: [${index}].hexcode must be a string`);
		if (typeof emoji.label !== "string")
			throw new Error(`${file}: [${index}].label must be a string`);
		if (emoji.tags != null && !isStringArray(emoji.tags))
			throw new Error(`${file}: [${index}].tags must be an array of strings`);
	}
	return entries;
}

function readPickerEmojis(file) {
	const dictionary = readJson(file);
	const emojis =
		dictionary && typeof dictionary === "object" && "emojis" in dictionary
			? dictionary.emojis
			: undefined;
	if (!emojis || typeof emojis !== "object" || Array.isArray(emojis))
		throw new Error(`${file}: emojis must be an object`);
	for (const [category, entries] of Object.entries(emojis)) {
		if (!Array.isArray(entries))
			throw new Error(`${file}: emojis.${category} must be an array`);
		for (const [index, emoji] of entries.entries()) {
			const field = `emojis.${category}[${index}]`;
			if (typeof emoji?.u !== "string")
				throw new Error(`${file}: ${field}.u must be a string`);
			if (!isStringArray(emoji.n))
				throw new Error(`${file}: ${field}.n must be an array of strings`);
		}
	}
	return emojis;
}

// Explicit LF keeps generated JSON independent of the host's line endings.
const writeJson = (file, value) => {
	const content = `${JSON.stringify(value)}\n`;
	let existing;
	try {
		existing = fs.readFileSync(file, "utf8");
	} catch (error) {
		if (error.code !== "ENOENT") throw error;
	}
	const name = path.relative(root, file);
	if (existing === content) {
		console.log(`Unchanged, not written: ${name}`);
		return;
	}
	fs.writeFileSync(file, content, "utf8");
	console.log(`${existing === undefined ? "Created" : "Updated"}: ${name}`);
};
const normalize = (hex) =>
	hex
		.toUpperCase()
		.split("-")
		.filter((part) => part !== "FE0F")
		.join("-");
const terms = new Map();
const labels = { de: {}, en: {} };
for (const locale of ["de", "en"]) {
	for (const emoji of readEmojibase(path.join(base, locale, "data.json"))) {
		const key = normalize(emoji.hexcode);
		labels[locale][key] = emoji.label;
		terms.set(key, [
			...new Set([
				...(terms.get(key) ?? []),
				emoji.label,
				...(emoji.tags ?? []),
			]),
		]);
	}
	const emojis = readPickerEmojis(
		path.join(react, `src/data/emojis-${locale}.json`),
	);
	for (const entries of Object.values(emojis)) {
		for (const emoji of entries) {
			const key = normalize(emoji.u);
			terms.set(key, [...new Set([...(terms.get(key) ?? []), ...emoji.n])]);
		}
	}
}
const englishEmojis = readPickerEmojis(
	path.join(react, "src/data/emojis-en.json"),
);
for (const entries of Object.values(englishEmojis)) {
	for (const emoji of entries) {
		const key = normalize(emoji.u);
		const label = labels.en[key] ?? emoji.n.at(-1) ?? emoji.u;
		// Prepare bilingual search names once at generation time. The picker
		// interprets the last name as the English fallback display label.
		emoji.n = [...new Set([label, ...(terms.get(key) ?? [])])].filter(
			(name) => name !== label,
		);
		emoji.n.push(label);
	}
}
fs.mkdirSync(output, { recursive: true });
writeJson(path.join(output, "shared-emojis.json"), englishEmojis);
writeJson(path.join(output, "de-names.json"), labels.de);
