// Explicitly approved identifiers and their unambiguous POM spellings.
const approvedMavenLicenses = new Map([
	[
		"Apache-2.0",
		{
			names: [
				"Apache-2.0",
				"Apache License, Version 2.0",
				"The Apache License, Version 2.0",
				"The Apache Software License, Version 2.0",
				"Apache License 2.0",
				"Apache 2.0",
			],
			urls: [
				"https://apache.org/licenses/LICENSE-2.0",
				"https://apache.org/licenses/LICENSE-2.0.txt",
			],
		},
	],
	[
		"MIT",
		{
			names: ["MIT", "MIT License", "The MIT License", "The MIT License (MIT)"],
			urls: [
				"https://opensource.org/licenses/MIT",
				"https://opensource.org/license/mit",
				"https://github.com/ionic-team/ion-android-filesystem/blob/main/LICENSE",
			],
		},
	],
	[
		"ISC",
		{
			names: ["ISC", "ISC License", "The ISC License", "ISC License (ISCL)"],
			urls: [
				"https://opensource.org/licenses/ISC",
				"https://opensource.org/license/isc",
			],
		},
	],
]);

export const approvedMavenLicenseIdentifiers = new Set(
	approvedMavenLicenses.keys(),
);

function normalizeName(value) {
	return value?.trim().replace(/\s+/gu, " ").toLowerCase() ?? "";
}

function normalizeUrl(value) {
	return (
		value
			?.trim()
			.toLowerCase()
			.replace(/^http:/u, "https:")
			.replace("://www.", "://")
			.replace(/\/$/u, "") ?? ""
	);
}

export function normalizeMavenLicense({ name, url }) {
	const normalizedName = normalizeName(name);
	const normalizedUrl = normalizeUrl(url);
	const matches = [];
	for (const [identifier, aliases] of approvedMavenLicenses) {
		const nameMatches = aliases.names.some(
			(alias) => normalizeName(alias) === normalizedName,
		);
		const urlMatches =
			aliases.urls.some((alias) => normalizeUrl(alias) === normalizedUrl) ||
			normalizedUrl ===
				`https://spdx.org/licenses/${identifier.toLowerCase()}.html`;
		if (nameMatches || urlMatches) matches.push(identifier);
	}
	// A generic "License" label supplies no identity; a known URL must do so.
	// An explicit unknown name must never be hidden by a recognized URL.
	const knownName =
		!normalizedName ||
		normalizedName === "license" ||
		[...approvedMavenLicenses.values()].some(({ names }) =>
			names.some((alias) => normalizeName(alias) === normalizedName),
		);
	return knownName && matches.length === 1 ? matches[0] : undefined;
}

export async function resolveMavenLicenses(reports, fetchMetadata) {
	const results = await Promise.allSettled(
		reports.map(async (report) => {
			const metadata = await fetchMetadata(...report.coordinate.split(":"));
			const declarations = metadata.licenses;
			if (!declarations.length)
				throw new Error(`missing POM license declaration (${metadata.pomUrl})`);
			const identifiers = declarations.map(normalizeMavenLicense);
			if (identifiers.some((identifier) => !identifier))
				throw new Error(
					`unapproved or unknown POM license declarations: ${JSON.stringify(declarations)} (${metadata.pomUrl})`,
				);
			const licenseIdentifiers = [...new Set(identifiers)].sort();
			return {
				...report,
				metadata,
				licenseIdentifiers,
				license: licenseIdentifiers.join(" AND "),
			};
		}),
	);
	const failures = results.flatMap((result, index) =>
		result.status === "rejected"
			? [`${reports[index].coordinate}: ${result.reason.message}`]
			: [],
	);
	if (failures.length)
		throw new Error(
			`Maven license validation failed; output files were not changed:\n${failures
				.sort()
				.map((failure) => `- ${failure}`)
				.join("\n")}`,
		);
	return results.map((result) => result.value);
}
