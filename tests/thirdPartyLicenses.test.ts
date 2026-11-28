import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

const { gradleReport, gradleInvocation } = vi.hoisted(() => ({
	gradleReport: vi.fn<() => string>(),
	gradleInvocation: vi.fn<(args: unknown[]) => void>(),
}));
vi.mock("node:child_process", async () => {
	const { promisify } = await import("node:util");
	const execFile = vi.fn();
	Object.defineProperty(execFile, promisify.custom, {
		value: (...args: unknown[]) => {
			gradleInvocation(args);
			return Promise.resolve({ stdout: gradleReport(), stderr: "" });
		},
	});
	return { execFile };
});

const projectRoot = process.cwd();
const notices = readFileSync(
	path.join(projectRoot, "THIRD_PARTY_LICENSES.txt"),
	"utf8",
);
const packageMetadata = JSON.parse(
	readFileSync(path.join(projectRoot, "package.json"), "utf8"),
) as {
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
};

describe("Drittanbieter-Lizenzverzeichnis", () => {
	it.each([
		"emojibase-data",
		"workbox-core",
		"workbox-precaching",
		"workbox-routing",
		"workbox-strategies",
	])(
		"führt %s trotz Entwicklungsabhängigkeit mit vollständiger Lizenz in TXT und HTML auf",
		(dependency) => {
			expect(packageMetadata.dependencies?.[dependency]).toBeUndefined();
			let requiringPackageJson = path.join(projectRoot, "package.json");
			if (dependency === "emojibase-data") {
				expect(packageMetadata.devDependencies?.[dependency]).toBeDefined();
			} else {
				expect(packageMetadata.devDependencies?.[dependency]).toBeUndefined();
				expect(
					packageMetadata.devDependencies?.["vite-plugin-pwa"],
				).toBeDefined();
				const pluginPackageJson = createRequire(requiringPackageJson).resolve(
					"vite-plugin-pwa/package.json",
				);
				requiringPackageJson = createRequire(pluginPackageJson).resolve(
					"workbox-build/package.json",
				);
			}
			const directory = path.dirname(
				createRequire(requiringPackageJson).resolve(
					`${dependency}/package.json`,
				),
			);
			const metadata = JSON.parse(
				readFileSync(path.join(directory, "package.json"), "utf8"),
			) as { name: string; version: string; license: string };
			const key = `${metadata.name}@${metadata.version}`;
			const normalize = (text: string) => text.replace(/\s+/gu, " ").trim();
			const license = normalize(
				readFileSync(path.join(directory, "LICENSE"), "utf8"),
			);
			expect(notices).toContain(`${key} — ${metadata.license}`);
			const textBlock = [
				...notices.matchAll(
					/Components: ([^\n]+)\nDeclared license: [^\n]+\n=+\n([\s\S]*?)(?=\n={3,}\n|$)/gu,
				),
			].find((match) => match[1].split(", ").includes(key))?.[2];
			expect(textBlock, `Lizenztextabschnitt für ${key} in TXT`).toBeDefined();
			expect(normalize(textBlock ?? "")).toContain(license);

			const html = readFileSync(
				path.join(projectRoot, "THIRD_PARTY_LICENSES.html"),
				"utf8",
			);
			const htmlBlock = [
				...html.matchAll(
					/<details data-component="([^"]+)">([\s\S]*?)<\/details>/gu,
				),
			].find((match) => match[1] === key)?.[2];
			expect(htmlBlock, `Lizenztextabschnitt für ${key} in HTML`).toBeDefined();
			const decoded = (htmlBlock ?? "")
				.replaceAll("&quot;", '"')
				.replaceAll("&#39;", "'")
				.replaceAll("&lt;", "<")
				.replaceAll("&gt;", ">")
				.replaceAll("&amp;", "&");
			expect(decoded).toContain(`Declared license: ${metadata.license}`);
			expect(normalize(decoded)).toContain(license);
		},
	);

	it("verifiziert den lokal versionierten offiziellen Apache-2.0-Text", () => {
		const sources = JSON.parse(
			readFileSync(
				path.join(projectRoot, "scripts", "license-texts", "sources.json"),
				"utf8",
			),
		) as Record<string, { file: string; source: string; sha256: string }>;
		const apacheSource = sources["Apache-2.0"];
		const apacheText = readFileSync(
			path.join(projectRoot, "scripts", "license-texts", apacheSource.file),
			"utf8",
		);

		expect(apacheSource.source).toBe(
			"https://www.apache.org/licenses/LICENSE-2.0.txt",
		);
		expect(createHash("sha256").update(apacheText).digest("hex")).toBe(
			apacheSource.sha256,
		);
		expect(apacheText).toContain(
			"APPENDIX: How to apply the Apache License to your work.",
		);
	});

	it("enthält jede direkt verwendete npm-Produktionsabhängigkeit in installierter Version", () => {
		for (const dependency of Object.keys(packageMetadata.dependencies ?? {})) {
			const dependencyMetadata = JSON.parse(
				readFileSync(
					path.join(
						projectRoot,
						"node_modules",
						...dependency.split("/"),
						"package.json",
					),
					"utf8",
				),
			) as { name: string; version: string; license: string };

			expect(notices).toContain(
				`${dependencyMetadata.name}@${dependencyMetadata.version} — ${dependencyMetadata.license}`,
			);
		}
	});

	it("enthält die zentral versionierten Android-Produktionsabhängigkeiten", () => {
		const variables = readFileSync(
			path.join(projectRoot, "android", "variables.gradle"),
			"utf8",
		);
		const version = (variable: string): string => {
			const match = variables.match(
				new RegExp(`${variable}\\s*=\\s*'([^']+)'`, "u"),
			);
			if (!match) throw new Error(`Android-Version ${variable} fehlt.`);
			return match[1];
		};

		for (const [coordinate, variable] of [
			["androidx.appcompat:appcompat", "androidxAppCompatVersion"],
			[
				"androidx.coordinatorlayout:coordinatorlayout",
				"androidxCoordinatorLayoutVersion",
			],
			["androidx.core:core-splashscreen", "coreSplashScreenVersion"],
			["org.apache.cordova:framework", "cordovaAndroidVersion"],
		] as const) {
			expect(notices).toContain(`${coordinate}:${version(variable)}`);
		}
	});

	it("belegt jedes tatsächlich paketierte Android-Artefakt durch Maven-Metadaten", () => {
		const androidIndex = notices.match(
			/ANDROID RELEASE-RUNTIME ARTIFACT INDEX[\s\S]*?LICENSE AND NOTICE TEXTS/u,
		)?.[0];
		if (!androidIndex) throw new Error("Android-Artefaktindex fehlt.");
		const coordinates = [
			...androidIndex.matchAll(/^([^\s].+:.+:.+) — .+$/gmu),
		].map((match) => match[1]);

		expect(coordinates.length).toBeGreaterThan(0);
		expect(
			androidIndex.match(/^ {2}Maven POM: https:\/\/.+\.pom$/gmu),
		).toHaveLength(coordinates.length);
		for (const coordinate of coordinates) {
			expect(notices.slice(notices.indexOf("ANDROID LICENSE TEXTS"))).toContain(
				coordinate,
			);
		}
		expect(notices).toContain("ANDROID EMBEDDED NOTICE TEXTS");
	});

	it("enthält die vollständigen Lizenztexte und keine ungeprüften Einträge", () => {
		expect(notices).toContain("MIT License");
		expect(notices).toContain("Apache License");
		expect(notices).not.toMatch(/\b(?:UNKNOWN|UNREVIEWED)\b/u);
		expect(notices).not.toContain("reviewed fallback");
	});

	it("gruppiert inhaltlich gleiche Lizenztexte unabhängig vom Rand-Whitespace", () => {
		const components = [
			"app",
			"device",
			"haptics",
			"preferences",
			"screen-orientation",
			"share",
		].map((name) => {
			const metadata = JSON.parse(
				readFileSync(
					path.join(
						projectRoot,
						"node_modules",
						"@capacitor",
						name,
						"package.json",
					),
					"utf8",
				),
			) as { version: string };
			return `@capacitor/${name}@${metadata.version}`;
		});
		expect(notices).toContain(`Components: ${components.join(", ")}`);
	});

	it("trennt die beiden Lizenztextabschnitte durch eine zusätzliche Leerzeile", () => {
		expect(notices).toContain("\n\n\nLICENSE AND NOTICE TEXTS\n");
		expect(notices).toContain("\n\n\nANDROID LICENSE TEXTS\n");
	});

	it("verwendet durchgehend Android-/Unix-Zeilenumbrüche", () => {
		expect(notices).not.toContain("\r");
		expect(notices.endsWith("\n")).toBe(true);
	});
});

describe("Lizenzgenerator: falsche Lizenzdaten", () => {
	const originalArgv = process.argv;
	const mit = readFileSync(
		path.join(projectRoot, "scripts/license-texts/MIT.txt"),
		"utf8",
	);
	const bsd4 = readFileSync(
		path.join(projectRoot, "scripts/license-texts/BSD-4-Clause.txt"),
		"utf8",
	);
	const coordinate = "regression:library:1.0.0";
	const validPom = "<licenses><license><name>MIT</name></license></licenses>";
	function storagePath(file: Parameters<typeof fs.readFile>[0]): string {
		if (typeof file === "string") return file.replaceAll("\\", "/");
		if (file instanceof URL) return file.pathname;
		if (Buffer.isBuffer(file))
			return file.toString("utf8").replaceAll("\\", "/");
		return "";
	}
	function currentReadFile() {
		const read = vi.mocked(fs.readFile).getMockImplementation();
		if (!read) throw new Error("Generator read mock is not initialized");
		return read;
	}

	afterEach(() => {
		process.argv = originalArgv;
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
	});

	function prepareGenerator(
		pom = validPom,
		licenseText = mit,
		mode = "generate",
	) {
		vi.resetModules();
		process.argv = ["node", "generator", mode];
		vi.spyOn(fs, "access").mockResolvedValue(undefined);
		gradleReport.mockReset();
		gradleInvocation.mockClear();
		gradleReport.mockReturnValue(
			`THIRD_PARTY_ANDROID_ARTIFACT\t${JSON.stringify({
				coordinate,
				notices: [{ path: "LICENSE", text: licenseText }],
			})}`,
		);
		const pomFile = "regression/library/1.0.0/library-1.0.0.pom";
		const body = pom
			.replace(/^<project\s*\/>$/u, "")
			.replace(/^<project>/u, "")
			.replace(/<\/project>$/u, "");
		const completePom = `<project><modelVersion>4.0.0</modelVersion><groupId>regression</groupId><artifactId>library</artifactId><version>1.0.0</version>${body}</project>`;
		const manifest = JSON.stringify({
			formatVersion: 1,
			artifacts: {
				[coordinate]: {
					file: pomFile,
					source: `https://repo.maven.apache.org/maven2/${pomFile}`,
					sha256: createHash("sha256").update(completePom).digest("hex"),
				},
			},
		});
		const read = fs.readFile.bind(fs);
		vi.spyOn(fs, "readFile").mockImplementation((file, ...args) => {
			const name = storagePath(file).split(
				"/scripts/license-metadata/maven/",
			)[1];
			if (name !== undefined) {
				if (mode === "update")
					return Promise.reject(
						Object.assign(new Error("ENOENT"), { code: "ENOENT" }),
					);
				const content =
					name === "manifest.json"
						? manifest
						: name === pomFile
							? completePom
							: undefined;
				if (content === undefined) throw new Error(`Missing test POM: ${name}`);
				return Promise.resolve(
					args[0] === "utf8" ? content : Buffer.from(content),
				);
			}
			return read(file, ...args);
		});
		vi.stubGlobal(
			"fetch",
			vi.fn(() => {
				if (mode !== "update")
					throw new Error("Offline generator must not fetch");
				return Promise.resolve(new Response(completePom));
			}),
		);
		vi.spyOn(console, "log").mockImplementation(() => {});
		const writes = vi.spyOn(fs, "writeFile").mockResolvedValue(undefined);
		// A variable specifier keeps this CLI-only JS module outside the TS program.
		const generatorSpecifier = "../scripts/generate_third_party_licenses.mjs";
		return { writes, run: () => import(generatorSpecifier) };
	}

	it("akzeptiert als Gegenprobe vollständige, freigegebene Daten", async () => {
		const { writes, run } = prepareGenerator();
		await run();
		expect(fetch).not.toHaveBeenCalled();
		expect(JSON.stringify(gradleInvocation.mock.calls)).toContain("--offline");
		expect(writes).toHaveBeenCalledTimes(2);
		expect(
			writes.mock.calls.map(([file]) => path.basename(storagePath(file))),
		).toEqual(["THIRD_PARTY_LICENSES.txt", "THIRD_PARTY_LICENSES.html"]);
		const [, text] = writes.mock.calls[0];
		const [, html] = writes.mock.calls[1];
		if (typeof text !== "string" || typeof html !== "string")
			throw new Error("Die Lizenzübersichten müssen als Text erzeugt werden.");
		const scope = html.match(/<p>(This document lists[^<]+)<\/p>/u)?.[1];
		expect(scope).toContain("progressive web app (PWA)");
		expect(text.replace(/\s+/gu, " ")).toContain(scope);
		const pom = html.match(
			/<h2>Android runtime artifacts \(\d+\)<\/h2>\s*<p>([^<]+)<\/p>/u,
		)?.[1];
		expect(pom).toContain("Maven Project Object Model (POM)");
		const androidIndex = text.split(
			"ANDROID RELEASE-RUNTIME ARTIFACT INDEX",
		)[1];
		expect(androidIndex).toBeDefined();
		expect(
			androidIndex.replace(/^\s*-+\s*/u, "").replace(/\s+/gu, " "),
		).toMatch(/^A Maven Project Object Model \(POM\)/u);
		expect(androidIndex.replace(/\s+/gu, " ")).toContain(pom);
	});

	it.each([
		["fehlende POM-Lizenz", "<project/>", "missing POM license declaration"],
		[
			"nicht freigegebene POM-Lizenz",
			"<licenses><license><name>GPL-3.0-only</name></license></licenses>",
			"GPL-3.0-only",
		],
		[
			"widersprüchliche POM-Angaben",
			"<licenses><license><name>MIT</name><url>https://opensource.org/license/isc</url></license></licenses>",
			"unapproved or unknown POM license declarations",
		],
		[
			"zusätzliche unbekannte POM-Lizenz",
			"<licenses><license><name>MIT</name></license><license><name>Unknown License</name></license></licenses>",
			"Unknown License",
		],
	])(
		"weist %s zurück und schreibt keine Ausgaben",
		async (_name, pom, expected) => {
			const { writes, run } = prepareGenerator(pom);
			await expect(run()).rejects.toThrow(expected);
			expect(writes).not.toHaveBeenCalled();
		},
	);

	it.each([
		[
			"abgeschnittener Lizenztext",
			mit.slice(0, mit.indexOf("Permission is hereby granted")),
		],
		[
			"zusätzliche Bedingung",
			`${mit}\nCommercial use requires written approval.`,
		],
		[
			"geänderte Lizenzbedingung",
			mit.replace("without restriction", "for noncommercial use only"),
		],
		["widersprechende SPDX-Kennung", `SPDX-License-Identifier: ISC\n${mit}`],
	])(
		"weist %s im Artefakt zurück, obwohl die POM MIT angibt",
		async (_name, text) => {
			const { writes, run } = prepareGenerator(validPom, text);
			await expect(run()).rejects.toThrow(
				`${coordinate}: LICENSE: license text could not be identified`,
			);
			expect(writes).not.toHaveBeenCalled();
		},
	);

	it("weist eine eindeutig erkannte, aber nicht freigegebene BSD-4-Clause zurück", async () => {
		const { writes, run } = prepareGenerator(validPom, bsd4);
		await expect(run()).rejects.toThrow(
			`${coordinate}: LICENSE: unapproved license text: BSD-4-Clause`,
		);
		expect(writes).not.toHaveBeenCalled();
	});

	it.each(["", "GPL-3.0-only", "MIT OR Unknown-License"])(
		"weist falsche npm-Metadaten %j zurück",
		async (license) => {
			const { writes, run } = prepareGenerator();
			const read = currentReadFile();
			vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
				const content = await read(file, ...args);
				if (storagePath(file).endsWith("/synapse/package.json")) {
					const metadata = JSON.parse(String(content)) as { license: string };
					metadata.license = license;
					return JSON.stringify(metadata);
				}
				return content;
			});
			await expect(run()).rejects.toThrow(
				license
					? `uses an unreviewed license expression: ${license}`
					: "has no declared license",
			);
			expect(writes).not.toHaveBeenCalled();
		},
	);

	it("weist geänderte Referenzbytes vor Gradle und Netzwerkzugriff zurück", async () => {
		const { writes, run } = prepareGenerator();
		const read = currentReadFile();
		vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
			if (storagePath(file).endsWith("/license-texts/ISC.txt"))
				return Buffer.from("changed license");
			return read(file, ...args);
		});
		await expect(run()).rejects.toThrow("ISC reference SHA-256 mismatch");
		expect(gradleReport).not.toHaveBeenCalled();
		expect(fetch).not.toHaveBeenCalled();
		expect(writes).not.toHaveBeenCalled();
	});

	it.each(["generate", "check"])(
		"%s bricht bei fehlenden lokalen POMs ohne Netzwerkzugriff ab",
		async (mode) => {
			const { writes, run } = prepareGenerator(validPom, mit, mode);
			const read = currentReadFile();
			vi.spyOn(fs, "readFile").mockImplementation((file, ...args) => {
				if (storagePath(file).endsWith("/license-metadata/maven/manifest.json"))
					return Promise.reject(new Error("ENOENT"));
				return read(file, ...args);
			});
			await expect(run()).rejects.toThrow("pnpm licenses:update");
			expect(JSON.stringify(gradleInvocation.mock.calls)).toContain(
				"--offline",
			);
			expect(fetch).not.toHaveBeenCalled();
			expect(writes).not.toHaveBeenCalled();
		},
	);

	it("weist lokal manipulierte POM-Bytes ohne Download oder Ausgabeschreiben zurück", async () => {
		const { writes, run } = prepareGenerator();
		const read = currentReadFile();
		vi.spyOn(fs, "readFile").mockImplementation((file, ...args) => {
			if (storagePath(file).endsWith("/library-1.0.0.pom"))
				return Promise.resolve(Buffer.from("tampered"));
			return read(file, ...args);
		});
		await expect(run()).rejects.toThrow("local Maven POM SHA-256 mismatch");
		expect(fetch).not.toHaveBeenCalled();
		expect(writes).not.toHaveBeenCalled();
	});

	it("update lädt POMs und schreibt nur Metadaten, keine Lizenzübersichten", async () => {
		const { writes, run } = prepareGenerator(validPom, mit, "update");
		vi.spyOn(fs, "mkdir").mockResolvedValue(undefined);
		vi.spyOn(fs, "rename").mockResolvedValue(undefined);
		await run();
		expect(console.log).toHaveBeenCalledWith(
			"update: 1 Maven POMs verified, 1 updated; license output files were not changed",
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(JSON.stringify(gradleInvocation.mock.calls)).not.toContain(
			"--offline",
		);
		expect(
			writes.mock.calls.map(([file]) => path.basename(storagePath(file))),
		).toEqual(["library-1.0.0.pom.tmp", "manifest.json.tmp"]);
	});

	it("update schreibt bei ungültiger POM-Lizenz auch keine Metadaten", async () => {
		const { writes, run } = prepareGenerator("<project/>", mit, "update");
		await expect(run()).rejects.toThrow("missing POM license declaration");
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(writes).not.toHaveBeenCalled();
	});

	it("lädt auch bei fehlender Gradle-Distribution nicht automatisch herunter", async () => {
		const { writes, run } = prepareGenerator();
		vi.mocked(fs.access).mockRejectedValue(new Error("ENOENT"));
		await expect(run()).rejects.toThrow(
			"Run pnpm licenses:update to prepare the Gradle cache",
		);
		expect(gradleReport).not.toHaveBeenCalled();
		expect(fetch).not.toHaveBeenCalled();
		expect(writes).not.toHaveBeenCalled();
	});

	it.each(["generate", "update"])(
		"%s lässt eine auskommentierte Apache-Angabe keine aktive GPL-Angabe verdecken",
		async (mode) => {
			const pom =
				"<!-- <licenses><license><name>Apache-2.0</name></license></licenses> --><licenses><license><name>GPL-3.0-only</name></license></licenses>";
			const { writes, run } = prepareGenerator(pom, mit, mode);
			await expect(run()).rejects.toThrow("GPL-3.0-only");
			expect(writes).not.toHaveBeenCalled();
		},
	);

	it("ignoriert auskommentierte Lizenz-, Parent- und Kontaktangaben beim Generieren", async () => {
		const pom = `<!-- <licenses><license><name>GPL-3.0-only</name></license></licenses><parent><groupId>fake</groupId><artifactId>ignored</artifactId><version>0</version></parent><organization><name>Ignored Contact</name></organization> -->${validPom}`;
		const { writes, run } = prepareGenerator(pom);
		await run();
		expect(writes).toHaveBeenCalledTimes(2);
		for (const [, output] of writes.mock.calls) {
			expect(typeof output).toBe("string");
			expect(output).not.toContain("Ignored Contact");
		}
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each(
		["generate", "update"].flatMap((mode) =>
			[
				"Ionic. Use is restricted to educational purposes.",
				"Ionic. A fee applies.",
				"Unreviewed Rights Holder",
			].map((holder) => [mode, holder] as const),
		),
	)(
		"%s weist unbekannte Namen/Zusätze in der Copyright-Zeile zurück: %s",
		async (mode, holder) => {
			const license = mit.replace(
				/^Copyright[^\r\n]*/mu,
				`Copyright (c) 2026 ${holder}`,
			);
			const { writes, run } = prepareGenerator(validPom, license, mode);
			await expect(run()).rejects.toThrow(
				`${coordinate}: LICENSE: license text could not be identified`,
			);
			expect(writes).not.toHaveBeenCalled();
		},
	);
});
