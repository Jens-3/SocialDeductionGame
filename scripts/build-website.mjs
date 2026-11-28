import { spawnSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const output = path.join(projectRoot, "dist-site");
const base = process.env.SDG_PWA_BASE_PATH || "/";
const appBase = `${base.replace(/\/$/, "")}/app/`;
const result = spawnSync(
	process.platform === "win32" ? "pnpm run pwa:build" : "pnpm",
	process.platform === "win32" ? [] : ["run", "pwa:build"],
	{
		cwd: projectRoot,
		stdio: "inherit",
		shell: process.platform === "win32",
		env: { ...process.env, SDG_PWA_BASE_PATH: appBase },
	},
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
// The target is fixed within this project; source files are never removed.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(projectRoot, "website"), output, { recursive: true });
const notFoundPath = path.join(output, "404.html");
await writeFile(
	notFoundPath,
	(await readFile(notFoundPath, "utf8")).replaceAll(
		"%BASE_URL%",
		base.replaceAll("&", "&amp;").replaceAll('"', "&quot;"),
	),
);
await cp(path.join(projectRoot, "dist"), path.join(output, "app"), {
	recursive: true,
});
await cp(path.join(projectRoot, "public/legal"), path.join(output, "legal"), {
	recursive: true,
});
console.log(`Website built in ${output}; PWA path: ${appBase}`);
