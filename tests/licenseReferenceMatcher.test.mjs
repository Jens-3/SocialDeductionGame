import fs from "node:fs/promises";
import { expect, it, vi } from "vitest";
import { loadLicenseReferences } from "../scripts/helpers/license_reference_catalog.mjs";
import {
	compileReferenceLicenseMatchers,
	matchReferenceLicense,
} from "../scripts/helpers/license_reference_matcher.mjs";

const directory = "scripts/license-texts";
const catalog = await loadLicenseReferences(directory);
const definitions = JSON.parse(
	await fs.readFile(`${directory}/templates.json`, "utf8"),
);
const matchers = compileReferenceLicenseMatchers(catalog, definitions);

it.each([...catalog.keys()])(
	"matches the entire reference for %s",
	(identifier) => {
		expect(
			matchReferenceLicense(
				catalog.get(identifier).text,
				[identifier],
				matchers,
			),
		).toEqual({ status: "matched", identifiers: [identifier] });
	},
);

it.each(
	[...catalog.keys()].filter((identifier) =>
		definitions[identifier].variables.some(({ kind }) => kind === "copyright"),
	),
)(
	"requires explicit approval for copyright holders in %s while keeping years variable",
	(identifier) => {
		const fixtureDefinitions = structuredClone(definitions);
		const notice = fixtureDefinitions[identifier].variables.find(
			({ kind }) => kind === "copyright",
		);
		notice.approvedHolders = [
			"Example (R&D) + Partners <dev@example.org>",
			"Example Authors",
		];
		notice.allowedSuffixes = [""];
		const fixtureMatchers = compileReferenceLicenseMatchers(
			catalog,
			fixtureDefinitions,
		);
		for (const copyright of [
			"Copyright (c) 2020-2026 Example (R&D) + Partners <dev@example.org>",
			"Copyright (c) Example Authors",
		]) {
			const text = catalog
				.get(identifier)
				.text.replace(/^Copyright[^\r\n]*/mu, copyright);
			expect(matchReferenceLicense(text, [identifier], matchers).status).toBe(
				"unmatched",
			);
			expect(
				matchReferenceLicense(text, [identifier], fixtureMatchers),
			).toEqual({
				status: "matched",
				identifiers: [identifier],
			});
		}
	},
);

it("matches explicitly variable BSD organizations while keeping their clauses fixed", () => {
	const fixtureDefinitions = structuredClone(definitions);
	for (const variable of fixtureDefinitions["BSD-4-Clause"].variables.filter(
		({ kind }) => kind === "organization",
	))
		variable.approvedNames.push("Example Foundation");
	const fixtureMatchers = compileReferenceLicenseMatchers(
		catalog,
		fixtureDefinitions,
	);
	const text = catalog
		.get("BSD-4-Clause")
		.text.replaceAll("the organization", "Example Foundation")
		.replaceAll("the copyright holder", "Example Foundation")
		.replaceAll("COPYRIGHT HOLDER", "EXAMPLE FOUNDATION");
	expect(matchReferenceLicense(text, [], matchers).status).toBe("unmatched");
	expect(matchReferenceLicense(text, [], fixtureMatchers)).toEqual({
		status: "matched",
		identifiers: ["BSD-4-Clause"],
	});
});

it("does not absorb additional conditions into organization placeholders", () => {
	const text = catalog
		.get("BSD-4-Clause")
		.text.replace(
			"the organization",
			"Example Foundation for noncommercial use only",
		);
	expect(matchReferenceLicense(text, [], matchers).status).toBe("unmatched");
});

it("supports optional literal titles but not arbitrary headings", () => {
	const text = catalog.get("MIT").text;
	expect(
		matchReferenceLicense(
			text.replace(/^MIT License\s*/u, ""),
			["MIT"],
			matchers,
		).status,
	).toBe("matched");
	expect(
		matchReferenceLicense(
			text.replace("MIT License", "Noncommercial License"),
			["MIT"],
			matchers,
		).status,
	).toBe("unmatched");
});

it.each(Array.from({ length: 16 }, (_, index) => index))(
	"accepts explicit MIT alternative combination %i",
	(combination) => {
		let text = catalog.get("MIT").text;
		for (const [index, variable] of definitions.MIT.variables
			.filter(({ kind }) => kind === "alternatives")
			.entries())
			if (combination & (1 << index))
				text = text.replaceAll(variable.reference, variable.values[1]);
		expect(matchReferenceLicense(text, ["MIT"], matchers)).toEqual({
			status: "matched",
			identifiers: ["MIT"],
		});
	},
);

it.each(["", "https://ionic.io\n"])(
	"accepts the defined copyright-first MIT header with URL %j",
	(url) => {
		const body = catalog
			.get("MIT")
			.text.slice(
				catalog.get("MIT").text.indexOf("Permission is hereby granted"),
			);
		const text = `Copyright 2020-present Ionic\n${url}\nMIT License\n\n${body}`;
		expect(matchReferenceLicense(text, ["MIT"], matchers).status).toBe(
			"matched",
		);
	},
);

it.each([
	"https://example.invalid",
	"https://ionic.io extra terms",
	"Commercial use requires approval.",
])("rejects unlisted URL/header content: %s", (extra) => {
	const body = catalog
		.get("MIT")
		.text.slice(
			catalog.get("MIT").text.indexOf("Permission is hereby granted"),
		);
	expect(
		matchReferenceLicense(
			`Copyright 2026 Example\n${extra}\nMIT License\n${body}`,
			["MIT"],
			matchers,
		).status,
	).toBe("unmatched");
});

it.each(['"AS-IS"', '"AS IS subject to approval"'])(
	"rejects alternatives not explicitly allowed: %s",
	(replacement) => {
		const text = catalog.get("MIT").text.replace('"AS IS"', replacement);
		expect(matchReferenceLicense(text, ["MIT"], matchers).status).toBe(
			"unmatched",
		);
	},
);

it("limits unquoted/andor alternatives to the MIT definition", () => {
	const text = catalog.get("MIT-0").text.replace('"AS IS"', "AS IS");
	expect(matchReferenceLicense(text, ["MIT-0"], matchers).status).toBe(
		"unmatched",
	);
});

it.each([
	"app",
	"device",
	"haptics",
	"preferences",
	"screen-orientation",
	"share",
])("matches the shipped @capacitor/%s MIT text", async (name) => {
	const text = await fs.readFile(
		`node_modules/@capacitor/${name}/LICENSE`,
		"utf8",
	);
	expect(matchReferenceLicense(text, ["MIT"], matchers)).toEqual({
		status: "matched",
		identifiers: ["MIT"],
	});
});

it("matches the shipped transliteration text through literal MIT alternatives", async () => {
	const text = await fs.readFile(
		"node_modules/transliteration/LICENSE.txt",
		"utf8",
	);
	expect(matchReferenceLicense(text, ["MIT"], matchers)).toEqual({
		status: "matched",
		identifiers: ["MIT"],
	});
});

it("matches Markdown emphasis without hiding any added license condition", () => {
	const emphasized = catalog.get("MIT").text.replace("to deal", "to **deal**");
	expect(matchReferenceLicense(emphasized, ["MIT"], matchers).status).toBe(
		"matched",
	);
	expect(
		matchReferenceLicense(
			`${emphasized}\n**Commercial use requires approval.**`,
			["MIT"],
			matchers,
		).status,
	).toBe("unmatched");
	expect(
		matchReferenceLicense(
			emphasized.replace("**deal**", "**deal"),
			["MIT"],
			matchers,
		).status,
	).toBe("unmatched");
});

it.each([
	(text) =>
		text.replace(
			/^(Copyright[^\r\n]*)/mu,
			"$1\nCommercial use requires approval.",
		),
	(text) =>
		text.replace(/^(Copyright[^\r\n]*)/mu, "$1 for noncommercial use only"),
	(text) => `${text}\nAdditional restrictions apply.`,
	(text) => text.replace("of the Software.", "of the SoftwareX"),
])(
	"does not let placeholders absorb unknown conditions or punctuation changes",
	(change) => {
		expect(
			matchReferenceLicense(change(catalog.get("MIT").text), ["MIT"], matchers)
				.status,
		).toBe("unmatched");
	},
);

it("rejects long unknown copyright holders", () => {
	const text = catalog
		.get("MIT")
		.text.replace(
			/^Copyright[^\r\n]*/mu,
			`Copyright (c) 2026 ${"A".repeat(300)}`,
		);
	expect(matchReferenceLicense(text, ["MIT"], matchers).status).toBe(
		"unmatched",
	);
});

it.each([
	"Ionic. Use is restricted to educational purposes.",
	"Ionic. A fee applies.",
	"Ionic. Personal use only.",
	"Ionic for educational use only",
	"Unreviewed Corporation",
	"Ionic|.*",
])("rejects unapproved names or same-line additions: %s", (holder) => {
	const text = catalog
		.get("MIT")
		.text.replace(/^Copyright[^\r\n]*/mu, `Copyright (c) 2026 ${holder}`);
	expect(matchReferenceLicense(text, ["MIT"], matchers).status).toBe(
		"unmatched",
	);
});

it("permits only explicitly listed copyright suffixes", () => {
	const text = catalog
		.get("MIT")
		.text.replace(
			/^Copyright[^\r\n]*/mu,
			"Copyright (c) 2026 Ionic All rights reserved.",
		);
	expect(matchReferenceLicense(text, ["MIT"], matchers).status).toBe(
		"unmatched",
	);
	const fixtureDefinitions = structuredClone(definitions);
	fixtureDefinitions.MIT.variables.find(
		({ kind }) => kind === "copyright",
	).allowedSuffixes = ["", " All rights reserved."];
	const fixtures = compileReferenceLicenseMatchers(catalog, fixtureDefinitions);
	expect(matchReferenceLicense(text, ["MIT"], fixtures).status).toBe("matched");
	expect(
		matchReferenceLicense(`${text}\nA fee applies.`, ["MIT"], fixtures).status,
	).toBe("unmatched");
});

it("treats explicitly approved holder names as literals, including regex characters", () => {
	const fixtureDefinitions = structuredClone(definitions);
	fixtureDefinitions.MIT.variables.find(
		({ kind }) => kind === "copyright",
	).approvedHolders = ["Example (R&D) + Partners"];
	const fixtures = compileReferenceLicenseMatchers(catalog, fixtureDefinitions);
	const reference = catalog.get("MIT").text;
	expect(
		matchReferenceLicense(
			reference.replace(
				/^Copyright[^\r\n]*/mu,
				"Copyright (c) 2026 Example (R&D) + Partners",
			),
			["MIT"],
			fixtures,
		).status,
	).toBe("matched");
	expect(
		matchReferenceLicense(
			reference.replace(
				/^Copyright[^\r\n]*/mu,
				"Copyright (c) 2026 Example R&D Partners",
			),
			["MIT"],
			fixtures,
		).status,
	).toBe("unmatched");
});

it("checks expected licenses first and only falls back if none match", () => {
	const expected = { matches: vi.fn(() => true) };
	const other = { matches: vi.fn(() => true) };
	const fixtures = new Map([
		["MIT", expected],
		["ISC", other],
	]);
	expect(matchReferenceLicense("text", ["MIT"], fixtures).identifiers).toEqual([
		"MIT",
	]);
	expect(other.matches).not.toHaveBeenCalled();
	expected.matches.mockReturnValue(false);
	expect(matchReferenceLicense("text", ["MIT"], fixtures).identifiers).toEqual([
		"ISC",
	]);
});

it("reports ambiguous matches instead of choosing a license", () => {
	const fixtures = new Map([
		["MIT", { matches: () => true }],
		["ISC", { matches: () => true }],
	]);
	expect(matchReferenceLicense("text", [], fixtures).status).toBe("ambiguous");
});

it("fails when a template no longer corresponds to its checked reference", () => {
	const invalid = structuredClone(definitions);
	invalid.MIT.variables[0].reference =
		"copyright placeholder that does not exist";
	expect(() => compileReferenceLicenseMatchers(catalog, invalid)).toThrow(
		"template placeholder not found",
	);
});

it("requires copyright holder approvals to be explicit template data", () => {
	const invalid = structuredClone(definitions);
	delete invalid.MIT.variables.find(({ kind }) => kind === "copyright")
		.approvedHolders;
	expect(() => compileReferenceLicenseMatchers(catalog, invalid)).toThrow(
		"invalid approved copyright holders",
	);
});

it("does not turn punctuation in approved organization names into regex syntax", () => {
	const fixtureDefinitions = structuredClone(definitions);
	fixtureDefinitions["BSD-4-Clause"].variables
		.find(({ name }) => name === "advertisingOrganization")
		.approvedNames.push("Example|.*");
	const fixtures = compileReferenceLicenseMatchers(catalog, fixtureDefinitions);
	const text = catalog.get("BSD-4-Clause").text;
	expect(
		matchReferenceLicense(
			text.replace("the organization", "Example|.*"),
			[],
			fixtures,
		).status,
	).toBe("matched");
	expect(
		matchReferenceLicense(
			text.replace("the organization", "ExampleAnything"),
			[],
			fixtures,
		).status,
	).toBe("unmatched");
});
