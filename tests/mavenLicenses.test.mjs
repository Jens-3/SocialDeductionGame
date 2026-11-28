import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import fs from "node:fs/promises";
import { afterEach, expect, it, vi } from "vitest";
import {
	normalizeMavenLicense,
	resolveMavenLicenses,
} from "../scripts/helpers/license_maven.mjs";
import { mavenPomFixtures } from "./helpers/mavenPomFixtures.mjs";

vi.mock("node:child_process", () => ({ execFile: vi.fn() }));

const originalArgv = process.argv;
afterEach(() => {
	process.argv = originalArgv;
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

it.each([
	[
		{
			name: "The Apache Software License, Version 2.0",
			url: "http://www.apache.org/licenses/LICENSE-2.0.txt",
		},
		"Apache-2.0",
	],
	[{ name: "MIT License" }, "MIT"],
	[{ url: "https://opensource.org/licenses/MIT/" }, "MIT"],
	[{ name: "ISC", url: "https://opensource.org/license/isc" }, "ISC"],
	[
		{
			name: "License",
			url: "https://github.com/ionic-team/ion-android-filesystem/blob/main/LICENSE",
		},
		"MIT",
	],
	[{ name: "GNU General Public License v3.0" }, undefined],
	[
		{
			name: "GPL-3.0-only",
			url: "https://www.apache.org/licenses/LICENSE-2.0.txt",
		},
		undefined,
	],
	[{ name: "Apache License, Version 1.1" }, undefined],
	[{ name: "MIT", url: "https://opensource.org/license/isc" }, undefined],
	[{}, undefined],
])(
	"normalizes only approved, unambiguous declarations: %j",
	(declaration, expected) => {
		expect(normalizeMavenLicense(declaration)).toBe(expected);
	},
);

it("requires every declaration and retains multiple approved licenses", async () => {
	const reports = [{ coordinate: "new.vendor:library:1" }];
	const metadata = {
		licenses: [{ name: "MIT" }, { name: "ISC" }, { name: "MIT" }],
	};
	const result = await resolveMavenLicenses(reports, async () => metadata);
	expect(result[0]).toMatchObject({
		license: "ISC AND MIT",
		licenseIdentifiers: ["ISC", "MIT"],
	});
	await expect(
		resolveMavenLicenses(reports, async () => ({
			licenses: [{ name: "MIT" }, { name: "GPL-3.0-only" }],
		})),
	).rejects.toThrow("GPL-3.0-only");
});

const mit = readFileSync(
	new URL("../scripts/license-texts/MIT.txt", import.meta.url),
	"utf8",
).replace(/^Copyright[^\r\n]*/mu, "Copyright (c) 2060 Ionic");
const isc = readFileSync(
	new URL("../scripts/license-texts/ISC.txt", import.meta.url),
	"utf8",
);

async function generate(artifacts, poms) {
	vi.resetModules();
	process.argv = ["node", "generator", "generate"];
	vi.spyOn(fs, "access").mockResolvedValue(undefined);
	execFile.mockImplementation((_executable, _args, _options, callback) => {
		callback(null, {
			stdout: artifacts
				.map(
					(artifact) =>
						`THIRD_PARTY_ANDROID_ARTIFACT\t${JSON.stringify(artifact)}`,
				)
				.join("\n"),
		});
	});
	const fixtures = mavenPomFixtures(artifacts, poms);
	const read = vi.isMockFunction(fs.readFile)
		? fs.readFile.getMockImplementation()
		: fs.readFile.bind(fs);
	vi.spyOn(fs, "readFile").mockImplementation((file, ...args) => {
		const name = String(file)
			.replaceAll("\\", "/")
			.split("/scripts/license-metadata/maven/")[1];
		if (name !== undefined) {
			const bytes = fixtures.get(name);
			if (!bytes) throw new Error(`Missing test POM file: ${name}`);
			return Promise.resolve(
				args[0] === "utf8" ? bytes.toString("utf8") : bytes,
			);
		}
		return read(file, ...args);
	});
	vi.stubGlobal(
		"fetch",
		vi.fn(() => {
			throw new Error("Offline generator must not fetch");
		}),
	);
	vi.spyOn(console, "log").mockImplementation(() => {});
	vi.spyOn(console, "warn").mockImplementation(() => {});
	return import("../scripts/generate_third_party_licenses.mjs");
}

it("reports all invalid POMs together and writes neither output file", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	let error;
	try {
		await generate(
			[
				{ coordinate: "test:copyleft:1" },
				{ coordinate: "test:missing:2" },
				{ coordinate: "test:mixed:3" },
			],
			[
				[
					"copyleft-1.pom",
					"<licenses><license><name>GPL-3.0-only</name><url>https://example.org/gpl</url></license></licenses>",
				],
				["missing-2.pom", "<project/>"],
				[
					"mixed-3.pom",
					"<licenses><license><name>MIT</name></license><license><name>Unknown License</name></license></licenses>",
				],
			],
		);
	} catch (cause) {
		error = cause;
	}
	expect(error?.message).toContain("test:copyleft:1");
	expect(error?.message).toContain("GPL-3.0-only");
	expect(error?.message).toContain("https://example.org/gpl");
	expect(error?.message).toContain(
		"test:missing:2: missing POM license declaration",
	);
	expect(error?.message).toContain("test:mixed:3");
	expect(error?.message).toContain("Unknown License");
	expect(fetch).not.toHaveBeenCalled();
	expect(write).not.toHaveBeenCalled();
});

it("generates MIT and ISC texts for new package groups and inherits parent-POM licenses", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	await generate(
		[
			{
				coordinate: "new.vendor:mit:1",
				notices: [{ path: "LICENSE", text: mit }],
			},
			{
				coordinate: "new.vendor:isc:1",
				notices: [{ path: "LICENSE", text: isc }],
			},
			{ coordinate: "new.vendor:child:1", notices: [] },
		],
		[
			["mit-1.pom", "<licenses><license><name>MIT</name></license></licenses>"],
			["isc-1.pom", "<licenses><license><name>ISC</name></license></licenses>"],
			[
				"child-1.pom",
				"<parent><groupId>new.vendor</groupId><artifactId>parent</artifactId><version>1</version></parent>",
			],
			[
				"parent-1.pom",
				"<licenses><license><name>Apache-2.0</name></license></licenses>",
			],
		],
	);
	expect(write).toHaveBeenCalledTimes(2);
	const text = write.mock.calls.find(([file]) => file.endsWith(".txt"))[1];
	const html = write.mock.calls.find(([file]) => file.endsWith(".html"))[1];
	expect(text).toContain("new.vendor:isc:1 — ISC");
	expect(text).toContain("new.vendor:mit:1 — MIT");
	expect(text).toContain("new.vendor:child:1 — Apache-2.0");
	for (const output of [text, html]) {
		expect(output).toContain("ISC License");
		expect(output).toContain("Copyright (c) 2060 Ionic");
	}
});

it("documents approved Maven conflicts and preserves the actual license text", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	await generate(
		[
			{
				coordinate: "new.vendor:isc:1",
				notices: [{ path: "LICENSE", text: mit }],
			},
		],
		[["isc-1.pom", "<licenses><license><name>ISC</name></license></licenses>"]],
	);
	expect(write).toHaveBeenCalledTimes(2);
	expect(console.warn).not.toHaveBeenCalled();
	for (const [, output] of write.mock.calls) {
		expect(output).toContain(
			"The Maven POM declares ISC, but its included LICENSE contains the MIT license.",
		);
		expect(output).toContain("Copyright (c) 2060 Ionic");
	}
});

it("collects unknown and unapproved embedded licenses before writing", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	let error;
	try {
		await generate(
			[
				{
					coordinate: "test:copyleft:1",
					notices: [
						{
							path: "LICENSE",
							text: `${mit} GNU GENERAL PUBLIC LICENSE Version 3`,
						},
					],
				},
				{
					coordinate: "test:opaque:1",
					notices: [{ path: "COPYING", text: "Unrecognized custom terms" }],
				},
			],
			[
				[
					"copyleft-1.pom",
					"<licenses><license><name>Apache-2.0</name></license></licenses>",
				],
				[
					"opaque-1.pom",
					"<licenses><license><name>MIT</name></license></licenses>",
				],
			],
		);
	} catch (cause) {
		error = cause;
	}
	expect(error?.message).toContain("test:copyleft:1");
	expect(error?.message).toContain("could not be identified");
	expect(error?.message).toContain("test:opaque:1");
	expect(error?.message).toContain("could not be identified");
	expect(write).not.toHaveBeenCalled();
});

it("automatically handles npm conflicts without a package-specific exception", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	const read = fs.readFile.bind(fs);
	vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
		const content = await read(file, ...args);
		if (
			String(file)
				.replaceAll(String.fromCharCode(92), "/")
				.endsWith("/synapse/package.json")
		) {
			const metadata = JSON.parse(content);
			metadata.version = "99.0.0";
			return JSON.stringify(metadata);
		}
		return content;
	});
	await generate(
		[{ coordinate: "test:apache:1", notices: [] }],
		[
			[
				"apache-1.pom",
				"<licenses><license><name>Apache-2.0</name></license></licenses>",
			],
		],
	);
	const text = write.mock.calls.find(([file]) => file.endsWith(".txt"))[1];
	expect(text).toContain(
		"@capacitor/synapse@99.0.0 — package metadata: ISC; included license text: MIT (conflict)",
	);
	expect(text).toContain(
		"The published package metadata declares ISC, but its included LICENSE.md contains the MIT license.",
	);
});

it("reports multiple npm license text failures without writing output files", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	const read = fs.readFile.bind(fs);
	vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
		const name = String(file).replaceAll(String.fromCharCode(92), "/");
		if (name.endsWith("/synapse/LICENSE.md"))
			return "GNU GENERAL PUBLIC LICENSE Version 3";
		if (name.endsWith("/tslib/LICENSE.txt")) return "Unknown license terms";
		return read(file, ...args);
	});
	let error;
	try {
		await generate(
			[{ coordinate: "test:apache:1", notices: [] }],
			[
				[
					"apache-1.pom",
					"<licenses><license><name>Apache-2.0</name></license></licenses>",
				],
			],
		);
	} catch (cause) {
		error = cause;
	}
	expect(error?.message).toContain("@capacitor/synapse@1.0.4");
	expect(error?.message).toContain("could not be identified");
	expect(error?.message).toMatch(
		/tslib@[^:\s]+: LICENSE\.txt: license text could not be identified/u,
	);
	expect(write).not.toHaveBeenCalled();
});

it("collects BSD-4-Clause and unknown BSD conditions without changing output files", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	const read = fs.readFile.bind(fs);
	const bsd4 = readFileSync(
		new URL("./fixtures/licenses/BSD-4-Clause.txt", import.meta.url),
		"utf8",
	);
	const bsd3 = readFileSync(
		new URL("./fixtures/licenses/BSD-3-Clause.txt", import.meta.url),
		"utf8",
	);
	vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
		const name = String(file).replaceAll(String.fromCharCode(92), "/");
		if (name.endsWith("/synapse/LICENSE.md")) return bsd4;
		if (name.endsWith("/tslib/LICENSE.txt"))
			return `SPDX-License-Identifier: BSD-3-Clause\n${bsd3}\nCommercial use requires written approval.`;
		return read(file, ...args);
	});
	let error;
	try {
		await generate(
			[{ coordinate: "test:apache:1", notices: [] }],
			[
				[
					"apache-1.pom",
					"<licenses><license><name>Apache-2.0</name></license></licenses>",
				],
			],
		);
	} catch (cause) {
		error = cause;
	}
	expect(error?.message).toContain("@capacitor/synapse@1.0.4");
	expect(error?.message).toContain("BSD-4-Clause");
	expect(error?.message).toMatch(
		/tslib@[^:\s]+: LICENSE\.txt: license text could not be identified/u,
	);
	expect(write).not.toHaveBeenCalled();
});

it("stops on a corrupted reference before Gradle, network access or output writes", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	const read = fs.readFile.bind(fs);
	vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
		if (
			String(file)
				.replaceAll(String.fromCharCode(92), "/")
				.endsWith("/license-texts/ISC.txt")
		)
			return Buffer.from("corrupted reference");
		return read(file, ...args);
	});
	execFile.mockClear();
	await expect(generate([], [])).rejects.toThrow(
		"ISC reference SHA-256 mismatch",
	);
	expect(execFile).not.toHaveBeenCalled();
	expect(fetch).not.toHaveBeenCalled();
	expect(write).not.toHaveBeenCalled();
});

it("rejects an otherwise valid MIT text with additional conditions before writing", async () => {
	const write = vi.spyOn(fs, "writeFile").mockResolvedValue();
	const read = fs.readFile.bind(fs);
	vi.spyOn(fs, "readFile").mockImplementation(async (file, ...args) => {
		if (
			String(file)
				.replaceAll(String.fromCharCode(92), "/")
				.endsWith("/synapse/LICENSE.md")
		)
			return `${mit}\nCommercial use requires written permission.`;
		return read(file, ...args);
	});
	await expect(
		generate(
			[{ coordinate: "test:apache:1", notices: [] }],
			[
				[
					"apache-1.pom",
					"<licenses><license><name>Apache-2.0</name></license></licenses>",
				],
			],
		),
	).rejects.toThrow(
		"@capacitor/synapse@1.0.4: LICENSE.md: license text could not be identified",
	);
	expect(write).not.toHaveBeenCalled();
});
