// @vitest-environment jsdom
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
	createNightAbilityTargets,
	createNightListPresentation,
} from "../src/application/gameScreenPresentation";
import { Player } from "../src/domain/models";
import {
	type PlayerAbilityAction,
	usePlayerAbility,
} from "../src/domain/playerActions";
import { NightList } from "../src/gui/GameNightList";
import { abilityTargetCounts } from "./abilityTargetCountCases";
import { createFixedDomainServices } from "./fixedClock";
import { createTestGame } from "./fixtures";

afterEach(cleanup);

function batchTargetChanges(changeTargets: () => void) {
	// An outer act() alone does not batch select change events: React flushes
	// controlled-input updates after each discrete event. Dispatching the changes
	// within one React event defers that flush until every target has been selected.
	const batch = render(
		<button type="button" onClick={changeTargets}>
			Testziele auswählen
		</button>,
	);
	try {
		fireEvent.click(batch.getByRole("button", { name: "Testziele auswählen" }));
	} finally {
		batch.unmount();
	}
}

function renderNightAction(
	action: PlayerAbilityAction,
	count = 2,
	extraCounts: { killTargetCount?: number; resurrectTargetCount?: number } = {},
) {
	const game = createTestGame();
	// Exercise the ability boundary independently of the new-game player limit.
	for (let seat = 4; seat <= count + 2; seat++) {
		const id = `p_player${seat}`;
		game.playersById[id] = Player.create({ id, name: `Zielspieler ${seat}` });
		game.seatOrder.push(id);
	}
	const services = createFixedDomainServices();
	game.time = { currentNight: 1, phase: "night" };
	const actor = game.playersById.p_player1;
	const target = game.playersById.p_player2;
	const other = game.playersById.p_player3;
	actor.name = "Anna";
	target.name = "Ben";
	other.name = "Clara";
	const role = game.ruleSetSnapshot.roles[0];
	role.night = { first: { order: 1 } };
	role.kills_someone =
		action === "kill" || extraCounts.killTargetCount !== undefined;
	role.resurrect_someone =
		action === "resurrect" || extraCounts.resurrectTargetCount !== undefined;
	role.killTargetCount = extraCounts.killTargetCount ?? count;
	role.resurrectTargetCount = extraCounts.resurrectTargetCount ?? count;
	role.apply_status_effect = action === "apply_status" ? ["d_sleeping"] : [];
	game.statusDefinitionsById.d_sleeping = {
		id: "d_sleeping",
		name: "Schlafend",
		targetCount: count,
	};
	actor.assignActualRole(role.id);
	actor.roles.nightRoleId = role.id;
	if (action === "resurrect") {
		for (const player of Object.values(game.playersById)) {
			if (player.id !== actor.id) player.lifeState = "dead_vote_available";
		}
	}
	const onCheckedChange = vi.fn();
	const onSelectionChange = vi.fn();
	const targetSelectionRef: { current: ((id: string) => void) | undefined } = {
		current: undefined,
	};
	const onUsePlayerAbility = vi.fn(
		(
			actorId: string,
			targetId: string,
			selectedAction: PlayerAbilityAction,
			statusId?: string,
		) =>
			usePlayerAbility(
				game,
				services,
				actorId,
				targetId,
				selectedAction,
				statusId,
			),
	);
	render(
		<NightList
			language="de"
			entries={createNightListPresentation(game)}
			targets={createNightAbilityTargets(game)}
			checkedPlayers={new Set()}
			onCheckedChange={onCheckedChange}
			onUsePlayerAbility={onUsePlayerAbility}
			targetSelectionRef={targetSelectionRef}
			onSelectionChange={onSelectionChange}
		/>,
	);
	fireEvent.click(screen.getByRole("button", { name: role.name }));
	return {
		game,
		actor,
		target,
		other,
		onUsePlayerAbility,
		onCheckedChange,
		onSelectionChange,
		targetSelectionRef,
	};
}

it.each(
	(["apply_status", "resurrect", "kill"] as const).flatMap((action) =>
		abilityTargetCounts.map((count) => ({ action, count })),
	),
)(
	"wendet $action mit Zielanzahl $count ausschließlich auf die gewählten Personen an",
	({ action, count }) => {
		const {
			game,
			actor,
			onUsePlayerAbility,
			onCheckedChange,
			onSelectionChange,
		} = renderNightAction(action, count);
		const selects = screen.getAllByRole<HTMLSelectElement>("combobox");
		const targetSelects = selects.filter(
			(select) => select.getAttribute("aria-label") !== "Aktion",
		);
		expect(targetSelects).toHaveLength(count);
		const execute = screen.getByRole<HTMLButtonElement>("button", {
			name: "Ausführen",
		});
		if (count === 0) {
			expect(execute.disabled).toBe(true);
			fireEvent.click(execute);
			expect(onUsePlayerAbility).not.toHaveBeenCalled();
			expect(onCheckedChange).not.toHaveBeenCalled();
			expect(game.log).toHaveLength(0);
			return;
		}
		const selected = game.seatOrder
			.slice(1, count + 1)
			.map((id) => game.playersById[id]);
		const unselected = [actor, game.playersById[game.seatOrder[count + 1]]];
		const untouched = structuredClone(unselected);
		batchTargetChanges(() => {
			for (const [index, player] of selected.entries()) {
				fireEvent.change(targetSelects[index], {
					target: { value: player.id },
				});
			}
		});
		expect(targetSelects.map((select) => select.value)).toEqual(
			selected.map(({ id }) => id),
		);
		if (count > 1) {
			const second = targetSelects[1];
			expect(
				Array.from(second.options).find(
					(option) => option.value === selected[0].id,
				)?.disabled,
			).toBe(true);
			fireEvent.change(second, { target: { value: selected[0].id } });
			expect(second.value).toBe(selected[1].id);
		}
		expect(onUsePlayerAbility).not.toHaveBeenCalled();
		fireEvent.click(execute);
		expect(onUsePlayerAbility.mock.calls).toEqual(
			selected.map((player) => [
				actor.id,
				player.id,
				action,
				action === "apply_status" ? "d_sleeping" : undefined,
			]),
		);
		for (const player of selected) {
			expect(player.lifeState).toBe(
				action === "kill" ? "dead_vote_available" : "alive",
			);
			expect(player.statuses).toHaveLength(action === "apply_status" ? 1 : 0);
			if (action === "apply_status") {
				expect(player.statuses[0]).toMatchObject({
					statusId: "d_sleeping",
					source: { playerId: actor.id },
				});
				expect(player.statuses[0]).not.toHaveProperty("targetCount");
			}
		}
		expect(structuredClone(unselected)).toEqual(untouched);
		expect(game.log).toHaveLength(count);
		const result = screen.getByRole("status").textContent;
		for (const player of selected) expect(result).toContain(player.name);
		for (const select of selects) expect(select.disabled).toBe(true);
		expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(actor.id, true);
		expect(onSelectionChange).toHaveBeenLastCalledWith({
			actorId: actor.id,
			targetIds: selected.map(({ id }) => id),
			locked: true,
		});
		fireEvent.click(screen.getByRole("button", { name: "Zurück" }));
		expect(onUsePlayerAbility).toHaveBeenCalledTimes(count);
	},
	15000,
);

it("erlaubt weniger Ziele als die konfigurierte Anzahl", () => {
	const { target, other, onUsePlayerAbility } = renderNightAction("kill", 3);
	expect(screen.getAllByRole("combobox")).toHaveLength(4);
	fireEvent.change(screen.getByRole("combobox", { name: "Ziel 1" }), {
		target: { value: target.id },
	});
	fireEvent.click(screen.getByRole("button", { name: "Ausführen" }));
	expect(onUsePlayerAbility).toHaveBeenCalledTimes(1);
	expect(target.lifeState).toBe("dead_vote_available");
	expect(other.lifeState).toBe("alive");
});

it("behält bei teilweise wirkungsloser Heilung Warnung und erfolgreiche Ergebnisse", () => {
	const { actor, target, other, onUsePlayerAbility, onCheckedChange } =
		renderNightAction("resurrect");
	// Anna lebt bereits; Clara kann wiederbelebt werden.
	fireEvent.change(screen.getByRole("combobox", { name: "Ziel 2" }), {
		target: { value: other.id },
	});
	fireEvent.click(screen.getByRole("button", { name: "Ausführen" }));
	expect(screen.getByRole("alert").textContent).toBeTruthy();
	expect(screen.getByRole("status").textContent).toContain("Clara");
	expect(other.lifeState).toBe("alive");
	expect(target.lifeState).toBe("dead_vote_available");
	expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(actor.id, true);
	fireEvent.click(screen.getByRole("button", { name: "Zurück" }));
	expect(onUsePlayerAbility).toHaveBeenCalledTimes(2);
});

it("passt die Zielauswahl beim Wechsel zwischen Fähigkeiten mit 0, 1 und 2 Zielen an", () => {
	const { actor, target, other } = renderNightAction("apply_status", 2, {
		killTargetCount: 0,
		resurrectTargetCount: 1,
	});
	const action = screen.getByRole("combobox", { name: "Aktion" });
	expect(screen.getAllByRole("combobox")).toHaveLength(1);
	fireEvent.change(action, { target: { value: "resurrect" } });
	expect(
		screen.getByRole<HTMLSelectElement>("combobox", { name: "Zielspieler" })
			.value,
	).toBe(actor.id);
	fireEvent.change(action, { target: { value: "status:d_sleeping" } });
	fireEvent.change(screen.getByRole("combobox", { name: "Ziel 1" }), {
		target: { value: target.id },
	});
	fireEvent.change(screen.getByRole("combobox", { name: "Ziel 2" }), {
		target: { value: other.id },
	});
	fireEvent.change(action, { target: { value: "resurrect" } });
	expect(
		screen.getByRole<HTMLSelectElement>("combobox", { name: "Zielspieler" })
			.value,
	).toBe(target.id);
	expect(screen.queryByRole("combobox", { name: "Ziel 2" })).toBeNull();
	fireEvent.change(action, { target: { value: "status:d_sleeping" } });
	expect(
		screen.getByRole<HTMLSelectElement>("combobox", { name: "Ziel 2" }).value,
	).toBe("");
});

it("übernimmt Sitzkreisziele in die fokussierte Auswahl und verhindert doppelte Ziele", () => {
	const { actor, other, targetSelectionRef } = renderNightAction("kill");
	const second = screen.getByRole<HTMLSelectElement>("combobox", {
		name: "Ziel 2",
	});
	fireEvent.focus(second);
	act(() => targetSelectionRef.current?.(other.id));
	expect(second.value).toBe(other.id);
	act(() => targetSelectionRef.current?.(actor.id));
	expect(second.value).toBe(other.id);
	fireEvent.click(screen.getByRole("button", { name: "Ausführen" }));
	expect(targetSelectionRef.current).toBeUndefined();
});
