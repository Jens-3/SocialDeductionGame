import { afterEach, expect, it, vi } from "vitest";
import { frenchGuiMessages } from "../src/gui/i18n/fr";

afterEach(() => {
	vi.doUnmock("../src/gui/i18n/fr");
	vi.resetModules();
});

it("loads an uncached language asynchronously and shares concurrent requests", async () => {
	vi.resetModules();
	const registry = await import("../src/gui/i18n/registry");
	expect(registry.isGuiLanguageLoaded("fr")).toBe(false);
	const first = registry.loadGuiMessages("fr");
	expect(registry.isGuiLanguageLoaded("fr")).toBe(false);
	expect(registry.loadGuiMessages("fr")).toBe(first);
	expect(await first).toEqual(frenchGuiMessages);
	expect(registry.isGuiLanguageLoaded("fr")).toBe(true);
	expect(await registry.loadGuiMessages("fr")).toBe(await first);
});

it("propagates a failed import and permits a new attempt", async () => {
	vi.resetModules();
	vi.doMock("../src/gui/i18n/fr", () => {
		throw new Error("Language chunk unavailable");
	});
	const registry = await import("../src/gui/i18n/registry");
	await expect(registry.loadGuiMessages("fr")).rejects.toThrow();
	expect(registry.isGuiLanguageLoaded("fr")).toBe(false);
	vi.doMock("../src/gui/i18n/fr", () => ({ frenchGuiMessages }));
	expect(await registry.loadGuiMessages("fr")).toEqual(frenchGuiMessages);
	expect(registry.isGuiLanguageLoaded("fr")).toBe(true);
});
