import { describe, expect, it } from "vitest";
import { formatMarkdownLinkReport } from "../scripts/check-markdown-links.mjs";

describe("Markdown link report", () => {
	it("shows only files with invalid links and preserves the complete summary", () => {
		const summary =
			'Found a total of 3 links in directory "C:\\project":\n    2 valid\n    1 invalid\nTime to validate: 0.5s\n';
		const failedFile =
			"C:\\project\\docs\\broken.md\n✔ ./valid.md\n✖ ./missing.md:5:2\n\nFound 2 links:\n    1 valid\n    1 invalid";
		const output = [
			"Analyzing...",
			"C:\\project\\README.md\n✔ ./docs/valid.md\n\nFound 1 links:\n    1 valid\n    0 invalid",
			failedFile,
			"C:\\project\\empty.md\n\nFound 0 links:\n    0 valid\n    0 invalid",
			summary,
		].join("\n\n");
		expect(formatMarkdownLinkReport(output)).toBe(
			`${failedFile}\n\n${summary}`,
		);
	});

	it("always prints the summary when every file is valid", () => {
		const summary =
			'Found a total of 1 links in directory "/project":\n    1 valid\n    0 invalid\nTime to validate: 0.1s\n';
		const output = `Analyzing...\n\n/project/README.md\n✔ ./valid.md\n\nFound 1 links:\n    1 valid\n    0 invalid\n\n${summary}`;
		expect(formatMarkdownLinkReport(output)).toBe(summary);
	});

	it("handles colored output and Windows line endings", () => {
		const output =
			"Analyzing...\r\n\r\n\u001b[36mC:\\project\\README.md\u001b[39m\r\n\u001b[31m✖ ./missing.md:1:1\u001b[39m\r\n\r\nFound 1 links:\r\n    0 valid\r\n    1 invalid\r\n\r\nFound a total of 1 links in directory project:\r\n    0 valid\r\n    1 invalid\r\nTime to validate: 0s\r\n";
		const report = formatMarkdownLinkReport(output);
		expect(report).toContain("C:\\project\\README.md\n✖ ./missing.md:1:1");
		expect(report).toContain("Found a total of 1 links");
		expect(report).not.toContain("\u001b");
		expect(report).not.toContain("\r");
	});

	it("preserves help and unexpected diagnostics", () => {
		const output = "Usage: markdown-link-validator directory\nUnknown option\n";
		expect(formatMarkdownLinkReport(output)).toBe(output);
	});
});
