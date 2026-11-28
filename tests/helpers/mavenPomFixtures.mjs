import { createHash } from "node:crypto";
import { JSDOM } from "jsdom";
import { mavenPomLocation } from "../../scripts/helpers/maven_pom_store.mjs";

export function mavenPomFixtures(artifacts, poms) {
	const coordinates = new Set(artifacts.map(({ coordinate }) => coordinate));
	for (const [, xml] of poms) {
		const dom = new JSDOM(`<fixture>${xml}</fixture>`, {
			contentType: "text/xml",
		});
		try {
			const root =
				dom.window.document.querySelector("project") ??
				dom.window.document.documentElement;
			const parent = [...root.children].find(
				(element) => element.localName === "parent",
			);
			if (parent) {
				const tag = (name) =>
					[...parent.children]
						.find((element) => element.localName === name)
						?.textContent.trim();
				coordinates.add(
					`${tag("groupId")}:${tag("artifactId")}:${tag("version")}`,
				);
			}
		} finally {
			dom.window.close();
		}
	}
	const files = new Map();
	const entries = {};
	for (const coordinate of coordinates) {
		const { file, source } = mavenPomLocation(...coordinate.split(":"));
		const raw = poms.find(([suffix]) => source.endsWith(suffix))?.[1];
		if (raw === undefined) throw new Error(`Missing test POM: ${coordinate}`);
		const dom = new JSDOM(`<fixture>${raw}</fixture>`, {
			contentType: "text/xml",
		});
		let xml;
		try {
			const document = dom.window.document;
			let project = [...document.documentElement.children].find(
				(element) => element.localName === "project",
			);
			if (!project) {
				project = document.createElement("project");
				project.append(...document.documentElement.childNodes);
			}
			for (const [name, value] of [
				["modelVersion", "4.0.0"],
				...["groupId", "artifactId", "version"].map((name, index) => [
					name,
					coordinate.split(":")[index],
				]),
			]) {
				if ([...project.children].some((element) => element.localName === name))
					continue;
				const field = document.createElementNS(project.namespaceURI, name);
				field.textContent = value;
				project.append(field);
			}
			xml = project.outerHTML;
		} finally {
			dom.window.close();
		}
		files.set(file, Buffer.from(xml));
		entries[coordinate] = {
			file,
			source,
			sha256: createHash("sha256").update(xml).digest("hex"),
		};
	}
	files.set(
		"manifest.json",
		Buffer.from(JSON.stringify({ formatVersion: 1, artifacts: entries })),
	);
	return files;
}
