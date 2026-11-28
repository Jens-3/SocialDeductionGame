// @vitest-environment jsdom
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { defaultAppSettings } from "../src/application/appSettings";
import {
	createGameUseCases,
	type GamePersistenceService,
	type LoadedGameDocument,
} from "../src/application/gameUseCases";
import { AppGameSession } from "../src/gui/AppGameSession";
import type { AppScreen } from "../src/gui/appTypes";
import { createObjectPersistence } from "../src/persistence/objectPersistence";
import type { DataFileStorage } from "../src/persistence/ports/dataFileStorage";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";
import { missingRead } from "./storageReadResult";

afterEach(cleanup);

it.each([
	{ mode: "regular", outcome: "success" },
	{ mode: "regular", outcome: "failure" },
	{ mode: "saveAs", outcome: "success" },
	{ mode: "saveAs", outcome: "failure" },
] as const)(
	"erlaubt Weiterspielen während $mode und bewahrt Änderungen nach $outcome",
	async ({ mode, outcome }) => {
		const files = new Map<string, Uint8Array>();
		let delayWrites = false;
		let finish!: () => void;
		const confirmation = new Promise<void>((resolve) => {
			finish = resolve;
		});
		const write = vi.fn<NonNullable<DataFileStorage["writeInternal"]>>(
			async (file, bytes) => {
				if (delayWrites) {
					await confirmation;
					if (outcome === "failure")
						return {
							status: "error",
							error: {
								source: "storage",
								operation: "write",
								reason: "diskFull",
								retryable: true,
								repairable: false,
								diagnostic: "Datenträger voll",
							},
						};
				}
				files.set(file.fileName, Uint8Array.from(bytes));
			},
		);
		const storage: DataFileStorage = {
			readInternal: (file) =>
				Promise.resolve(
					files.get(file.fileName)
						? { status: "success", bytes: required(files.get(file.fileName)) }
						: missingRead(file),
				),
			listInternalFileNames: () => Promise.resolve([...files.keys()]),
			readAllInternal: (category) =>
				Promise.resolve(
					[...files].map(([fileName, bytes]) => ({
						category,
						fileName,
						bytes,
					})),
				),
			writeInternal: write,
		};
		const domainServices = createFixedDomainServices();
		const services = createGameUseCases(
			createObjectPersistence(storage, domainServices),
			domainServices,
		);
		const game = createTestGame();
		game.time = { currentNight: 1, phase: "night" };
		game.statusDefinitionsById.d_poisoned = {
			id: "d_poisoned",
			name: "Vergiftet",
		};
		game.ruleSetSnapshot.statuses = [{ id: "d_poisoned", name: "Vergiftet" }];
		game.playersById.p_player1.statuses.push({
			id: "s_poisoned",
			statusId: "d_poisoned",
			fromNight: 1,
			untilNight: null,
			note: "Alt",
		});
		services.session.setPreparedGame(game);
		const original = await services.persistence.saveLoadedGame();
		delayWrites = true;
		let pendingSave: Promise<LoadedGameDocument> | undefined;
		const persistence = {
			...services.persistence,
			saveLoadedGame: () => {
				pendingSave = services.persistence.saveLoadedGame();
				return pendingSave;
			},
			saveLoadedGameAs: (name: string) => {
				pendingSave = services.persistence.saveLoadedGameAs(name);
				return pendingSave;
			},
		};

		render(
			<Harness
				services={services}
				persistence={persistence}
				original={original}
			/>,
		);
		fireEvent.click(screen.getByRole("button", { name: "Spielmenü öffnen" }));
		if (mode === "regular") {
			fireEvent.click(screen.getByRole("button", { name: "Spiel speichern" }));
		} else {
			fireEvent.click(
				screen.getByRole("button", { name: "Spiel speichern unter" }),
			);
			fireEvent.change(await screen.findByLabelText("Name"), {
				target: { value: "Kopie" },
			});
			fireEvent.click(screen.getByRole("button", { name: "Speichern" }));
		}
		await waitFor(() => expect(write).toHaveBeenCalledTimes(2));
		// Close the menu/name dialog without cancelling its pending write.
		fireEvent.click(screen.getAllByRole("button", { name: "Schließen" })[0]);
		expect(screen.queryByRole("dialog")).toBeNull();
		fireEvent.click(screen.getByRole("button", { name: "Weiter" }));
		expect(
			screen.getByText("Tag 1", { selector: ".game-time-badge" }),
		).toBeDefined();
		fireEvent.click(
			screen.getByRole("button", { name: /(?:^|, )Sitzplatz 1$/ }),
		);
		fireEvent.click(screen.getByRole("button", { name: /Vergiftet/ }));
		const statusDialog = screen.getByRole("dialog", {
			name: "Zustand bearbeiten",
		});
		fireEvent.change(within(statusDialog).getByLabelText("Notiz"), {
			target: { value: "Während des Speicherns geändert" },
		});
		fireEvent.click(
			within(statusDialog).getByRole("button", { name: "Speichern" }),
		);
		const edited = required(services.session.getLoadedGame()).document;
		const playerId = required(edited.seatOrder[0]);
		expect(edited.time).toEqual({ currentNight: 1, phase: "day" });
		expect(edited.playersById[playerId].statuses[0].note).toBe(
			"Während des Speicherns geändert",
		);
		expect(screen.getByTestId("dirty").textContent).toBe("true");
		const snapshot = JSON.parse(
			new TextDecoder().decode(write.mock.calls[1][1]),
		) as { time: unknown };
		expect(snapshot.time).toEqual({ currentNight: 1, phase: "night" });
		await act(async () => {
			finish();
			if (outcome === "failure")
				await expect(pendingSave).rejects.toMatchObject({ reason: "diskFull" });
			else await pendingSave;
		});
		expect(
			screen.getByText("Tag 1", { selector: ".game-time-badge" }),
		).toBeDefined();
		expect(required(services.session.getLoadedGame()).document.time).toEqual(
			edited.time,
		);
		expect(
			required(services.session.getLoadedGame()).document.playersById,
		).toEqual(edited.playersById);
		expect(screen.getByTestId("dirty").textContent).toBe("true");
		if (outcome === "failure") {
			expect(screen.getByRole("alert").textContent).not.toBe("");
			expect(required(services.session.getLoadedGame()).storageKey).toBe(
				original.storageKey,
			);
		} else if (mode === "saveAs") {
			expect(required(services.session.getLoadedGame()).storageKey).toBe(
				"game_kopie",
			);
		}
		// Continuing and saving the latest state must remain possible after either outcome.
		fireEvent.click(screen.getByRole("button", { name: "Weiter" }));
		expect(
			screen.getByText("Nacht 2", { selector: ".game-time-badge" }),
		).toBeDefined();
		delayWrites = false;
		fireEvent.click(screen.getByRole("button", { name: "Spielmenü öffnen" }));
		fireEvent.click(screen.getByRole("button", { name: "Spiel speichern" }));
		await act(async () => {
			await pendingSave;
		});
		expect(screen.getByTestId("dirty").textContent).toBe("false");
		const current = required(services.session.getLoadedGame());
		const stored = JSON.parse(
			new TextDecoder().decode(files.get(`${current.storageKey}.json`)),
		) as {
			time: unknown;
			players: Array<{ id: string; statuses: Array<{ note: string }> }>;
		};
		expect(stored.time).toEqual({ currentNight: 2, phase: "night" });
		expect(
			required(stored.players.find((player) => player.id === playerId))
				.statuses[0].note,
		).toBe("Während des Speicherns geändert");
	},
);

function Harness({
	services,
	persistence,
	original,
}: {
	services: ReturnType<typeof createGameUseCases>;
	persistence: GamePersistenceService;
	original: LoadedGameDocument;
}) {
	const [loadedGame, setLoadedGame] = useState<LoadedGameDocument | undefined>(
		original,
	);
	const [appScreen, setScreen] = useState<AppScreen>("game");
	if (!loadedGame) throw new Error("Testspiel fehlt");
	return (
		<>
			<output data-testid="dirty">
				{String(services.session.isLoadedGameDirty())}
			</output>
			<AppGameSession
				screen={appScreen}
				setScreen={setScreen}
				loadedGame={loadedGame}
				setLoadedGame={setLoadedGame}
				settings={defaultAppSettings}
				settingsScreen={null}
				foreground
				audio={{ status: "off", startAudio: () => {} }}
				contentLanguage="de"
				resolvedTheme="light"
				reduceMotion
				gameSessionService={services.session}
				gamePersistenceService={persistence}
				goHome={() => {}}
				openSettings={() => {}}
				triggerHapticFeedback={() => {}}
				runDomainAction={(_context, action) => action()}
			/>
		</>
	);
}

function required<T>(value: T | undefined): T {
	if (value === undefined) throw new Error("Erwarteter Testwert fehlt");
	return value;
}
