import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { JSDOM } from "jsdom";
import { beforeAll, describe, expect, it } from "vitest";
import { workboxRuntimePackageEntries } from "../scripts/helpers/license_runtime_packages.mjs";

const expectedPackages = [
	"workbox-core",
	"workbox-precaching",
	"workbox-routing",
	"workbox-strategies",
];
const normalize = (text) => text.replace(/\r\n?/gu, "\n").trim();
let packages;

beforeAll(async () => {
	const entries = await workboxRuntimePackageEntries(
		path.resolve("package.json"),
		(dependency, from) =>
			createRequire(from).resolve(`${dependency}/package.json`),
	);
	packages = entries.map(({ dependency, requiringPackageJson }) => {
		const file = createRequire(requiringPackageJson).resolve(
			`${dependency}/package.json`,
		);
		const metadata = JSON.parse(readFileSync(file, "utf8"));
		const directory = path.dirname(file);
		return {
			...metadata,
			key: `${metadata.name}@${metadata.version}`,
			legalTexts: readdirSync(directory)
				.filter((name) =>
					/^(?:LICENSE|LICENCE|COPYING|NOTICE)(?:$|[._-])/iu.test(name),
				)
				.map((name) =>
					normalize(readFileSync(path.join(directory, name), "utf8")),
				),
		};
	});
});

describe("Shipped Workbox licenses", () => {
	it("resolves only the shipped modules through the installed PWA build tool", () => {
		expect(packages.map(({ name }) => name)).toEqual(expectedPackages);
	});

	it("retains every selected module, author, homepage, license and notice in TXT", () => {
		const text = normalize(readFileSync("THIRD_PARTY_LICENSES.txt", "utf8"));
		for (const component of packages) {
			expect(text).toContain(`${component.key} — ${component.license}`);
			expect(text).toContain(`Author: ${component.author}`);
			expect(text).toContain(`Homepage: ${component.homepage}`);
			expect(component.legalTexts.length).toBeGreaterThan(0);
			for (const legalText of component.legalTexts)
				expect(text, `${component.key}: full legal text`).toContain(legalText);
		}
		expect(text).not.toMatch(/workbox-(?:build|window|google-analytics)@/u);
	});

	it("retains each module's full legal texts and metadata in its HTML section", () => {
		const dom = new JSDOM(readFileSync("THIRD_PARTY_LICENSES.html", "utf8"));
		try {
			for (const component of packages) {
				const sections = dom.window.document.querySelectorAll(
					`details[data-component="${component.key}"]`,
				);
				expect(sections, component.key).toHaveLength(1);
				const section = sections[0];
				expect(section.textContent).toContain(
					`Declared license: ${component.license}`,
				);
				expect(section.textContent).toContain(`Author: ${component.author}`);
				expect(section.textContent).toContain(
					`Homepage: ${component.homepage}`,
				);
				const texts = [...section.querySelectorAll("pre")].map((pre) =>
					normalize(pre.textContent),
				);
				for (const legalText of component.legalTexts)
					expect(texts, `${component.key}: full legal text`).toContain(
						legalText,
					);
			}
			expect(
				dom.window.document.querySelector(
					'details[data-component^="workbox-build@"], details[data-component^="workbox-window@"], details[data-component^="workbox-google-analytics@"]',
				),
			).toBeNull();
		} finally {
			dom.window.close();
		}
	});
});
