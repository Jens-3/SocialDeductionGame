// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import path from "node:path";
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { defaultAppSettings } from "../src/application/appSettings";
import { createGameUseCases } from "../src/application/gameUseCases";
import { App } from "../src/gui/App";
import { createObjectPersistence } from "../src/persistence/objectPersistence";
import type {
	DataFileCategory,
	DataFileReadResult,
	DataFileReference,
	DataFileStorage,
} from "../src/persistence/ports/dataFileStorage";
import { createFixedDomainServices } from "./fixedClock";
import { missingRead } from "./storageReadResult";

const fixtureFile = {
	category: "game",
	fileName: "game_day_363.json",
} as const;

function createFixtureStorage(): DataFileStorage {
	const bytes = new Uint8Array(
		readFileSync(path.resolve("tests/fixtures/game-day-363.json")),
	);
	return {
		listInternalFiles: (category: DataFileCategory) =>
			Promise.resolve(
				category === "game" ? [{ ...fixtureFile, modifiedAt: 1 }] : [],
			),
		readAllInternal: (category: DataFileCategory) =>
			Promise.resolve(category === "game" ? [{ ...fixtureFile, bytes }] : []),
		readInternal: (file: DataFileReference): Promise<DataFileReadResult> =>
			Promise.resolve(
				file.category === fixtureFile.category &&
					file.fileName === fixtureFile.fileName
					? { status: "success", bytes }
					: missingRead(file),
			),
	};
}

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	localStorage.clear();
});

it("lädt Tag 363 und zeigt nur auf Tag 365 ein kurzzeitiges Feuerwerk", async () => {
	vi.useFakeTimers();
	const services = createFixedDomainServices();
	const gameUseCases = createGameUseCases(
		createObjectPersistence(createFixtureStorage(), services),
		services,
	);
	await act(async () => {
		render(
			<App
				gameUseCases={gameUseCases}
				initialSettings={{
					...defaultAppSettings,
					language: "de",
					reduceMotion: false,
				}}
			/>,
		);
		await Promise.resolve();
	});
	await act(async () => {
		fireEvent.click(screen.getByRole("button", { name: "Spielstand laden" }));
		await Promise.resolve();
	});
	await act(async () => {
		fireEvent.click(
			screen.getByRole("button", { name: /^Feuerwerk Smoke-Test/ }),
		);
		await Promise.resolve();
	});

	expect(
		screen.getByRole("heading", { name: "Feuerwerk Smoke-Test" }),
	).toBeDefined();
	expect(screen.queryByRole("alert")).toBeNull();
	expect(screen.queryByRole("alertdialog")).toBeNull();
	const originalPlayers = structuredClone(
		gameUseCases.session.getLoadedGame()?.document.playersById,
	);

	function expectTime(currentNight: number, phase: "night" | "day") {
		expect(gameUseCases.session.getLoadedGame()?.document.time).toEqual({
			currentNight,
			phase,
		});
		const label = `${phase === "day" ? "Tag" : "Nacht"} ${currentNight}`;
		const controls = screen.getByRole("navigation", { name: "Spielablauf" });
		expect(within(controls).getByRole("status").textContent).toBe(label);
	}
	function fireworks() {
		return document.querySelector(".day-365-fireworks");
	}
	async function advanceTo(currentNight: number, phase: "night" | "day") {
		fireEvent.click(screen.getByRole("button", { name: "Weiter" }));
		await act(async () => {
			await vi.advanceTimersByTimeAsync(0);
		});
		expectTime(currentNight, phase);
	}

	expectTime(363, "day");
	expect(fireworks()).toBeNull();
	await advanceTo(364, "night");
	expect(fireworks()).toBeNull();
	await advanceTo(364, "day");
	expect(fireworks()).toBeNull();
	await advanceTo(365, "night");
	expect(fireworks()).toBeNull();
	await advanceTo(365, "day");
	expect(fireworks()).not.toBeNull();
	expect(fireworks()?.getAttribute("aria-hidden")).toBe("true");
	expect(document.querySelector(".day-365-fireworks--static")).toBeNull();
	expect(
		document.querySelectorAll(".day-365-fireworks__particle").length,
	).toBeGreaterThan(0);
	await act(async () => {
		await vi.advanceTimersByTimeAsync(1999);
	});
	expect(fireworks()).not.toBeNull();
	await act(async () => {
		await vi.advanceTimersByTimeAsync(1);
	});
	expect(fireworks()).toBeNull();
	await advanceTo(366, "night");
	expect(fireworks()).toBeNull();
	await advanceTo(366, "day");
	expect(fireworks()).toBeNull();
	expect(gameUseCases.session.getLoadedGame()?.document.playersById).toEqual(
		originalPlayers,
	);
	expect(screen.queryByRole("alert")).toBeNull();
});
