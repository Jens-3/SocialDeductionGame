// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GamePreparationService } from "../src/application/gamePreparationService";
import { RoleDistributionFlow } from "../src/gui/RoleDistributionFlow";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

afterEach(cleanup);

describe("Gemeinsame Rollenverteilungsoberfläche", () => {
	it.each(["de", "en"])(
		"warnt für Teams ohne Rollen erst ab einem Spieler (%s)",
		(language) => {
			const game = createTestGame(3);
			render(
				<RoleDistributionFlow
					game={game}
					language={language}
					onBack={vi.fn()}
					onDistribute={vi.fn()}
				/>,
			);
			fireEvent.click(
				screen.getByRole("button", {
					name:
						language === "de"
							? /Zufällige Rollen zufällig verteilen/
							: /Distribute random roles randomly/,
				}),
			);
			expect(screen.queryByRole("img")).toBeNull();
			const increaseEmpty = screen.getByRole("button", {
				name: language === "de" ? "Unknown erhöhen" : "Increase Unknown",
			});
			fireEvent.click(increaseEmpty);
			const warning = screen.getByRole("img", {
				name:
					language === "de"
						? /Team „Unknown“.*keine Rollen/
						: /team “Unknown”.*no roles/,
			});
			expect(warning.textContent).toBe("⚠");
			expect(warning.parentElement?.textContent).toContain("Unknown");
			expect(warning.title).toBe(warning.getAttribute("aria-label"));
			fireEvent.click(increaseEmpty);
			expect(screen.getAllByRole("img")).toHaveLength(1);
			const decreaseEmpty = screen.getByRole("button", {
				name: language === "de" ? "Unknown verringern" : "Decrease Unknown",
			});
			fireEvent.click(decreaseEmpty);
			expect(screen.getAllByRole("img")).toHaveLength(1);
			fireEvent.click(decreaseEmpty);
			expect(screen.queryByRole("img")).toBeNull();
			fireEvent.click(
				screen.getByRole("button", {
					name: language === "de" ? "Good erhöhen" : "Increase Good",
				}),
			);
			expect(screen.queryByRole("img")).toBeNull();
		},
	);

	it("bewahrt die Warnung bei mehrfach ausgewählten einzigartigen Rollen", () => {
		render(
			<RoleDistributionFlow
				game={createTestGame(3)}
				onBack={vi.fn()}
				onDistribute={vi.fn()}
			/>,
		);
		fireEvent.click(
			screen.getByRole("button", {
				name: /Ausgewählte Rollen zufällig verteilen/,
			}),
		);
		const increase = screen.getByRole("button", { name: "◆ Seer erhöhen" });
		fireEvent.click(increase);
		expect(screen.queryByRole("img")).toBeNull();
		fireEvent.click(increase);
		expect(
			screen.getByRole("img", {
				name: "Einzigartige Rolle mehrfach ausgewählt",
			}).textContent,
		).toBe("⚠");
		fireEvent.click(screen.getByRole("button", { name: "◆ Seer verringern" }));
		expect(screen.queryByRole("img")).toBeNull();
	});

	it("belegt die aktuelle Teamverteilung vor und bestätigt das Überschreiben", () => {
		const game = createTestGame(3);
		game.playersById.p_player1?.assignActualRole("r_seer");
		game.playersById.p_player2?.assignActualRole("r_villager");
		game.playersById.p_player3?.assignActualRole("r_wolf");
		const onDistribute = vi.fn();
		render(
			<RoleDistributionFlow
				game={game}
				onBack={vi.fn()}
				onDistribute={onDistribute}
				initializeFromAssignments
				confirmOverwrite
			/>,
		);

		expect(
			screen.queryByRole("button", { name: /Rollen manuell verteilen/ }),
		).toBeNull();
		fireEvent.click(
			screen.getByRole("button", {
				name: /Zufällige Rollen zufällig verteilen/,
			}),
		);
		expect(screen.getByLabelText("Anzahl Good").textContent).toBe("2");
		expect(screen.getByLabelText("Anzahl Evil").textContent).toBe("1");
		expect(screen.getByText(/Freie Spieler:/).textContent).toContain("0");

		fireEvent.click(screen.getByRole("button", { name: "Rollen verteilen" }));
		const warning = screen.getByRole("alertdialog");
		expect(warning.textContent).toContain(
			"Bereits vergebene Rollen werden überschrieben.",
		);
		expect(onDistribute).not.toHaveBeenCalled();
		fireEvent.click(
			within(warning).getByRole("button", { name: "Rollen neu verteilen" }),
		);

		expect(onDistribute).toHaveBeenCalledWith("teams", {
			t_good: 2,
			t_evil: 1,
		});
	});

	it("zählt p_empty nicht als freien Spieler", () => {
		const game = createTestGame(3);
		game.seatOrder.splice(1, 0, "p_empty", "p_empty");
		render(
			<RoleDistributionFlow
				game={game}
				onBack={vi.fn()}
				onDistribute={vi.fn()}
			/>,
		);

		fireEvent.click(
			screen.getByRole("button", {
				name: /Zufällige Rollen zufällig verteilen/,
			}),
		);

		expect(screen.getByText(/Freie Spieler:/).textContent).toContain("3");
	});

	it("zeigt während eines laufenden Spiels die verstärkte Warnung", () => {
		const game = createTestGame(1);
		game.playersById.p_player1?.assignActualRole("r_seer");
		game.time = { currentNight: 2, phase: "night" };
		render(
			<RoleDistributionFlow
				game={game}
				onBack={vi.fn()}
				onDistribute={vi.fn()}
				initializeFromAssignments
				confirmOverwrite
			/>,
		);

		fireEvent.click(
			screen.getByRole("button", {
				name: /Ausgewählte Rollen zufällig verteilen/,
			}),
		);
		fireEvent.click(screen.getByRole("button", { name: "Rollen verteilen" }));

		expect(screen.getByRole("alertdialog").textContent).toContain(
			"Das Spiel läuft bereits.",
		);
	});

	it("zeigt in der Auswahl immer das Unicode-Symbol der Rolle mit Fallback", () => {
		const game = createTestGame(3);
		const seer = game.ruleSetSnapshot.roles.find(({ id }) => id === "r_seer");
		const wolf = game.ruleSetSnapshot.roles.find(({ id }) => id === "r_wolf");
		if (!seer || !wolf) throw new Error("Testrollen fehlen.");
		seer.unicodeSymbol = "👁";
		wolf.unicodeSymbol = undefined;
		render(
			<RoleDistributionFlow
				game={game}
				onBack={vi.fn()}
				onDistribute={vi.fn()}
			/>,
		);

		fireEvent.click(
			screen.getByRole("button", {
				name: /Ausgewählte Rollen zufällig verteilen/,
			}),
		);

		expect(screen.getByText("👁 Seer")).toBeDefined();
		expect(screen.getByText("◆ Wolf")).toBeDefined();
	});

	it("zeigt die Rollenverteilung auf Englisch an", () => {
		const game = createTestGame(3);
		render(
			<RoleDistributionFlow
				game={game}
				language="en"
				onBack={vi.fn()}
				onDistribute={vi.fn()}
			/>,
		);

		expect(
			screen.getByRole("heading", { name: "Assign roles randomly" }),
		).toBeDefined();
		fireEvent.click(
			screen.getByRole("button", {
				name: /Distribute random roles randomly/,
			}),
		);
		expect(screen.getByText(/Unassigned players:/).textContent).toContain("3");
		expect(
			screen.getByRole("button", { name: "Distribute roles" }),
		).toBeDefined();
	});

	it.each([false, true])(
		"zeigt ein Team ohne Rollen als lokalisierten Eingabefehler (mit Bestätigung: %s)",
		(confirmOverwrite) => {
			const game = createTestGame(1);
			if (confirmOverwrite)
				game.playersById.p_player1?.assignActualRole("r_seer");
			const unknownTeam = game.ruleSetSnapshot.teams.find(
				(team) => team.id === "t_unknown",
			);
			if (!unknownTeam) throw new Error("Testteam fehlt.");
			unknownTeam.name = "Unbekannt";
			const service = new GamePreparationService(createFixedDomainServices());
			const onDistribute = vi.fn<
				Parameters<typeof RoleDistributionFlow>[0]["onDistribute"]
			>((mode, counts) => {
				service.distributeRoles(game, mode, counts, "de");
			});
			render(
				<RoleDistributionFlow
					game={game}
					onBack={vi.fn()}
					onDistribute={onDistribute}
					confirmOverwrite={confirmOverwrite}
				/>,
			);

			fireEvent.click(
				screen.getByRole("button", {
					name: /Zufällige Rollen zufällig verteilen/,
				}),
			);
			fireEvent.click(
				screen.getByRole("button", { name: "Unbekannt erhöhen" }),
			);
			const distribute = () => {
				fireEvent.click(
					screen.getByRole("button", { name: "Rollen verteilen" }),
				);
				if (confirmOverwrite)
					fireEvent.click(
						within(screen.getByRole("alertdialog")).getByRole("button", {
							name: "Rollen neu verteilen",
						}),
					);
			};
			distribute();

			expect(screen.queryByRole("alertdialog")).toBeNull();
			const error = screen.getByRole("alert");
			expect(error.textContent).toBe(
				"Rollenverteilung fehlgeschlagen: Für Team „Unbekannt“ wurde 1 Spieler angefordert, aber das Team hat keine Rollen.",
			);
			expect(screen.getByLabelText("Anzahl Unbekannt").textContent).toBe("1");
			fireEvent.click(
				screen.getByRole("button", { name: "Unbekannt verringern" }),
			);
			fireEvent.click(screen.getByRole("button", { name: "Good erhöhen" }));
			distribute();
			expect(onDistribute).toHaveBeenCalledTimes(2);
			expect(onDistribute).toHaveBeenLastCalledWith("teams", {
				t_unknown: 0,
				t_good: 1,
			});
			expect(screen.queryByRole("alert")).toBeNull();
			expect(screen.queryByRole("alertdialog")).toBeNull();
		},
	);

	it("zeigt zu wenige verschiedene Rollen auf Englisch als Eingabefehler", () => {
		const game = createTestGame(2);
		const service = new GamePreparationService(createFixedDomainServices());
		render(
			<RoleDistributionFlow
				game={game}
				language="en"
				onBack={vi.fn()}
				onDistribute={(mode, counts) => {
					service.distributeRoles(game, mode, counts, "en");
				}}
			/>,
		);

		fireEvent.click(
			screen.getByRole("button", {
				name: /Distribute random roles randomly/,
			}),
		);
		const increaseEvil = screen.getByRole("button", { name: "Increase Evil" });
		fireEvent.click(increaseEvil);
		fireEvent.click(increaseEvil);
		fireEvent.click(screen.getByRole("button", { name: "Distribute roles" }));

		expect(
			screen.getByText(
				"Role distribution failed: 2 players were requested for team “Evil”, but there is only 1 distinct role and no repeatable role.",
			),
		).toBeDefined();
	});
});
