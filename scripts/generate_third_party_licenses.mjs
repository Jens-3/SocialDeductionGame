import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import {
	auditLicenseFiles,
	requireNoLicenseProblems,
} from "./helpers/license_conflicts.mjs";
import {
	approvedMavenLicenseIdentifiers,
	resolveMavenLicenses,
} from "./helpers/license_maven.mjs";
import {
	compactContactLines,
	escapeHtml,
	licenseScopeLines,
	mavenPomExplanationLines,
	npmContacts,
	renderHtmlDocument,
} from "./helpers/license_presentation.mjs";
import { loadLicenseReferences } from "./helpers/license_reference_catalog.mjs";
import {
	compileReferenceLicenseMatchers,
	matchReferenceLicense,
} from "./helpers/license_reference_matcher.mjs";
import { workboxRuntimePackageEntries } from "./helpers/license_runtime_packages.mjs";
import {
	convertToAndroidLineEndings,
	ensureTrailingLineBreak,
	isCompleteApache20License,
	normalizeLegalTextForComparison,
	renderNormalizedLegalText,
	selectApache20LicenseFiles,
} from "./helpers/license_text_selection.mjs";
import { createMavenPomStore } from "./helpers/maven_pom_store.mjs";

const execFileAsync = promisify(execFile);
const projectRoot = path.resolve(import.meta.dirname, "..");
const outputPath = path.join(projectRoot, "THIRD_PARTY_LICENSES.txt");
const packageJsonPath = path.join(projectRoot, "package.json");
const canonicalLicenseDirectory = path.join(
	projectRoot,
	"scripts",
	"license-texts",
);
const mode = process.argv[2] ?? "generate";

// These development dependencies provide data included in the shipped assets.
const shippedDataPackages = ["emojibase-data"];

if (!["update", "generate", "check"].includes(mode)) {
	throw new Error(
		"Usage: node scripts/generate_third_party_licenses.mjs update|generate|check",
	);
}

const androidPluginDirectory = "android/capacitor-cordova-android-plugins";
const androidPluginDirectoryStats = await fs
	.stat(path.join(projectRoot, androidPluginDirectory))
	.catch((error) => {
		if (error.code === "ENOENT") return undefined;
		throw error;
	});
if (!androidPluginDirectoryStats?.isDirectory()) {
	throw new Error(
		`Required directory "${androidPluginDirectory}" is missing or is not a directory. Run "pnpm android:sync" first, then retry "pnpm licenses:${mode}".`,
	);
}

// Verify references and compile the authoritative full-text matchers once.
export const licenseReferences = await loadLicenseReferences(
	canonicalLicenseDirectory,
);
export const referenceLicenseMatchers = compileReferenceLicenseMatchers(
	licenseReferences,
	await readJson(path.join(canonicalLicenseDirectory, "templates.json")),
);

const compatibleNpmLicenses = new Set([
	"0BSD",
	"Apache-2.0",
	"BSD-2-Clause",
	"BSD-3-Clause",
	"CC0-1.0",
	"ISC",
	"MIT",
	"MIT-0",
	"Unlicense",
]);

const reviewedNpmLicenseFileFallbacks = new Map([
	[
		"client-only@0.0.1",
		{
			sourcePackage: "react",
			explanation:
				"The published marker package declares MIT but contains no license file; the identical MIT license from its React project is included instead.",
		},
	],
]);

function normalizeRepository(repository) {
	const value =
		typeof repository === "string"
			? repository
			: typeof repository?.url === "string"
				? repository.url
				: undefined;
	return value?.replace(/^git\+/u, "").replace(/\.git$/u, "");
}

async function readJson(filePath) {
	const content = await fs.readFile(filePath, "utf8");
	/** @type {unknown} */
	let value;
	try {
		value = JSON.parse(content);
	} catch (error) {
		throw new Error(`${filePath}: invalid JSON`, { cause: error });
	}
	if (!value || typeof value !== "object" || Array.isArray(value))
		throw new Error(`${filePath}: expected a JSON object`);
	return value;
}

async function readPackageMetadata(filePath) {
	const metadata = await readJson(filePath);
	for (const field of ["name", "version"]) {
		if (typeof metadata[field] !== "string" || !metadata[field].trim())
			throw new Error(`${filePath}: ${field} must be a non-empty string`);
	}
	return metadata;
}

async function findPackageJson(dependency, requiringPackageJson) {
	const requireFromPackage = createRequire(requiringPackageJson);
	try {
		return requireFromPackage.resolve(`${dependency}/package.json`);
	} catch {
		let current = path.dirname(requireFromPackage.resolve(dependency));
		while (current !== path.dirname(current)) {
			const candidate = path.join(current, "package.json");
			try {
				const metadata = await readJson(candidate);
				if (metadata.name === dependency) return candidate;
			} catch {
				// Continue towards the package-store root.
			}
			current = path.dirname(current);
		}
		throw new Error(`Package metadata not found for ${dependency}`);
	}
}

function declaredLicense(metadata) {
	if (typeof metadata.license === "string") return metadata.license;
	if (typeof metadata.license?.type === "string") return metadata.license.type;
	if (Array.isArray(metadata.licenses)) {
		return metadata.licenses
			.map((entry) => (typeof entry === "string" ? entry : entry?.type))
			.filter(Boolean)
			.join(" OR ");
	}
	return undefined;
}

function isCompatibleLicense(expression) {
	const identifiers = licenseExpressionIdentifiers(expression);
	return (
		identifiers.length > 0 &&
		identifiers.every((identifier) => compatibleNpmLicenses.has(identifier))
	);
}

function licenseExpressionIdentifiers(expression) {
	return expression
		.split(/\s+(?:AND|OR|WITH)\s+|[()]/u)
		.map((identifier) => identifier.trim())
		.filter(Boolean);
}

const licenseFileNamePattern =
	/(?:^|[._-])(?:license|licence|copying)(?:$|[._-])/iu;
const noticeFileNamePattern = /(?:^|[._-])notice(?:$|[._-])/iu;

function legalFileKind(fileName) {
	const normalizedName = fileName.replaceAll("\\", "/");
	const baseName = normalizedName.slice(normalizedName.lastIndexOf("/") + 1);
	if (noticeFileNamePattern.test(baseName)) return "notice";
	if (licenseFileNamePattern.test(baseName)) return "license";
	return undefined;
}

async function readPackageLegalFiles(packageDirectory) {
	const names = (await fs.readdir(packageDirectory))
		.filter(
			(name) =>
				licenseFileNamePattern.test(name) || noticeFileNamePattern.test(name),
		)
		.sort((left, right) => left.localeCompare(right, "en"));
	const files = [];
	for (const name of names) {
		const filePath = path.join(packageDirectory, name);
		const stat = await fs.stat(filePath);
		if (!stat.isFile()) continue;
		files.push({
			name,
			kind: noticeFileNamePattern.test(name) ? "notice" : "license",
			text: await fs.readFile(filePath, "utf8"),
		});
	}
	return files;
}

function renderPackageLegalFiles(files) {
	return files
		.map(({ name, text }) => `--- ${name} ---\n\n${text}`)
		.join("\n\n");
}

async function readCanonicalPackageLicenseNotices(dependency, expectedLicense) {
	const dependencyPackageJson = await findPackageJson(
		dependency,
		packageJsonPath,
	);
	const metadata = await readPackageMetadata(dependencyPackageJson);
	const license = declaredLicense(metadata);
	if (!licenseExpressionIdentifiers(license ?? "").includes(expectedLicense)) {
		throw new Error(
			`${dependency} cannot provide the canonical ${expectedLicense} text: declared license is ${license ?? "missing"}`,
		);
	}
	const licenseFiles = (
		await readPackageLegalFiles(path.dirname(dependencyPackageJson))
	).filter(({ kind }) => kind === "license");
	const notices = renderPackageLegalFiles(licenseFiles);
	if (
		!licenseFiles.length ||
		licenseFiles.some(({ text }) => !matchesLicense(text, expectedLicense))
	) {
		throw new Error(
			`${dependency} does not contain a recognizable ${expectedLicense} license text`,
		);
	}
	return notices;
}

function matchesLicense(text, identifier) {
	const result = matchReferenceLicense(
		text,
		[identifier],
		referenceLicenseMatchers,
	);
	return result.status === "matched" && result.identifiers[0] === identifier;
}

async function readCanonicalLicenseText(licenseIdentifier) {
	const entry = licenseReferences.get(licenseIdentifier);
	if (!entry || !matchesLicense(entry.text, licenseIdentifier))
		throw new Error(
			`${licenseIdentifier} canonical text does not match its reference template`,
		);
	return { name: entry.file, kind: "license", text: entry.text };
}

function noticeRecordId(component, fileName, text) {
	const hash = createHash("sha256").update(text, "utf8").digest("hex");
	return `${component}\t${fileName}\t${hash}`;
}

async function collectNpmRuntimePackages(canonicalApacheFile) {
	const rootMetadata = await readPackageMetadata(packageJsonPath);
	const queue = [];
	for (const dependency of shippedDataPackages) {
		if (
			!rootMetadata.dependencies?.[dependency] &&
			!rootMetadata.devDependencies?.[dependency]
		)
			throw new Error(
				`Shipped data source ${dependency} is not declared in package.json`,
			);
	}
	for (const dependency of new Set([
		...Object.keys(rootMetadata.dependencies ?? {}),
		...shippedDataPackages,
	])) {
		queue.push({ dependency, requiringPackageJson: packageJsonPath });
	}
	queue.push(
		...(await workboxRuntimePackageEntries(packageJsonPath, findPackageJson)),
	);

	const packages = new Map();
	const licenseProblems = [];
	while (queue.length > 0) {
		const { dependency, requiringPackageJson } = queue.shift();
		let dependencyPackageJson;
		try {
			dependencyPackageJson = await findPackageJson(
				dependency,
				requiringPackageJson,
			);
		} catch (error) {
			const requiringMetadata = await readPackageMetadata(requiringPackageJson);
			if (requiringMetadata.optionalDependencies?.[dependency]) continue;
			throw error;
		}
		const metadata = await readPackageMetadata(dependencyPackageJson);
		const key = `${metadata.name}@${metadata.version}`;
		if (packages.has(key)) continue;

		const license = declaredLicense(metadata);
		if (!license) throw new Error(`${key} has no declared license`);
		if (!isCompatibleLicense(license)) {
			throw new Error(
				`${key} uses an unreviewed license expression: ${license}`,
			);
		}
		const declaredIdentifiers = new Set(licenseExpressionIdentifiers(license));
		const directory = path.dirname(dependencyPackageJson);
		let legalFiles = await readPackageLegalFiles(directory);
		let licenseAudit;
		try {
			licenseAudit = auditLicenseFiles({
				matchers: referenceLicenseMatchers,
				key,
				metadataLicense: license,
				declaredIdentifiers,
				files: legalFiles,
				approvedLicenses: compatibleNpmLicenses,
			});
		} catch (error) {
			licenseProblems.push(error.message);
		}
		let licenseFiles = legalFiles.filter(({ kind }) => kind === "license");
		let licenseFileFallback;
		if (licenseFiles.length === 0) {
			if (declaredIdentifiers.has("Apache-2.0")) {
				licenseFiles = [canonicalApacheFile];
				legalFiles = [...licenseFiles, ...legalFiles];
				licenseFileFallback = {
					sourceKey: "scripts/license-texts/Apache-2.0.txt",
					explanation:
						"The package declares Apache-2.0 but contains no offline license file; the verified ASF text is included instead.",
				};
			} else {
				licenseFileFallback = reviewedNpmLicenseFileFallbacks.get(key);
				if (!licenseFileFallback) {
					throw new Error(
						`${key} contains no LICENSE, LICENCE, or COPYING file`,
					);
				}
				const fallbackPackageJson = await findPackageJson(
					licenseFileFallback.sourcePackage,
					packageJsonPath,
				);
				const fallbackMetadata = await readPackageMetadata(fallbackPackageJson);
				const fallbackLicense = declaredLicense(fallbackMetadata);
				if (fallbackLicense !== license) {
					throw new Error(
						`${key} license-file fallback has different metadata: package=${license}, fallback=${fallbackLicense}`,
					);
				}
				const fallbackKey = `${fallbackMetadata.name}@${fallbackMetadata.version}`;
				const fallbackLegalFiles = await readPackageLegalFiles(
					path.dirname(fallbackPackageJson),
				);
				licenseFiles = fallbackLegalFiles
					.filter(({ kind }) => kind === "license")
					.map((file) => ({
						...file,
						name: `${file.name} (from ${fallbackKey})`,
					}));
				if (licenseFiles.length === 0) {
					throw new Error(`${fallbackKey} contains no fallback license file`);
				}
				licenseFileFallback = {
					...licenseFileFallback,
					sourceKey: fallbackKey,
				};
				legalFiles = [...licenseFiles, ...legalFiles];
			}
		}
		if (declaredIdentifiers.has("Apache-2.0")) {
			const selectedApacheFiles = selectApache20LicenseFiles(
				legalFiles,
				canonicalApacheFile,
			);
			const completeApacheFiles = new Set(
				legalFiles.filter(
					({ kind, text }) =>
						kind === "license" && isCompleteApache20License(text),
				),
			);
			legalFiles = [
				...selectedApacheFiles,
				...legalFiles.filter((file) => !completeApacheFiles.has(file)),
			];
			if (completeApacheFiles.size === 0 && !licenseFileFallback) {
				licenseFileFallback = {
					sourceKey: "scripts/license-texts/Apache-2.0.txt",
					explanation:
						"The package contains no complete offline Apache-2.0 text; the verified ASF text is included instead.",
				};
			}
		}
		const noticeFiles = legalFiles
			.filter(({ kind }) => kind === "notice")
			.map(({ name }) => name);
		const notices = renderPackageLegalFiles(legalFiles);

		const includedLicenses = licenseAudit?.includedLicenses ?? [];
		const licenseConflict = licenseAudit?.licenseConflict;

		packages.set(key, {
			key,
			name: metadata.name,
			version: metadata.version,
			contacts: npmContacts(metadata),
			license,
			includedLicenses,
			licenseConflict,
			licenseFileFallback,
			legalFiles,
			noticeFiles,
			homepage: metadata.homepage,
			repository: normalizeRepository(metadata.repository),
			notices,
		});

		const runtimeDependencies = {
			...metadata.dependencies,
			...metadata.optionalDependencies,
		};
		for (const child of Object.keys(runtimeDependencies)) {
			queue.push({
				dependency: child,
				requiringPackageJson: dependencyPackageJson,
			});
		}
		for (const peer of Object.keys(metadata.peerDependencies ?? {})) {
			if (metadata.peerDependenciesMeta?.[peer]?.optional) continue;
			queue.push({
				dependency: peer,
				requiringPackageJson: dependencyPackageJson,
			});
		}
	}

	requireNoLicenseProblems(licenseProblems);
	return [...packages.values()].sort((left, right) =>
		left.key.localeCompare(right.key, "en"),
	);
}

async function readPomLicenseMetadata(
	group,
	artifact,
	version,
	seen = new Set(),
) {
	const coordinate = `${group}:${artifact}:${version}`;
	if (seen.has(coordinate)) {
		throw new Error(`Cyclic Maven POM parent chain at ${coordinate}`);
	}
	seen.add(coordinate);
	const { metadata, url } = await mavenPomStore.read(group, artifact, version);
	const { licenses, parent, contacts } = metadata;
	const sourcedContacts = contacts.map((contact) => ({
		...contact,
		source: `${url} (${contact.source})`,
	}));
	let inherited;
	if (parent?.group && parent.artifact && parent.version)
		inherited = await readPomLicenseMetadata(
			parent.group,
			parent.artifact,
			parent.version,
			seen,
		);
	if (licenses.length > 0)
		return { licenses, pomUrl: url, contacts: sourcedContacts };
	if (inherited) return { ...inherited, contacts: sourcedContacts };
	return { licenses: [], pomUrl: url, contacts: sourcedContacts };
}

function formatEmbeddedAndroidNotices(notices) {
	if (notices.length === 0) return undefined;
	return notices
		.map(
			({ path: entryPath, text }) => `--- embedded ${entryPath} ---\n\n${text}`,
		)
		.join("\n\n");
}

async function licenseGradleExecutable(androidDirectory) {
	if (mode === "update")
		return path.join(
			androidDirectory,
			process.platform === "win32" ? "gradlew.bat" : "gradlew",
		);
	// --offline is a Gradle flag, not a wrapper flag. Invoke the installed
	// distribution directly so a missing wrapper download cannot go online.
	const properties = await fs.readFile(
		path.join(androidDirectory, "gradle/wrapper/gradle-wrapper.properties"),
		"utf8",
	);
	const property = (name) =>
		properties.match(new RegExp(`^${name}=(.+)$`, "mu"))?.[1].trim();
	const url = property("distributionUrl")?.replaceAll("\\:", ":");
	if (
		!url ||
		property("distributionBase") !== "GRADLE_USER_HOME" ||
		property("distributionPath") !== "wrapper/dists"
	)
		throw new Error(
			"Unsupported offline Gradle wrapper configuration; use a local GRADLE_USER_HOME distribution.",
		);
	const archive = path.basename(new URL(url).pathname, ".zip");
	const distribution = archive.replace(/-(?:bin|all)$/u, "");
	const urlHash = BigInt(
		`0x${createHash("md5").update(url).digest("hex")}`,
	).toString(36);
	const home =
		process.env.GRADLE_USER_HOME || path.join(os.homedir(), ".gradle");
	const executable = path.join(
		home,
		"wrapper/dists",
		archive,
		urlHash,
		distribution,
		"bin",
		process.platform === "win32" ? "gradle.bat" : "gradle",
	);
	try {
		await fs.access(executable);
	} catch (error) {
		throw new Error(
			"Local Gradle distribution is unavailable. Run pnpm licenses:update to prepare the Gradle cache.",
			{ cause: error },
		);
	}
	return executable;
}

async function collectAndroidRuntimeArtifacts(canonicalApacheFile) {
	const androidDirectory = path.join(projectRoot, "android");
	const gradleWrapper = await licenseGradleExecutable(androidDirectory);
	const executable =
		process.platform === "win32"
			? (process.env.ComSpec ?? "cmd.exe")
			: gradleWrapper;
	const gradleArguments = [
		"--init-script",
		"../scripts/helpers/android_runtime_artifacts.init.gradle",
		"thirdPartyRuntimeArtifactReport",
		"-PlicenseAuditStrict",
		"--console=plain",
		"--quiet",
		"--no-configuration-cache",
		...(mode === "update" ? [] : ["--offline"]),
	];
	const argumentsForProcess =
		process.platform === "win32"
			? ["/d", "/s", "/c", `""${gradleWrapper}" ${gradleArguments.join(" ")}"`]
			: gradleArguments;
	const { stdout } = await execFileAsync(executable, argumentsForProcess, {
		cwd: androidDirectory,
		maxBuffer: 32 * 1024 * 1024,
		windowsHide: true,
		windowsVerbatimArguments: process.platform === "win32",
	});

	const artifacts = new Map();
	for (const line of stdout.split(/\r?\n/u)) {
		const prefix = "THIRD_PARTY_ANDROID_ARTIFACT\t";
		if (!line.startsWith(prefix)) continue;
		const report = JSON.parse(line.slice(prefix.length));
		artifacts.set(report.coordinate, report);
	}
	if (artifacts.size === 0) {
		throw new Error("Gradle reported no Android release-runtime artifacts");
	}
	const approved = await resolveMavenLicenses(
		[...artifacts.values()],
		readPomLicenseMetadata,
	);

	// Android's Apache license must not depend on whether the current npm
	// runtime graph happens to contain an Apache-licensed package. The official
	// ASF text is checked into scripts/license-texts with verified provenance.
	const ionicMit = await readCanonicalPackageLicenseNotices(
		"@capacitor/filesystem",
		"MIT",
	);
	const licenseProblems = [];

	const resolved = await Promise.all(
		approved.map(async (report) => {
			const { metadata, license, licenseIdentifiers } = report;
			const embeddedNotices = formatEmbeddedAndroidNotices(
				report.notices ?? [],
			);
			const embeddedLegalFiles = (report.notices ?? [])
				.map(({ path: entryPath, text }) => ({
					name: `embedded ${entryPath}`,
					kind: legalFileKind(entryPath),
					text,
				}))
				.filter(({ kind }) => kind !== undefined);
			let licenseAudit;

			try {
				licenseAudit = auditLicenseFiles({
					matchers: referenceLicenseMatchers,
					key: report.coordinate,
					metadataLicense: license,
					declaredIdentifiers: new Set(licenseIdentifiers),
					files: embeddedLegalFiles.map((file) => ({
						...file,
						name: file.name.replace(/^embedded /u, ""),
					})),
					approvedLicenses: approvedMavenLicenseIdentifiers,
					maven: true,
				});
			} catch (error) {
				licenseProblems.push(error.message);
			}
			// On an approved conflict, preserve the actual texts instead of adding
			// a substitute for the license claimed only by the POM.
			const licenseNotices = licenseAudit?.licenseConflict
				? renderPackageLegalFiles(
						embeddedLegalFiles.filter(({ kind }) => kind === "license"),
					)
				: licenseIdentifiers
						.map((identifier) => {
							if (identifier === "Apache-2.0")
								return renderPackageLegalFiles(
									selectApache20LicenseFiles(
										embeddedLegalFiles,
										canonicalApacheFile,
									),
								);
							const matchingFiles = embeddedLegalFiles.filter(
								({ kind, text }) =>
									kind === "license" && matchesLicense(text, identifier),
							);
							if (matchingFiles.length)
								return renderPackageLegalFiles(matchingFiles);
							// This fallback belongs to this exact library, not arbitrary MIT packages.
							if (
								identifier === "MIT" &&
								report.coordinate.startsWith(
									"io.ionic.libs:ionfilesystem-android:",
								)
							)
								return ionicMit;
							licenseProblems.push(
								`${report.coordinate} has no embedded ${identifier} license text`,
							);
							return "";
						})
						.join("\n\n");
			return {
				coordinate: report.coordinate,
				license,
				licenseConflict: licenseAudit?.licenseConflict,
				pomUrl: metadata.pomUrl,
				pomLicenses: metadata.licenses,
				contacts: metadata.contacts,
				licenseNotices,
				embeddedNotices,
				embeddedNoticeFiles: report.notices ?? [],
			};
		}),
	);
	requireNoLicenseProblems(licenseProblems);
	return resolved.sort((left, right) =>
		left.coordinate.localeCompare(right.coordinate, "en"),
	);
}

function requireNonEmptyString(value, description) {
	if (typeof value !== "string" || value.trim().length === 0) {
		throw new Error(`${description} is missing or empty`);
	}
}

function validateCollectedRuntimeData(npmPackages, androidArtifacts) {
	const npmKeys = new Set();
	for (const packageInfo of npmPackages) {
		requireNonEmptyString(packageInfo.name, `${packageInfo.key} name`);
		requireNonEmptyString(packageInfo.version, `${packageInfo.key} version`);
		requireNonEmptyString(packageInfo.license, `${packageInfo.key} license`);
		if (npmKeys.has(packageInfo.key)) {
			throw new Error(`Duplicate npm runtime package: ${packageInfo.key}`);
		}
		npmKeys.add(packageInfo.key);
		const licenseFiles = packageInfo.legalFiles.filter(
			({ kind }) => kind === "license",
		);
		if (licenseFiles.length === 0) {
			throw new Error(`${packageInfo.key} has no collected license text`);
		}
		for (const file of packageInfo.legalFiles) {
			requireNonEmptyString(
				file.text,
				`${packageInfo.key} legal file ${file.name}`,
			);
		}
	}

	const androidCoordinates = new Set();
	for (const artifact of androidArtifacts) {
		requireNonEmptyString(artifact.coordinate, "Android artifact coordinate");
		const coordinateParts = artifact.coordinate.split(":");
		if (
			coordinateParts.length !== 3 ||
			coordinateParts.some((part) => part.trim().length === 0)
		) {
			throw new Error(
				`Invalid Android artifact coordinate: ${artifact.coordinate}`,
			);
		}
		requireNonEmptyString(artifact.license, `${artifact.coordinate} license`);
		requireNonEmptyString(
			artifact.licenseNotices,
			`${artifact.coordinate} license text`,
		);
		if (androidCoordinates.has(artifact.coordinate)) {
			throw new Error(
				`Duplicate Android runtime artifact: ${artifact.coordinate}`,
			);
		}
		androidCoordinates.add(artifact.coordinate);
		for (const notice of artifact.embeddedNoticeFiles) {
			requireNonEmptyString(
				notice.text,
				`${artifact.coordinate} embedded legal file ${notice.path}`,
			);
		}
	}
}

function assertExactCoverage(description, expected, actual) {
	const expectedSorted = [...expected].sort((left, right) =>
		left.localeCompare(right, "en"),
	);
	const actualSorted = [...actual].sort((left, right) =>
		left.localeCompare(right, "en"),
	);
	if (JSON.stringify(expectedSorted) !== JSON.stringify(actualSorted)) {
		throw new Error(
			`${description} coverage mismatch: discovered=${expectedSorted.length}, rendered=${actualSorted.length}`,
		);
	}
}

function validateRenderedDocument(
	document,
	npmPackages,
	androidArtifacts,
	audit,
) {
	const npmCount = document.match(/^npm runtime packages: (\d+)$/mu)?.[1];
	const androidCount = document.match(
		/^Android runtime artifacts: (\d+)$/mu,
	)?.[1];
	if (Number(npmCount) !== npmPackages.length) {
		throw new Error(
			`npm runtime package count mismatch: declared=${npmCount ?? "missing"}, discovered=${npmPackages.length}`,
		);
	}
	if (Number(androidCount) !== androidArtifacts.length) {
		throw new Error(
			`Android runtime artifact count mismatch: declared=${androidCount ?? "missing"}, discovered=${androidArtifacts.length}`,
		);
	}

	const npmKeys = npmPackages.map(({ key }) => key);
	const androidCoordinates = androidArtifacts.map(
		({ coordinate }) => coordinate,
	);
	const npmNoticeRecords = npmPackages.flatMap((packageInfo) =>
		packageInfo.legalFiles
			.filter(({ kind }) => kind === "notice")
			.map(({ name, text }) => noticeRecordId(packageInfo.key, name, text)),
	);
	const androidNoticeRecords = androidArtifacts.flatMap((artifact) =>
		artifact.embeddedNoticeFiles.map(({ path: filePath, text }) =>
			noticeRecordId(artifact.coordinate, filePath, text),
		),
	);

	assertExactCoverage("npm package index", npmKeys, audit.npmIndexKeys);
	assertExactCoverage("npm license text", npmKeys, audit.npmLicenseKeys);
	assertExactCoverage("npm NOTICE file", npmNoticeRecords, audit.npmNotices);
	assertExactCoverage(
		"Android artifact index",
		androidCoordinates,
		audit.androidIndexCoordinates,
	);
	assertExactCoverage(
		"Android license text",
		androidCoordinates,
		audit.androidLicenseCoordinates,
	);
	assertExactCoverage(
		"Android embedded legal file",
		androidNoticeRecords,
		audit.androidNotices,
	);
}

function renderDocument(npmPackages, androidArtifacts) {
	const audit = {
		npmIndexKeys: [],
		npmLicenseKeys: [],
		npmNotices: [],
		androidIndexCoordinates: [],
		androidLicenseCoordinates: [],
		androidNotices: [],
	};
	const noticeGroups = new Map();
	for (const packageInfo of npmPackages) {
		const groupKey = normalizeLegalTextForComparison(packageInfo.notices);
		const group = noticeGroups.get(groupKey) ?? [];
		group.push(packageInfo);
		noticeGroups.set(groupKey, group);
	}

	const lines = [
		"THIRD-PARTY SOFTWARE NOTICES",
		"================================",
		"",
		"This file is generated by scripts/generate_third_party_licenses.mjs.",
		"Do not edit it manually.",
		"",
		...licenseScopeLines,
		"",
		"Each component remains subject to its own applicable license terms. The",
		"licenses and notices listed in this file apply only to the respective",
		"third-party components and do not alter, replace, or limit the",
		"AGPL-3.0-only license terms applicable to this application's own code.",
		"",
		`npm runtime packages: ${npmPackages.length}`,
		`Android runtime artifacts: ${androidArtifacts.length}`,
		"",
		"NPM RUNTIME PACKAGE INDEX",
		"-------------------------",
	];

	for (const packageInfo of npmPackages) {
		if (packageInfo.licenseConflict) {
			lines.push(
				`${packageInfo.key} — package metadata: ${packageInfo.license}; included license text: ${packageInfo.licenseConflict.includedLicense} (conflict)`,
			);
		} else {
			lines.push(`${packageInfo.key} — ${packageInfo.license}`);
		}
		if (packageInfo.licenseFileFallback) {
			lines.push(
				`  License file fallback: ${packageInfo.licenseFileFallback.sourceKey}`,
			);
		}
		if (packageInfo.homepage) lines.push(`  Homepage: ${packageInfo.homepage}`);
		lines.push(
			...compactContactLines(packageInfo.contacts).map((line) => `  ${line}`),
		);
		if (packageInfo.repository) {
			lines.push(`  Repository: ${packageInfo.repository}`);
		}
		audit.npmIndexKeys.push(packageInfo.key);
	}

	const npmPackagesWithNotices = npmPackages.filter(
		(packageInfo) => packageInfo.noticeFiles.length > 0,
	);
	lines.push("", "NPM NOTICE FILES", "----------------");
	if (npmPackagesWithNotices.length === 0) {
		lines.push(
			"",
			"No NOTICE, NOTICE.txt, or NOTICE-* file is included in the installed npm runtime packages.",
		);
	} else {
		for (const packageInfo of npmPackagesWithNotices) {
			lines.push(`${packageInfo.key} — ${packageInfo.noticeFiles.join(", ")}`);
		}
	}

	lines.push(
		"",
		"ANDROID RELEASE-RUNTIME ARTIFACT INDEX",
		"--------------------------------------",
		"",
		...mavenPomExplanationLines,
		"",
	);
	for (const artifact of androidArtifacts) {
		lines.push(`${artifact.coordinate} — ${artifact.license}`);
		lines.push(`  Maven POM: ${artifact.pomUrl}`);
		lines.push(
			...compactContactLines(artifact.contacts).map((line) => `  ${line}`),
		);
		for (const { name, url } of artifact.pomLicenses) {
			lines.push(
				`  Declared: ${name ?? "unnamed license"}${url ? ` (${url})` : ""}`,
			);
		}
		if (artifact.licenseConflict)
			lines.push(`  Warning: ${artifact.licenseConflict.explanation}`);
		audit.androidIndexCoordinates.push(artifact.coordinate);
	}

	lines.push("", "", "LICENSE AND NOTICE TEXTS", "------------------------");
	const groups = [...noticeGroups.entries()].sort((left, right) =>
		left[1][0].key.localeCompare(right[1][0].key, "en"),
	);
	for (const [notices, packages] of groups) {
		const metadataLicenses = [
			...new Set(packages.map((entry) => entry.license)),
		].join(", ");
		const includedLicenses = [
			...new Set(packages.flatMap((entry) => entry.includedLicenses)),
		].join(", ");
		const conflicts = packages
			.map((entry) => entry.licenseConflict)
			.filter(Boolean);
		const licenseFileFallbacks = packages
			.map((entry) => entry.licenseFileFallback)
			.filter(Boolean);
		lines.push(
			"",
			"===============================================================================",
			`Components: ${packages.map((entry) => entry.key).join(", ")}`,
			...(conflicts.length > 0
				? [
						`Package metadata license: ${metadataLicenses}`,
						`Included license text: ${includedLicenses}`,
						...conflicts.map((conflict) => `Warning: ${conflict.explanation}`),
					]
				: [`Declared license: ${metadataLicenses}`]),
			...licenseFileFallbacks.map(
				(fallback) =>
					`License file fallback: ${fallback.sourceKey}. ${fallback.explanation}`,
			),
			"===============================================================================",
			"",
			renderNormalizedLegalText(notices),
		);
		for (const packageInfo of packages) {
			audit.npmLicenseKeys.push(packageInfo.key);
			for (const file of packageInfo.legalFiles) {
				if (file.kind !== "notice") continue;
				audit.npmNotices.push(
					noticeRecordId(packageInfo.key, file.name, file.text),
				);
			}
		}
	}

	lines.push("", "", "ANDROID LICENSE TEXTS", "---------------------");
	const androidLicenseGroups = Map.groupBy(androidArtifacts, (artifact) =>
		JSON.stringify([
			artifact.license,
			normalizeLegalTextForComparison(artifact.licenseNotices),
		]),
	);
	for (const [groupKey, artifacts] of [...androidLicenseGroups.entries()].sort(
		([left], [right]) => left.localeCompare(right, "en"),
	)) {
		const [license, licenseNotices] = JSON.parse(groupKey);
		lines.push(
			"",
			"===============================================================================",
			`Components: ${artifacts.map((entry) => entry.coordinate).join(", ")}`,
			`Declared license: ${license}`,
			...artifacts
				.filter((artifact) => artifact.licenseConflict)
				.map(
					(artifact) =>
						`Warning: ${artifact.coordinate}: ${artifact.licenseConflict.explanation}`,
				),
			"===============================================================================",
			"",
			renderNormalizedLegalText(licenseNotices),
		);
		audit.androidLicenseCoordinates.push(
			...artifacts.map(({ coordinate }) => coordinate),
		);
	}

	const embeddedAndroidNotices = androidArtifacts.filter(
		(artifact) => artifact.embeddedNotices,
	);
	lines.push(
		"",
		"ANDROID EMBEDDED NOTICE TEXTS",
		"-----------------------------",
	);
	if (embeddedAndroidNotices.length === 0) {
		lines.push(
			"",
			"No LICENSE, NOTICE, COPYING, or LICENCE file is embedded in the resolved archives.",
		);
	} else {
		for (const artifact of embeddedAndroidNotices) {
			lines.push(
				"",
				`Component: ${artifact.coordinate}`,
				ensureTrailingLineBreak(artifact.embeddedNotices),
			);
			for (const notice of artifact.embeddedNoticeFiles) {
				audit.androidNotices.push(
					noticeRecordId(artifact.coordinate, notice.path, notice.text),
				);
			}
		}
	}

	const document = convertToAndroidLineEndings(`${lines.join("\n")}\n`);
	return { document, audit };
}

const mavenPomStore = createMavenPomStore(
	path.join(projectRoot, "scripts/license-metadata/maven"),
	{ update: mode === "update" },
);
const canonicalApacheFile = await readCanonicalLicenseText("Apache-2.0");
const collectionResults = await Promise.allSettled([
	collectNpmRuntimePackages(canonicalApacheFile),
	collectAndroidRuntimeArtifacts(canonicalApacheFile),
]);
requireNoLicenseProblems(
	collectionResults.flatMap((result) =>
		result.status === "rejected" ? [result.reason.message] : [],
	),
);
const [npmPackages, androidArtifacts] = collectionResults.map(
	(result) => result.value,
);
validateCollectedRuntimeData(npmPackages, androidArtifacts);
const { document, audit } = renderDocument(npmPackages, androidArtifacts);
validateRenderedDocument(document, npmPackages, androidArtifacts, audit);
const html = renderHtmlDocument(npmPackages, androidArtifacts);
for (const component of [...npmPackages, ...androidArtifacts]) {
	const key = component.key ?? component.coordinate;
	const marker = `<details data-component="${escapeHtml(key)}">`;
	if (html.split(marker).length !== 2)
		throw new Error(`HTML component coverage mismatch: ${key}`);
	const section = html.split(marker)[1].split("</details>")[0];
	const texts = component.legalFiles?.map(({ text }) => text) ?? [
		component.licenseNotices,
		...component.embeddedNoticeFiles.map(({ text }) => text),
	];
	for (const text of texts) {
		if (!section.includes(`<pre>${escapeHtml(text)}</pre>`))
			throw new Error(`HTML legal text missing: ${key}`);
	}
}

if (mode === "update") {
	const { total, updated } = await mavenPomStore.commit();
	console.log(
		`update: ${total} Maven POMs verified, ${updated} updated; license output files were not changed`,
	);
} else
	for (const [filePath, renderedContent] of [
		[outputPath, document],
		[path.join(projectRoot, "THIRD_PARTY_LICENSES.html"), html],
	]) {
		// Normalize both outputs, including embedded third-party texts, before checking or writing.
		const content = convertToAndroidLineEndings(renderedContent);
		if (mode === "check") {
			let existing;
			try {
				existing = await fs.readFile(filePath, "utf8");
			} catch {
				throw new Error(
					`${path.basename(filePath)} is missing; run pnpm run licenses:generate`,
				);
			}
			if (existing !== content) {
				throw new Error(
					`${path.basename(filePath)} does not match the runtime dependencies (entries may be missing, superfluous, or outdated); run pnpm run licenses:generate`,
				);
			}
		} else {
			await fs.writeFile(filePath, content, "utf8");
		}
	}

console.log(
	`${mode}: ${npmPackages.length} npm packages, ${androidArtifacts.length} Android artifacts`,
);
