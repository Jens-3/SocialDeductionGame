import { JSDOM } from "jsdom";
import { normalizeContact } from "./license_presentation.mjs";

export function validateMavenPom(text, coordinate) {
	let dom;
	try {
		if (/<!DOCTYPE/iu.test(text)) throw new Error("DOCTYPE is not supported");
		dom = new JSDOM(text, { contentType: "text/xml" });
		const project = dom.window.document.documentElement;
		if (
			project.localName !== "project" ||
			(project.namespaceURI &&
				project.namespaceURI !== "http://maven.apache.org/POM/4.0.0")
		)
			throw new Error("expected a Maven project root");
		const child = (element, name) => {
			const matches = [...(element?.children ?? [])].filter(
				(item) =>
					item.localName === name && item.namespaceURI === project.namespaceURI,
			);
			if (matches.length > 1) throw new Error(`duplicate ${name}`);
			return matches[0];
		};
		const value = (element, name) => {
			const item = child(element, name);
			if (item?.children.length)
				throw new Error(`${name} must contain plain text`);
			return item?.textContent.trim();
		};
		if (value(project, "modelVersion") !== "4.0.0")
			throw new Error("missing or unsupported modelVersion");
		const parent = child(project, "parent");
		const parentGroup = value(parent, "groupId");
		const parentVersion = value(parent, "version");
		if (
			parent &&
			(!parentGroup || !parentVersion || !value(parent, "artifactId"))
		)
			throw new Error("incomplete parent coordinate");
		const group = value(project, "groupId") ?? parentGroup;
		const artifact = value(project, "artifactId");
		const version = value(project, "version") ?? parentVersion;
		if (!group || !artifact || !version)
			throw new Error("incomplete project coordinate");
		const properties = new Map(
			[...(child(project, "properties")?.children ?? [])].map((item) => [
				item.localName,
				item.textContent.trim(),
			]),
		);
		for (const prefix of ["parent", "project.parent", "pom.parent"]) {
			properties.set(`${prefix}.groupId`, parentGroup);
			properties.set(`${prefix}.version`, parentVersion);
		}
		for (const prefix of ["project", "pom"]) {
			properties.set(`${prefix}.groupId`, group);
			properties.set(`${prefix}.artifactId`, artifact);
			properties.set(`${prefix}.version`, version);
		}
		const resolve = (input) => {
			let output = input;
			for (let step = 0; step < 16 && /\$\{/u.test(output); step++)
				output = output.replace(
					/\$\{([^}]+)\}/gu,
					(placeholder, name) => properties.get(name) ?? placeholder,
				);
			if (/\$\{/u.test(output))
				throw new Error(`unresolved coordinate property: ${output}`);
			return output;
		};
		const actual = [group, artifact, version].map(resolve).join(":");
		if (actual !== coordinate)
			throw new Error(`coordinate mismatch: received ${actual}`);
		const children = (element, name) =>
			[...(element?.children ?? [])].filter(
				(item) =>
					item.localName === name && item.namespaceURI === project.namespaceURI,
			);
		const licenses = children(child(project, "licenses"), "license").map(
			(license) => ({
				name: value(license, "name"),
				url: value(license, "url"),
			}),
		);
		const organization = child(project, "organization");
		const contacts = [
			organization
				? normalizeContact(
						{
							name: value(organization, "name"),
							email: value(organization, "email"),
						},
						"Publisher",
						"Maven POM: organization",
					)
				: undefined,
			...children(child(project, "developers"), "developer").map((developer) =>
				normalizeContact(
					{ name: value(developer, "name"), email: value(developer, "email") },
					"Developer",
					"Maven POM: developers",
				),
			),
		].filter(Boolean);
		return {
			licenses,
			contacts,
			parent: parent
				? {
						group: resolve(parentGroup),
						artifact: resolve(value(parent, "artifactId")),
						version: resolve(parentVersion),
					}
				: undefined,
		};
	} catch (error) {
		throw new Error(`${coordinate}: invalid Maven POM: ${error.message}`, {
			cause: error,
		});
	} finally {
		dom?.window.close();
	}
}
