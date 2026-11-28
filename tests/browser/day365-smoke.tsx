import { createRoot, type Root } from "react-dom/client";
import { defaultAppSettings } from "../../src/application/appSettings";
import { createGameUseCases } from "../../src/application/gameUseCases";
import { App } from "../../src/gui/App";
import "../../src/gui/app.css";
import { createObjectPersistence } from "../../src/persistence/objectPersistence";
import type {
	DataFileCategory,
	DataFileReadResult,
	DataFileReference,
	DataFileStorage,
} from "../../src/persistence/ports/dataFileStorage";
import { createFixedDomainServices } from "../fixedClock";
import { missingRead } from "../storageReadResult";

const mount = document.getElementById("root");
const status = document.getElementById("smoke-status");
const results = document.getElementById("smoke-results");
const start = document.querySelector<HTMLButtonElement>("#smoke-start");
if (!mount || !status || !results || !start)
	throw new Error("Testoberfläche fehlt.");
const mountElement = mount;
const statusElement = status;
const resultsElement = results;
const startButton = start;
let root: Root | undefined;

const pause = (milliseconds: number) =>
	new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

async function waitUntil(check: () => boolean) {
	const deadline = performance.now() + 5000;
	while (!check()) {
		if (performance.now() > deadline)
			throw new Error("Die App hat den erwarteten Zustand nicht erreicht.");
		await pause(50);
	}
}

function findButton(label: string) {
	return Array.from(
		mountElement.querySelectorAll<HTMLButtonElement>("button"),
	).find((button) => button.textContent?.trim().startsWith(label));
}

async function clickButton(label: string) {
	await waitUntil(() => !!findButton(label));
	const button = findButton(label);
	if (!button) throw new Error(`Button fehlt: ${label}`);
	button.click();
}

function record(message: string) {
	const item = document.createElement("li");
	item.textContent = `✓ ${message}`;
	resultsElement.append(item);
}

async function prepare() {
	const response = await fetch("/tests/fixtures/game-day-363.json");
	if (!response.ok)
		throw new Error("Der Spielstand konnte nicht gelesen werden.");
	const bytes = new Uint8Array(await response.arrayBuffer());
	const file = { category: "game", fileName: "game_day_363.json" } as const;
	const storage: DataFileStorage = {
		listInternalFiles: (category: DataFileCategory) =>
			Promise.resolve(category === "game" ? [{ ...file, modifiedAt: 1 }] : []),
		readAllInternal: (category: DataFileCategory) =>
			Promise.resolve(category === "game" ? [{ ...file, bytes }] : []),
		readInternal: (requested: DataFileReference): Promise<DataFileReadResult> =>
			Promise.resolve(
				requested.category === file.category &&
					requested.fileName === file.fileName
					? { status: "success", bytes }
					: missingRead(requested),
			),
	};
	startButton.disabled = false;
	statusElement.textContent =
		"Bereit. Starte die Vorführung; sie dauert etwa 15 Sekunden.";
	startButton.addEventListener("click", () => {
		void run(storage).catch((error: unknown) => {
			statusElement.textContent = `Test fehlgeschlagen: ${error instanceof Error ? error.message : String(error)}`;
			startButton.disabled = false;
		});
	});
}

async function run(storage: DataFileStorage) {
	startButton.disabled = true;
	resultsElement.replaceChildren();
	statusElement.textContent = "Lade Spielstand auf Tag 363 …";
	root?.unmount();
	root = createRoot(mountElement);
	const services = createFixedDomainServices();
	const gameUseCases = createGameUseCases(
		createObjectPersistence(storage, services),
		services,
	);
	root.render(
		<App
			gameUseCases={gameUseCases}
			initialSettings={{
				...defaultAppSettings,
				language: "de",
				reduceMotion: false,
			}}
		/>,
	);
	await clickButton("Spielstand laden");
	await clickButton("Feuerwerk Smoke-Test");
	await waitUntil(
		() =>
			gameUseCases.session.getLoadedGame()?.document.time.currentNight ===
				363 && !!findButton("Weiter"),
	);
	record("Spielstand auf Tag 363 geladen");
	const fireworks = () => mountElement.querySelector(".day-365-fireworks");
	if (fireworks()) throw new Error("Unerwartetes Feuerwerk beim Laden.");
	await pause(1500);

	for (const day of [364, 365, 366]) {
		for (const phase of ["night", "day"] as const) {
			await clickButton("Weiter");
			await waitUntil(() => {
				const time = gameUseCases.session.getLoadedGame()?.document.time;
				return time?.currentNight === day && time.phase === phase;
			});
			statusElement.textContent = `${phase === "day" ? "Tag" : "Nacht"} ${day}`;
			await pause(100);
			if (phase === "day" && day === 365) {
				await waitUntil(() => !!fireworks());
				const reduced = window.matchMedia(
					"(prefers-reduced-motion: reduce)",
				).matches;
				const particle = mountElement.querySelector(
					".day-365-fireworks__particle",
				);
				if (
					!reduced &&
					(!particle ||
						getComputedStyle(particle).animationName !== "day-365-burst")
				)
					throw new Error("Die Feuerwerksanimation ist nicht aktiv.");
				statusElement.textContent = reduced
					? "Tag 365: statisches Symbol bei reduzierter Bewegung"
					: "Tag 365: Feuerwerk!";
				record(
					reduced
						? "Tag 365: statische Variante"
						: "Tag 365: Animation ausgelöst",
				);
				await pause(2200);
				if (fireworks())
					throw new Error("Das Feuerwerk ist nicht verschwunden.");
				record("Feuerwerk nach zwei Sekunden verschwunden");
			} else {
				if (fireworks())
					throw new Error(`Unerwartetes Feuerwerk: ${phase} ${day}`);
				if (phase === "day") record(`Tag ${day}: kein Feuerwerk`);
				await pause(1500);
			}
		}
	}
	statusElement.textContent =
		"Smoke-Test bestanden. Du kannst die Vorführung wiederholen.";
	startButton.textContent = "Erneut testen";
	startButton.disabled = false;
}

void prepare().catch((error: unknown) => {
	statusElement.textContent = `Vorbereitung fehlgeschlagen: ${error instanceof Error ? error.message : String(error)}`;
});
