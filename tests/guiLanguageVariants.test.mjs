import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { test } from "vitest";
import {
	compactVariants,
	readCatalog,
} from "../scripts/compact_gui_language_variants.mjs";

const { catalog, resolved } = await readCatalog();
for (const [name, file] of catalog) {
	if (!file.base) continue;
	test(`${name} only overrides messages that differ from ${file.base}`, () => {
		for (const entry of file.entries)
			assert.ok(
				!isDeepStrictEqual(entry.value, resolved.get(file.base)[entry.key]),
				`${name}: redundant ${entry.key}`,
			);
	});
}

test("compaction preserves all resolved strings, plural forms and integer ranges", async () => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), "gui-variants-"));
	try {
		await fs.writeFile(
			path.join(directory, "base.ts"),
			`export const base = {
\t"same": "Inherited",
\t"different": "Base",
\t"plural": { plural: { one: "One", other: "{count} items" }, integerRanges: [{ min: 0, max: 0, template: "None" }] },
\t"range": { plural: { other: "{count} items" }, integerRanges: [{ min: 0, max: 0, template: "None" }] },
};
`,
		);
		await fs.writeFile(
			path.join(directory, "variant.ts"),
			`import { base } from "./base";
export const variant = {
\t...base,
\t"same": "Inherited", // obsolete override
\t"different": "Regional",
\t"plural": {
\t\tintegerRanges: [{ min: 0, max: 0, template: "None" }],
\t\tplural: { other: "{count} items", one: "One" },
\t},
\t"range": { plural: { other: "{count} items" }, integerRanges: [{ min: 0, max: 1, template: "None" }] },
};
`,
		);
		await fs.writeFile(
			path.join(directory, "child.ts"),
			`import { variant } from "./variant";
export const child = {
\t...variant,
\t"different": "Regional",
};
`,
		);
		const before = await readCatalog(directory);
		const changes = await compactVariants("apply", directory);
		assert.equal(changes.length, 2);
		assert.deepEqual(
			changes.find((entry) => entry.name === "variant.ts").removed,
			["same", "plural"],
		);
		const after = await readCatalog(directory);
		assert.deepEqual(after.resolved, before.resolved);
		assert.deepEqual(
			after.catalog.get("variant.ts").entries.map(({ key }) => key),
			["different", "range"],
		);
		assert.equal(after.catalog.get("child.ts").entries.length, 0);
		assert.deepEqual(await compactVariants("check", directory), []);
	} finally {
		assert.equal(
			path.dirname(path.resolve(directory)),
			path.resolve(os.tmpdir()),
		);
		assert.ok(path.basename(directory).startsWith("gui-variants-"));
		await fs.rm(directory, { recursive: true, force: true });
	}
});
