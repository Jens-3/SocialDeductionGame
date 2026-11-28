import { afterEach, describe, expect, it, vi } from "vitest";

import { PlatformOperationError } from "../src/platform/platformOperationError";
import { SystemIdGenerator } from "../src/platform/systemIdGenerator";

afterEach(() => vi.unstubAllGlobals());

describe("SystemIdGenerator", () => {
	it("erzeugt neue IDs mit dem angeforderten Präfix", () => {
		const generator = new SystemIdGenerator();
		const first = generator.createId("log");
		const second = generator.createId("log");

		expect(first).toMatch(/^log_[a-zA-Z0-9_]+$/u);
		expect(second).toMatch(/^log_[a-zA-Z0-9_]+$/u);
		expect(second).not.toBe(first);
	});

	it("lehnt einen leeren Präfix ab", () => {
		expect(() => new SystemIdGenerator().createId("  ")).toThrow("ID-Präfix");
	});

	it("verwendet randomUUID und bereinigt Präfix und Trennzeichen", () => {
		vi.stubGlobal("crypto", {
			randomUUID: () => "01234567-89ab-cdef-0123-456789abcdef",
		});
		expect(new SystemIdGenerator().createId(" log ")).toBe(
			"log_01234567_89ab_cdef_0123_456789abcdef",
		);
	});

	it("nutzt ohne randomUUID sichere Zufallswerte einschließlich führender Nullen", () => {
		vi.stubGlobal("crypto", {
			getRandomValues: (values: Uint32Array) => {
				values.set([0, 1, 0x12345678, 0xffffffff]);
				return values;
			},
		});
		expect(new SystemIdGenerator().createId("log")).toBe(
			"log_00000000_00000001_12345678_ffffffff",
		);
	});

	it.each([undefined, {}])(
		"lehnt eine Plattform ohne sichere Zufallsquelle ab (%s)",
		(crypto) => {
			vi.stubGlobal("crypto", crypto);
			expect(() => new SystemIdGenerator().createId("log")).toThrow(
				PlatformOperationError,
			);
		},
	);
});
