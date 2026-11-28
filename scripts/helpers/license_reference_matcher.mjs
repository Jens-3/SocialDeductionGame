import { normalizeReferenceLicenseText } from "./license_reference_catalog.mjs";

// Private separators preserve copyright line boundaries through normalization.
const boundary = "\ue000";
const slot = (index) => `\ue001${index}\ue002`;
const yearPattern = "[0-9]{4}(?: *[-–,] *(?:[0-9]{4}|present))*";

function escapePattern(text) {
	return text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}

function approvedLiterals(
	values,
	label,
	identifier,
	{ allowEmpty = false } = {},
) {
	if (
		!Array.isArray(values) ||
		values.some(
			(value) =>
				typeof value !== "string" ||
				/[\r\n\ue000-\ue002]/u.test(value) ||
				(!allowEmpty && !value.trim()),
		)
	)
		throw new Error(`${identifier}: invalid ${label}`);
	return values.map((value) =>
		normalizeReferenceLicenseText(value, identifier),
	);
}

function copyrightPattern(variable, identifier) {
	const holders = approvedLiterals(
		variable.approvedHolders,
		"approved copyright holders",
		identifier,
	);
	const suffixes = variable.allowedSuffixes ?? [""];
	approvedLiterals(suffixes, "copyright suffixes", identifier, {
		allowEmpty: true,
	});
	if (!suffixes.length)
		throw new Error(`${identifier}: copyright suffixes must not be empty`);
	const reference = escapePattern(
		normalizeReferenceLicenseText(variable.reference, identifier),
	);
	if (!holders.length) return reference;
	const holder = holders.map(escapePattern).join("|");
	// Prefix the separator while normalizing to retain a suffix's leading space.
	const suffix = suffixes
		.map((value) =>
			escapePattern(
				normalizeReferenceLicenseText(`${boundary}${value}`, identifier).slice(
					boundary.length,
				),
			),
		)
		.join("|");
	return `(?:${reference}|copyright (?:\\(c\\) |© )?(?:${yearPattern} (?:by )?)?(?:${holder})(?:${suffix}))`;
}

function replaceReference(text, reference, replacement, identifier) {
	if (!reference || !text.includes(reference))
		throw new Error(
			`${identifier}: template placeholder not found: ${reference}`,
		);
	return text.replaceAll(reference, replacement);
}

function prepareReferenceInput(text, identifier) {
	let input = text.trim();
	if (input.startsWith("/*") && input.endsWith("*/"))
		input = input.slice(2, -2).replace(/^[ \t]*\* ?/gmu, "");
	else if (
		input
			.split(/\r\n|\r|\n/u)
			.filter((line) => line.trim())
			.every((line) => /^[ \t]*\/\//u.test(line))
	)
		input = input.replace(/^[ \t]*\/\/ ?/gmu, "");
	let mismatch = false;
	input = input
		.split(/\r\n|\r|\n/u)
		.filter((line) => {
			const match = line.match(
				/^[ \t]*(?:\/\*[ \t]*|\/\/[ \t]*)?SPDX-License-Identifier:[ \t]*(.*?)(?:[ \t]*\*\/)?[ \t]*$/u,
			);
			if (!match) return true;
			if (match[1].trim() !== identifier) mismatch = true;
			return false;
		})
		.join("\n");
	return mismatch ? undefined : input;
}

function reorderKnownHeader(text, definition, identifier) {
	const header = definition.copyrightFirstHeader;
	if (!header) return text;
	const lines = text.split(/\r\n|\r|\n/u);
	const entries = lines
		.map((line, index) => ({
			line,
			index,
			normalized: normalizeReferenceLicenseText(line, identifier),
		}))
		.filter(({ normalized }) => normalized);
	if (!entries.length || !/^copyright\b/u.test(entries[0].normalized))
		return text;
	let next = 1;
	if (
		header.optionalUrls.some(
			(url) =>
				normalizeReferenceLicenseText(url, identifier) ===
				entries[next]?.normalized,
		)
	)
		next++;
	if (
		entries[next]?.normalized !==
		normalizeReferenceLicenseText(header.title, identifier)
	)
		return text;
	return [
		header.title,
		entries[0].line,
		...lines.slice(entries[next].index + 1),
	].join("\n");
}

export function compileReferenceLicenseMatchers(catalog, definitions) {
	const compiled = new Map();
	for (const [identifier, entry] of catalog) {
		const definition = definitions[identifier];
		if (!definition || !Array.isArray(definition.variables))
			throw new Error(`${identifier}: missing reference template definition`);
		let template = entry.text;
		const replacements = [];
		const copyrightRules = [];
		for (const variable of definition.variables) {
			const token = slot(replacements.length);
			if (variable.kind === "copyright") {
				const pattern = copyrightPattern(variable, identifier);
				copyrightRules.push(new RegExp(`^(?:${pattern})$`, "u"));
				template = replaceReference(
					template,
					variable.reference,
					`${token}${boundary}`,
					identifier,
				);
				replacements.push({
					token,
					pattern,
				});
			} else if (variable.kind === "organization") {
				const names = approvedLiterals(
					variable.approvedNames,
					"approved organization names",
					identifier,
				);
				if (
					!names.includes(
						normalizeReferenceLicenseText(variable.reference, identifier),
					)
				)
					throw new Error(
						`${identifier}: approved organization names must include the reference`,
					);
				template = replaceReference(
					template,
					variable.reference,
					token,
					identifier,
				);
				replacements.push({
					token,
					pattern: names.map(escapePattern).join("|"),
				});
			} else if (variable.kind === "alternatives") {
				if (
					!Array.isArray(variable.values) ||
					!variable.values.length ||
					variable.values.some(
						(value) => typeof value !== "string" || !value,
					) ||
					!variable.values.includes(variable.reference)
				)
					throw new Error(
						`${identifier}: invalid literal alternatives: ${variable.name}`,
					);
				template = replaceReference(
					template,
					variable.reference,
					token,
					identifier,
				);
				replacements.push({
					token,
					pattern: variable.values
						.map((value) =>
							escapePattern(normalizeReferenceLicenseText(value, identifier)),
						)
						.join("|"),
				});
			} else
				throw new Error(
					`${identifier}: unknown template variable kind: ${variable.kind}`,
				);
		}
		let pattern = escapePattern(
			normalizeReferenceLicenseText(template, identifier),
		);
		for (const { token, pattern: replacement } of replacements)
			pattern = pattern.replaceAll(
				escapePattern(token),
				() => `(?:${replacement})`,
			);
		const title = definition.optionalTitle;
		if (title) {
			const normalizedTitle = normalizeReferenceLicenseText(title, identifier);
			const prefix = `${escapePattern(normalizedTitle)} `;
			if (!pattern.startsWith(prefix))
				throw new Error(`${identifier}: optional title not found at start`);
			pattern = `(?:${prefix})?${pattern.slice(prefix.length)}`;
		}
		const regex = new RegExp(`^(?:${pattern})$`, "u");
		compiled.set(identifier, {
			matches(text) {
				if (/[\ue000-\ue002]/u.test(text)) return false;
				const input = prepareReferenceInput(text, identifier);
				if (input === undefined) return false;
				const prepared = reorderKnownHeader(input, definition, identifier);
				let marked = prepared;
				if (copyrightRules.length) {
					let found = 0;
					let invalid = false;
					marked = prepared
						.split(/\r\n|\r|\n/u)
						.map((line) => {
							const normalized = normalizeReferenceLicenseText(
								line,
								identifier,
							);
							// After the defined notice, "copyright" may occur at the
							// start of a wrapped line within the fixed license terms.
							if (
								!/^copyright\b/u.test(normalized) ||
								found >= copyrightRules.length
							)
								return line;
							found++;
							if (!copyrightRules.some((rule) => rule.test(normalized)))
								invalid = true;
							return `${line.trimEnd()}${boundary}`;
						})
						.join("\n");
					if (invalid || found !== copyrightRules.length) return false;
				}
				return regex.test(normalizeReferenceLicenseText(marked, identifier));
			},
		});
	}
	return compiled;
}

export function matchReferenceLicense(text, expectedIdentifiers, matchers) {
	const expected = [...new Set(expectedIdentifiers)].filter((identifier) =>
		matchers.has(identifier),
	);
	let matches = expected.filter((identifier) =>
		matchers.get(identifier).matches(text),
	);
	if (!matches.length)
		matches = [...matchers.keys()].filter(
			(identifier) =>
				!expected.includes(identifier) &&
				matchers.get(identifier).matches(text),
		);
	return {
		status:
			matches.length === 1
				? "matched"
				: matches.length
					? "ambiguous"
					: "unmatched",
		identifiers: matches,
	};
}
