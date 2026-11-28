import { matchReferenceLicense } from "./license_reference_matcher.mjs";

export function auditLicenseFiles({
	key,
	metadataLicense,
	declaredIdentifiers,
	files,
	approvedLicenses,
	maven = false,
	matchers,
}) {
	const included = new Set();
	const conflictingFiles = [];
	const problems = [];
	for (const file of files.filter(({ kind }) => kind === "license")) {
		const result = matchReferenceLicense(
			file.text,
			declaredIdentifiers,
			matchers,
		);
		if (result.status !== "matched") {
			const detail =
				result.status === "ambiguous"
					? `ambiguous license text: ${result.identifiers.join(", ")}`
					: "license text could not be identified";
			problems.push(`${file.name}: ${detail}`);
			continue;
		}
		const identifiers = result.identifiers;
		const unapproved = identifiers.filter(
			(identifier) => !approvedLicenses.has(identifier),
		);
		if (unapproved.length)
			problems.push(
				`${file.name}: unapproved license text: ${unapproved.join(", ")}`,
			);
		for (const identifier of identifiers) included.add(identifier);
		if (identifiers.some((identifier) => !declaredIdentifiers.has(identifier)))
			conflictingFiles.push(file.name);
	}
	if (problems.length) throw new Error(`${key}: ${problems.join("; ")}`);
	const includedLicenses = [...included].sort((left, right) =>
		left.localeCompare(right, "en"),
	);
	if (!conflictingFiles.length) return { includedLicenses };
	const includedLicense = includedLicenses.join(" AND ");
	const source = maven ? "Maven POM" : "published package metadata";
	const filesLabel = conflictingFiles.join(", ");
	return {
		includedLicenses,
		licenseConflict: {
			metadataLicense,
			includedLicense,
			explanation: `The ${source} declares ${metadataLicense}, but its included ${filesLabel} ${conflictingFiles.length === 1 ? "contains" : "contain"} the ${includedLicense} license.`,
		},
	};
}

export function requireNoLicenseProblems(problems) {
	if (problems.length)
		throw new Error(
			`License text validation failed; output files were not changed:\n${problems
				.sort()
				.map((problem) => `- ${problem}`)
				.join("\n")}`,
		);
}
