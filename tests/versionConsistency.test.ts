import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildNumber, packageManager } from "../package.json";

const documentationFiles = [
	"README.md",
	"docs/CONTRIBUTING.md",
	"docs/de/entwicklerhandbuch.md",
	"docs/en/developer-guide.md",
];

const pnpmVersion = packageManager.match(/^pnpm@(\d+\.\d+\.\d+)$/u)?.[1];

describe("Versionskonsistenz", () => {
	it("BuildNumber: package.json stimmt mit Androids versionCode überein", () => {
		const gradle = readFileSync("android/app/build.gradle", "utf8");
		const versionCodes = [
			...gradle.matchAll(
				/^[\t ]*versionCode[\t ]+(\d+)[\t ]*(?:\/\/[^\r\n]*)?\r?$/gmu,
			),
		];
		expect(
			versionCodes,
			"android/app/build.gradle muss genau einen numerischen versionCode enthalten",
		).toHaveLength(1);
		expect(
			Number(versionCodes[0]?.[1]),
			`Androids versionCode muss package.json buildNumber (${buildNumber}) entsprechen`,
		).toBe(buildNumber);
	});

	it("pnpm-Version: package.json enthält eine lesbare Versionsangabe", () => {
		expect(
			pnpmVersion,
			"package.json packageManager muss pnpm@<Major.Minor.Patch> enthalten",
		).toBeDefined();
	});

	it.each(documentationFiles)(
		"pnpm-Version: %s stimmt mit package.json überein",
		(file) => {
			if (pnpmVersion === undefined)
				throw new Error("package.json enthält keine lesbare pnpm-Version");
			const versions = [
				...readFileSync(file, "utf8").matchAll(/\bpnpm[\t ]+`([^`\r\n]+)`/gu),
			].map((match) => match[1]);
			expect(
				versions,
				`${file} muss genau eine pnpm-Versionsangabe enthalten und mit package.json übereinstimmen`,
			).toEqual([pnpmVersion]);
		},
	);

	it("Node.js: Dokumentation und Pages-Workflow nennen dieselben Versionsanforderungen", () => {
		const requirements = documentationFiles.map((file) => ({
			file,
			versions: readDocumentedNodeVersions(readFileSync(file, "utf8"), file),
		}));
		const workflowFile = ".github/workflows/privacy-pages.yml";
		const workflowVersions = [
			...readFileSync(workflowFile, "utf8").matchAll(
				/^[\t ]*node-version:[\t ]*(['"])([^'"\r\n]+)\1[\t ]*\r?$/gmu,
			),
		].map((match) => match[2]);
		requirements.push({ file: workflowFile, versions: workflowVersions });
		expectConsistentNodeRequirements(requirements);
	});
});

type NodeRequirements = { file: string; versions: string[] };

function readDocumentedNodeVersions(text: string, file: string): string[] {
	const groups = [
		...text.matchAll(
			/\bNode\.js\s+(`[^`\r\n]+`(?:\s*(?:(?:,|\/|\|\||oder\b|or\b|und\b|and\b)\s*)+`[^`\r\n]+`)*)/gu,
		),
	];
	const versions = groups.flatMap((group) =>
		[...group[1].matchAll(/`([^`]+)`/gu)].map((match) => match[1]),
	);
	expect(
		versions.length,
		`${file} muss Node.js-Versionsanforderungen enthalten`,
	).toBeGreaterThan(0);
	return versions;
}

function expectConsistentNodeRequirements(
	requirements: NodeRequirements[],
): void {
	for (const { file, versions } of requirements) {
		expect(
			versions.length,
			`${file} muss Node.js-Versionsanforderungen enthalten`,
		).toBeGreaterThan(0);
		for (const version of versions) {
			expect(
				version,
				`${file} enthält eine unlesbare Node.js-Versionsanforderung`,
			).toMatch(/^(?:\^|~|>=?|<=?|=)?\d+\.\d+\.\d+$/u);
		}
	}
	const details = JSON.stringify(requirements, null, 2);
	expect(
		new Set(requirements.map(({ versions }) => versions.length)).size,
		`Unterschiedliche Anzahl von Node.js-Versionsangaben in Dokumentation und Pages-Workflow:\n${details}`,
	).toBe(1);
	expect(
		new Set(
			requirements.map(({ versions }) => JSON.stringify([...versions].sort())),
		).size,
		`Inkonsistente Node.js-Versionsanforderungen in Dokumentation und Pages-Workflow:\n${details}`,
	).toBe(1);
}

describe("Erfassung und Vergleich von Node.js-Versionsangaben", () => {
	it.each(["oder", "or", "und", "and", ",", ", oder", "/", "||", "oder\n"])(
		"erfasst alle mit %s verbundenen Versionsangaben",
		(separator) => {
			expect(
				readDocumentedNodeVersions(
					`Node.js \`^26.13.0\` ${separator} \`^24.0.0\`. pnpm \`12.18.0\``,
					"test.md",
				),
			).toEqual(["^26.13.0", "^24.0.0"]);
		},
	);
	it("erfasst auch weitere Node.js-Versionsangaben auf anderen Zeilen", () => {
		expect(
			readDocumentedNodeVersions(
				"Node.js `^26.13.0`\nNode.js `^24.0.0`",
				"test.md",
			),
		).toEqual(["^26.13.0", "^24.0.0"]);
	});
	it("akzeptiert dieselben Angaben in unterschiedlicher Reihenfolge", () => {
		expectConsistentNodeRequirements([
			{ file: "a", versions: ["^26.13.0", "^24.0.0"] },
			{ file: "b", versions: ["^24.0.0", "^26.13.0"] },
		]);
	});
	it.each([
		["abweichende zweite Version", ["^26.13.0", "^22.0.0"]],
		["fehlende zweite Version", ["^26.13.0"]],
		["zusätzliche doppelte Version", ["^26.13.0", "^24.0.0", "^24.0.0"]],
		["unlesbare zweite Version", ["^26.13.0", "unbekannt"]],
		["fehlende Versionsangaben", []],
	])("weist %s zurück", (_name, versions) => {
		expect(() =>
			expectConsistentNodeRequirements([
				{ file: "a", versions: ["^26.13.0", "^24.0.0"] },
				{ file: "b", versions },
			]),
		).toThrow();
	});
	it("weist fehlende Angaben in der Dokumentation zurück", () => {
		expect(() =>
			readDocumentedNodeVersions("Node.js und pnpm", "test.md"),
		).toThrow();
	});
});
