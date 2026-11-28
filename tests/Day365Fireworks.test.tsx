// @vitest-environment jsdom

import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Day365Fireworks } from "../src/gui/Day365Fireworks";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

function scene(
	currentNight: number,
	phase: "night" | "day",
	options: { gameId?: string; active?: boolean; reduceMotion?: boolean } = {},
) {
	return (
		<Day365Fireworks
			gameId={options.gameId ?? "game"}
			currentNight={currentNight}
			phase={phase}
			active={options.active ?? true}
			reduceMotion={options.reduceMotion ?? false}
		/>
	);
}

function tick(milliseconds = 0) {
	void act(() => {
		vi.advanceTimersByTime(milliseconds);
	});
}

it("feiert den Wechsel von Nacht 365 zu Tag 365 für zwei Sekunden", () => {
	const { container, rerender } = render(scene(365, "night"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
	rerender(scene(365, "day"));
	tick();
	expect(
		container.querySelector(".day-365-fireworks")?.getAttribute("aria-hidden"),
	).toBe("true");
	tick(1999);
	expect(container.querySelector(".day-365-fireworks")).not.toBeNull();
	tick(1);
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
});

it("feiert weder das Laden auf Tag 365 noch das Zurückspringen von Nacht 366", () => {
	const { container, rerender } = render(scene(365, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
	rerender(scene(366, "night"));
	tick();
	rerender(scene(365, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
});

it("wiederholt das Feuerwerk nach Zurück- und Weiterschalten nicht", () => {
	const { container, rerender } = render(scene(365, "night"));
	rerender(scene(365, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).not.toBeNull();
	rerender(scene(365, "night"));
	tick();
	rerender(scene(365, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
});

it("feiert keine anderen Tage, Spielwechsel oder inaktiven Ansichten", () => {
	const { container, rerender } = render(scene(364, "night"));
	rerender(scene(364, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
	rerender(scene(365, "night"));
	rerender(scene(365, "day", { gameId: "other" }));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
	rerender(scene(365, "night", { active: false }));
	rerender(scene(365, "day", { active: false }));
	tick();
	rerender(scene(365, "day"));
	tick();
	expect(container.querySelector(".day-365-fireworks")).toBeNull();
});

it("zeigt bei reduzierter Bewegung die statische Variante und räumt Timer beim Schließen auf", () => {
	const { container, rerender, unmount } = render(
		scene(365, "night", { reduceMotion: true }),
	);
	rerender(scene(365, "day", { reduceMotion: true }));
	tick();
	expect(container.querySelector(".day-365-fireworks--static")).not.toBeNull();
	expect(
		container.querySelector(".day-365-fireworks__static")?.textContent,
	).toBe("🎆");
	unmount();
	expect(vi.getTimerCount()).toBe(0);
});
