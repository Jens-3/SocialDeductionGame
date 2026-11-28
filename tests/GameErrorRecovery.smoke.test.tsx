// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IDBFactory } from "fake-indexeddb";
import { afterEach, expect, it, vi } from "vitest";
import { defaultAppSettings } from "../src/application/appSettings";
import { createGameUseCases } from "../src/application/gameUseCases";
import { renameGame } from "../src/domain/scenarioRenaming";
import { App } from "../src/gui/App";
import { createObjectPersistence } from "../src/persistence/objectPersistence";
import { IndexedDbDataFileStorage } from "../src/storage/indexedDbDataFileStorage";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

it("korrigiert einen ungültigen Spielstandnamen und eine fehlgeschlagene Rollenverteilung im selben Spiel", async () => {
	vi.stubGlobal("indexedDB", new IDBFactory());
	const services = createFixedDomainServices();
	const persistence = createObjectPersistence(
		new IndexedDbDataFileStorage(),
		services,
	);
	const gameUseCases = createGameUseCases(persistence, services);
	const savedGame = renameGame(createTestGame(1), "Smoke-Spiel");
	savedGame.playersById.p_player1?.assignActualRole("r_seer");
	await persistence.write.saveObject(savedGame, { ansiFallbackLocale: "de" });
	const user = userEvent.setup();
	render(
		<App
			gameUseCases={gameUseCases}
			initialSettings={{ ...defaultAppSettings, language: "de" }}
		/>,
	);

	await user.click(screen.getByRole("button", { name: "Spielstand laden" }));
	await user.click(
		await screen.findByRole("button", {
			name: "Weitere Aktionen für Smoke-Spiel",
		}),
	);
	const actions = within(screen.getByRole("dialog", { name: "Smoke-Spiel" }));
	await user.click(actions.getByRole("button", { name: "Umbenennen" }));
	const name = actions.getByRole<HTMLInputElement>("textbox", { name: "Name" });
	await user.clear(name);
	await user.type(name, "   ");
	await user.click(actions.getByRole("button", { name: "Umbenennen" }));
	const renameError = await actions.findByRole("alert");
	expect(renameError.textContent).toContain(
		"Der Spielstand benötigt einen Namen.",
	);
	expect(name.getAttribute("aria-describedby")).toBe(renameError.id);
	expect(name.value).toBe("   ");

	await user.clear(name);
	await user.type(name, "Korrigiertes Smoke-Spiel");
	await user.click(actions.getByRole("button", { name: "Umbenennen" }));
	const renamedGame = await screen.findByRole("button", {
		name: /^Korrigiertes Smoke-Spiel/,
	});
	expect(screen.queryByRole("dialog", { name: "Smoke-Spiel" })).toBeNull();
	await user.click(renamedGame);
	await screen.findByRole("heading", { name: "Korrigiertes Smoke-Spiel" });
	expect(screen.queryByRole("alert")).toBeNull();

	await user.click(screen.getByRole("button", { name: "Spielmenü öffnen" }));
	await user.click(
		screen.getByRole("button", { name: "Rollen zufällig vergeben" }),
	);
	await user.click(
		screen.getByRole("button", { name: /Zufällige Rollen zufällig verteilen/ }),
	);
	await user.click(screen.getByRole("button", { name: "Good verringern" }));
	await user.click(screen.getByRole("button", { name: "Unknown erhöhen" }));
	await user.click(screen.getByRole("button", { name: "Rollen verteilen" }));
	await user.click(
		within(screen.getByRole("alertdialog")).getByRole("button", {
			name: "Rollen neu verteilen",
		}),
	);

	expect(screen.queryByRole("alertdialog")).toBeNull();
	const distributionError = screen.getByRole("alert");
	expect(distributionError.textContent).toContain("das Team hat keine Rollen");
	expect(distributionError.nextElementSibling).toBe(
		screen.getByRole("button", { name: "Rollen verteilen" }),
	);
	expect(screen.getByLabelText("Anzahl Unknown").textContent).toBe("1");

	await user.click(screen.getByRole("button", { name: "Unknown verringern" }));
	await user.click(screen.getByRole("button", { name: "Evil erhöhen" }));
	await user.click(screen.getByRole("button", { name: "Rollen verteilen" }));
	await user.click(
		within(screen.getByRole("alertdialog")).getByRole("button", {
			name: "Rollen neu verteilen",
		}),
	);
	await screen.findByRole("heading", { name: "Korrigiertes Smoke-Spiel" });
	expect(screen.queryByRole("alert")).toBeNull();
	expect(
		gameUseCases.session.getLoadedGame()?.document.playersById.p_player1?.roles
			.actualRoleId,
	).toBe("r_wolf");
});
