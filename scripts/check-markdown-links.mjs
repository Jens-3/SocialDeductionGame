import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { stripVTControlCharacters } from "node:util";

export function formatMarkdownLinkReport(output) {
	const report = [];
	let fileBlock = [];
	let summary = false;
	const flushFile = () => {
		if (fileBlock.some((line) => line.startsWith("✖ "))) {
			while (fileBlock.at(-1) === "") fileBlock.pop();
			report.push(...fileBlock, "");
		}
		fileBlock = [];
	};

	for (const line of stripVTControlCharacters(output).split(/\r?\n/u)) {
		if (line.startsWith("Found a total of ")) {
			flushFile();
			summary = true;
		} else if (/^(?:[a-z]:[\\/]|\/).*\.md$/iu.test(line)) {
			flushFile();
			fileBlock = [line];
			continue;
		}
		if (summary) report.push(line);
		else if (fileBlock.length > 0) fileBlock.push(line);
		else if (line !== "Analyzing...") report.push(line);
	}
	flushFile();
	const text = report.join("\n").trim();
	return text ? `${text}\n` : "";
}

if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(process.argv[1]).href
) {
	const cli = createRequire(import.meta.url).resolve(
		"markdown-link-validator/dist/src/bin/markdown-link-validator.js",
	);
	const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
		encoding: "utf8",
		maxBuffer: 16 * 1024 * 1024,
	});
	process.stdout.write(formatMarkdownLinkReport(result.stdout ?? ""));
	process.stderr.write(result.stderr ?? "");
	if (result.error) console.error(result.error.message);
	process.exitCode = result.status ?? 1;
}
