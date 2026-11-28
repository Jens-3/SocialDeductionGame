import fs from "node:fs/promises";
import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { validateMavenPom } from "../scripts/helpers/maven_pom_validation.mjs";

const coordinate = "test.group:library:1.0";
const minimal =
	"<project><modelVersion>4.0.0</modelVersion><groupId>test.group</groupId><artifactId>library</artifactId><version>1.0</version></project>";
afterEach(() => vi.unstubAllGlobals());

it("accepts group and version inherited from the parent", () => {
	const text =
		"<project xmlns='http://maven.apache.org/POM/4.0.0'><modelVersion>4.0.0</modelVersion><parent><groupId>test.group</groupId><artifactId>parent</artifactId><version>1.0</version></parent><artifactId>library</artifactId></project>";
	expect(() => validateMavenPom(text, coordinate)).not.toThrow();
});

it("resolves explicitly defined coordinate properties", () => {
	const text = minimal.replace(
		"<version>1.0</version>",
		`<version>\${revision}</version><properties><revision>1.0</revision></properties>`,
	);
	expect(() => validateMavenPom(text, coordinate)).not.toThrow();
});

it.each([
	["broken XML", "<project><modelVersion>4.0.0</project>"],
	["HTML", "<html>not a POM</html>"],
	["missing model", minimal.replace("<modelVersion>4.0.0</modelVersion>", "")],
	["unsupported model", minimal.replace("4.0.0", "9.0.0")],
	["wrong group", minimal.replace("test.group", "other.group")],
	["wrong artifact", minimal.replace("library", "other-library")],
	["wrong version", minimal.replace("1.0", "2.0")],
	[
		"duplicate coordinate field",
		minimal.replace("</project>", "<artifactId>second</artifactId></project>"),
	],
	["missing artifact", minimal.replace("<artifactId>library</artifactId>", "")],
	[
		"nested field",
		minimal.replace(
			"<artifactId>library</artifactId>",
			"<artifactId><name>library</name></artifactId>",
		),
	],
	[
		"unresolved property",
		minimal.replace("<version>1.0</version>", `<version>\${missing}</version>`),
	],
	[
		"external DTD",
		`<!DOCTYPE project SYSTEM "https://example.invalid/maven.dtd">${minimal}`,
	],
])("rejects %s without network requests", (_name, text) => {
	const network = vi.fn(() => {
		throw new Error("Network forbidden");
	});
	vi.stubGlobal("fetch", network);
	expect(() => validateMavenPom(text, coordinate)).toThrow("invalid Maven POM");
	expect(network).not.toHaveBeenCalled();
});

it("validates every versioned artifact and parent POM against its coordinate", async () => {
	const root = "scripts/license-metadata/maven";
	const manifest = JSON.parse(
		await fs.readFile(path.join(root, "manifest.json"), "utf8"),
	);
	for (const [id, { file }] of Object.entries(manifest.artifacts))
		validateMavenPom(await fs.readFile(path.join(root, file), "utf8"), id);
});

it("reads active licenses, ignoring examples in comments and CDATA", () => {
	const text = minimal.replace(
		"</project>",
		`
		<!-- <licenses><license><name>Apache-2.0</name></license></licenses> -->
		<description><![CDATA[<licenses><license><name>MIT</name></license></licenses>]]></description>
		<licenses><license><name>GPL-3.0-only</name></license></licenses>
	</project>`,
	);
	expect(validateMavenPom(text, coordinate).licenses).toEqual([
		{ name: "GPL-3.0-only", url: undefined },
	]);
});

it("reads only project-level parent/contact data and resolves XML entities", () => {
	const text = minimal.replace(
		"</project>",
		`
		<!-- <parent><groupId>fake</groupId><artifactId>ignored</artifactId><version>0</version></parent>
		<organization><name>Ignored Publisher</name></organization>
		<developers><developer><name>Ignored Developer</name></developer></developers> -->
		<profiles><profile><organization><name>Nested Publisher</name></organization></profile></profiles>
		<parent><groupId>actual.parent</groupId><artifactId>base</artifactId><version>2</version></parent>
		<licenses><license><name>M&#73;T</name><url>https://example.org/license?a=1&amp;b=2</url></license></licenses>
		<organization><name>A &amp; B &#38; C</name></organization>
		<developers><!-- <developer><name>Ignored Developer</name></developer> -->
		<developer><name><![CDATA[Actual <Team>]]></name><email>team@example.org</email></developer></developers>
	</project>`,
	);
	const metadata = validateMavenPom(text, coordinate);
	expect(metadata.parent).toEqual({
		group: "actual.parent",
		artifact: "base",
		version: "2",
	});
	expect(metadata.licenses).toEqual([
		{ name: "MIT", url: "https://example.org/license?a=1&b=2" },
	]);
	expect(metadata.contacts.map(({ name }) => name)).toEqual([
		"A & B & C",
		"Actual <Team>",
	]);
});

it("supports Maven namespace prefixes instead of relying on literal tag names", () => {
	const text = `<m:project xmlns:m="http://maven.apache.org/POM/4.0.0">
	<m:modelVersion>4.0.0</m:modelVersion><m:groupId>test.group</m:groupId>
	<m:artifactId>library</m:artifactId><m:version>1.0</m:version>
	<m:licenses><m:license><m:name>MIT</m:name></m:license></m:licenses></m:project>`;
	expect(validateMavenPom(text, coordinate).licenses).toEqual([
		{ name: "MIT", url: undefined },
	]);
});

it("rejects duplicate license containers instead of selecting the first", () => {
	const licenses = "<licenses><license><name>MIT</name></license></licenses>";
	expect(() =>
		validateMavenPom(
			minimal.replace("</project>", `${licenses}${licenses}</project>`),
			coordinate,
		),
	).toThrow("duplicate licenses");
});
