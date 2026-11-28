// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import * as translate from "../src/gui/i18n/translate";
import { useAppLocale } from "../src/gui/useAppLocale";

function deferred() {
	let resolve!: () => void;
	let reject!: (error: Error) => void;
	const promise = new Promise<void>((accept, fail) => {
		resolve = accept;
		reject = fail;
	});
	return { promise, resolve, reject };
}

const setApplicationError = vi.fn();
let french: ReturnType<typeof deferred>;
let spanish: ReturnType<typeof deferred>;

beforeEach(() => {
	french = deferred();
	spanish = deferred();
	vi.spyOn(translate, "isGuiLanguageAvailable").mockReturnValue(false);
	vi.spyOn(translate, "loadGuiLanguage").mockImplementation((language) => {
		if (language === "fr") return french.promise;
		if (language === "es") return spanish.promise;
		throw new Error(`Unexpected language: ${language}`);
	});
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	setApplicationError.mockReset();
	document.documentElement.removeAttribute("lang");
	document.documentElement.removeAttribute("dir");
});

function renderLocale() {
	const renderedLanguages: string[] = [];
	const view = renderHook(
		({ language }) => {
			const locale = useAppLocale({ language, setApplicationError });
			renderedLanguages.push(locale.contentLanguage);
			return locale;
		},
		{ initialProps: { language: "fr" } },
	);
	return { ...view, renderedLanguages };
}

async function settle(action: () => void) {
	await act(async () => {
		action();
		await Promise.resolve();
	});
}

it("retains the fallback until the first language finishes loading", async () => {
	const { result } = renderLocale();
	const fallback = result.current.contentLanguage;
	expect(fallback).not.toBe("fr");
	expect(result.current.t("common.back")).toBe("Back");
	expect(document.documentElement.lang).toBe(fallback);
	await settle(french.resolve);
	expect(result.current.contentLanguage).toBe("fr");
	expect(document.documentElement.lang).toBe("fr");
	expect(result.current.t("common.back")).toBe("Retour");
	expect(setApplicationError).not.toHaveBeenCalled();
});

it("reports a loading failure and retains the usable fallback", async () => {
	const { result } = renderLocale();
	const fallback = result.current.contentLanguage;
	await settle(() => french.reject(new Error("Language chunk unavailable")));
	expect(result.current.contentLanguage).toBe(fallback);
	expect(result.current.t("common.back")).toBe("Back");
	expect(setApplicationError).toHaveBeenCalledOnce();
	expect(setApplicationError.mock.calls[0]?.[0]).toHaveProperty(
		"message",
		expect.any(String),
	);
});

it.each(["success", "failure"])(
	"ignores a stale %s after switching to another language",
	async (outcome) => {
		const { result, rerender, renderedLanguages } = renderLocale();
		rerender({ language: "es" });
		await settle(spanish.resolve);
		expect(result.current.contentLanguage).toBe("es");
		await settle(() => {
			if (outcome === "success") french.resolve();
			else french.reject(new Error("Stale language failure"));
		});
		expect(result.current.contentLanguage).toBe("es");
		expect(document.documentElement.lang).toBe("es");
		expect(result.current.t("common.back")).toBe("Atrás");
		expect(renderedLanguages).not.toContain("fr");
		expect(setApplicationError).not.toHaveBeenCalled();
	},
);

it("ignores a loading failure after unmount", async () => {
	const { unmount } = renderLocale();
	unmount();
	await settle(() => french.reject(new Error("Late failure")));
	expect(setApplicationError).not.toHaveBeenCalled();
});

it.each(["ar", "he"])(
	"switches LTR → %s RTL → LTR with the displayed language",
	async (language) => {
		vi.mocked(translate.isGuiLanguageAvailable).mockReturnValue(true);
		vi.mocked(translate.loadGuiLanguage).mockResolvedValue(undefined);
		const { rerender } = renderHook(
			({ selected }) =>
				useAppLocale({ language: selected, setApplicationError }),
			{ initialProps: { selected: "en" } },
		);
		expect(document.documentElement.dir).toBe("ltr");
		await act(async () => {
			rerender({ selected: language });
			await Promise.resolve();
		});
		expect(document.documentElement.lang).toBe(language);
		expect(document.documentElement.dir).toBe("rtl");
		await act(async () => {
			rerender({ selected: "de" });
			await Promise.resolve();
		});
		expect(document.documentElement.lang).toBe("de");
		expect(document.documentElement.dir).toBe("ltr");
	},
);
