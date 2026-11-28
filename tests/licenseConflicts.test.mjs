import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { auditLicenseFiles as audit } from "../scripts/helpers/license_conflicts.mjs";
import { loadLicenseReferences } from "../scripts/helpers/license_reference_catalog.mjs";
import {
	compileReferenceLicenseMatchers,
	matchReferenceLicense,
} from "../scripts/helpers/license_reference_matcher.mjs";

const catalog = await loadLicenseReferences("scripts/license-texts");
const matchers = compileReferenceLicenseMatchers(
	catalog,
	JSON.parse(readFileSync("scripts/license-texts/templates.json", "utf8")),
);
const auditLicenseFiles = (options) => audit({ ...options, matchers });
const detectIncludedLicenses = (text) => {
	const result = matchReferenceLicense(text, [], matchers);
	return result.status === "matched" ? result.identifiers : [];
};

const bsdTexts = Object.fromEntries(
	["0BSD", "BSD-1-Clause", "BSD-2-Clause", "BSD-3-Clause", "BSD-4-Clause"].map(
		(identifier) => [
			identifier,
			readFileSync(
				new URL(`./fixtures/licenses/${identifier}.txt`, import.meta.url),
				"utf8",
			),
		],
	),
);

it.each(Object.keys(bsdTexts))(
	"identifies the complete SPDX reference text for %s",
	(identifier) => {
		expect(detectIncludedLicenses(bsdTexts[identifier])).toEqual([identifier]);
		expect(
			detectIncludedLicenses(
				`/* SPDX-License-Identifier: ${identifier} */\n${bsdTexts[identifier]}`,
			),
		).toEqual([identifier]);
	},
);

it("accepts BSD text with bullet points, comments and different line wrapping", () => {
	const text = bsdTexts["BSD-3-Clause"]
		.replace(/^[123]\. /gmu, "* ")
		.replace(/Redistribution[\s\S]*/u, (body) => body.replaceAll(" ", "\n"));
	expect(detectIncludedLicenses(text)).toEqual(["BSD-3-Clause"]);
	const commented = bsdTexts["BSD-2-Clause"]
		.split("\n")
		.map((line) => `// ${line}`)
		.join("\n");
	expect(detectIncludedLicenses(commented)).toEqual(["BSD-2-Clause"]);
});

it.each([
	(text) => `Commercial use requires written approval.\n${text}`,
	(text) =>
		text.replace(
			"THIS SOFTWARE IS PROVIDED",
			"4. Commercial use requires written approval.\nTHIS SOFTWARE IS PROVIDED",
		),
	(text) => `${text}\nCommercial use requires written approval.`,
	(text) => text.replace("must retain", "may omit"),
])(
	"rejects unknown BSD conditions even with an approved SPDX header",
	(change) => {
		const text = `SPDX-License-Identifier: BSD-3-Clause\n${change(bsdTexts["BSD-3-Clause"])}`;
		expect(() =>
			auditLicenseFiles({
				key: "test",
				metadataLicense: "BSD-3-Clause",
				declaredIdentifiers: new Set(["BSD-3-Clause"]),
				approvedLicenses: new Set(["BSD-2-Clause", "BSD-3-Clause"]),
				files: [{ name: "LICENSE", kind: "license", text }],
			}),
		).toThrow("could not be identified");
	},
);

it.each(["BSD-2-Clause", "BSD-4-Clause"])(
	"rejects a BSD-3-Clause SPDX header that contradicts %s text",
	(identifier) => {
		const text = `SPDX-License-Identifier: BSD-3-Clause\n${bsdTexts[identifier]}`;
		expect(detectIncludedLicenses(text)).toEqual([]);
		expect(() =>
			auditLicenseFiles({
				key: "test",
				metadataLicense: "BSD-3-Clause",
				declaredIdentifiers: new Set(["BSD-3-Clause"]),
				approvedLicenses: new Set(["BSD-2-Clause", "BSD-3-Clause"]),
				files: [{ name: "LICENSE", kind: "license", text }],
			}),
		).toThrow("could not be identified");
	},
);

it("does not accept a BSD SPDX header without matching license conditions", () => {
	expect(
		detectIncludedLicenses(
			"SPDX-License-Identifier: BSD-3-Clause\nCustom terms",
		),
	).toEqual([]);
});

const isc = catalog.get("ISC").text;

it("distinguishes ISC from 0BSD and normalizes line breaks", () => {
	expect(
		detectIncludedLicenses(
			isc.replace(/Permission[\s\S]*/u, (body) => body.replaceAll(" ", "\n")),
		),
	).toEqual(["ISC"]);
	expect(detectIncludedLicenses(bsdTexts["0BSD"])).toEqual(["0BSD"]);
});

it.each(
	Object.keys(bsdTexts).flatMap((actual) =>
		Object.keys(bsdTexts)
			.filter((claimed) => claimed !== actual)
			.map((claimed) => [actual, claimed]),
	),
)("rejects %s text mislabeled as %s in SPDX", (actual, claimed) => {
	const text = `SPDX-License-Identifier: ${claimed}\n${bsdTexts[actual]}`;
	expect(detectIncludedLicenses(text)).toEqual([]);
});

it.each(Object.keys(bsdTexts))(
	"rejects additional conditions in %s instead of downgrading the clause count",
	(identifier) => {
		for (const text of [
			`${bsdTexts[identifier]}\nCommercial use requires written approval.`,
			bsdTexts[identifier].replace(
				/(?:THE|THIS) SOFTWARE IS PROVIDED/u,
				(disclaimer) =>
					`Commercial use requires written approval.\n${disclaimer}`,
			),
		]) {
			const detected = detectIncludedLicenses(text);
			expect(detected).toEqual([]);
			expect(detected).not.toContain(identifier);
		}
	},
);

it("does not treat a truncated or modified zero-clause grant as 0BSD", () => {
	expect(
		detectIncludedLicenses(
			bsdTexts["0BSD"].replace(
				"with or without fee",
				"for noncommercial use only",
			),
		),
	).toEqual([]);
	expect(
		detectIncludedLicenses(
			bsdTexts["0BSD"].split("THE SOFTWARE IS PROVIDED")[0],
		),
	).toEqual([]);
});

it.each(["BSD-1-Clause", "BSD-4-Clause"])(
	"recognizes %s without adding it to the approved list",
	(identifier) => {
		expect(() =>
			auditLicenseFiles({
				key: "test",
				metadataLicense: "0BSD",
				declaredIdentifiers: new Set(["0BSD"]),
				approvedLicenses: new Set(["0BSD", "BSD-2-Clause", "BSD-3-Clause"]),
				files: [
					{ name: "LICENSE", kind: "license", text: bsdTexts[identifier] },
				],
			}),
		).toThrow(identifier);
	},
);

it("excludes NOTICE files from metadata conflicts", () => {
	expect(
		auditLicenseFiles({
			key: "test",
			metadataLicense: "ISC",
			declaredIdentifiers: new Set(["ISC"]),
			approvedLicenses: new Set(["ISC"]),
			files: [
				{ name: "LICENSE", kind: "license", text: isc },
				{ name: "NOTICE", kind: "notice", text: "GNU GENERAL PUBLIC LICENSE" },
			],
		}),
	).toEqual({ includedLicenses: ["ISC"] });
});

it("does not allow an approved SPDX identifier to hide another license", () => {
	expect(() =>
		auditLicenseFiles({
			key: "test",
			metadataLicense: "MIT",
			declaredIdentifiers: new Set(["MIT"]),
			approvedLicenses: new Set(["MIT"]),
			files: [
				{
					name: "LICENSE",
					kind: "license",
					text: "// SPDX-License-Identifier: MIT OR GPL-3.0-only\nOther content",
				},
			],
		}),
	).toThrow("could not be identified");
});

it("rejects ambiguous full-text matches even if every candidate is approved", () => {
	const ambiguousMatchers = new Map([
		["MIT", { matches: () => true }],
		["ISC", { matches: () => true }],
	]);
	expect(() =>
		audit({
			key: "ambiguous@1",
			metadataLicense: "MIT OR ISC",
			declaredIdentifiers: new Set(["MIT", "ISC"]),
			approvedLicenses: new Set(["MIT", "ISC"]),
			matchers: ambiguousMatchers,
			files: [{ name: "LICENSE", kind: "license", text: "text" }],
		}),
	).toThrow("LICENSE: ambiguous license text: MIT, ISC");
});
