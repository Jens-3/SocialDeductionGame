import type { createGuiTranslator } from "./i18n/translate";

export function gameLogEntryText(
	entry: { type: string; text: string; payload?: Record<string, unknown> },
	t: ReturnType<typeof createGuiTranslator>,
): string {
	const payload = entry.payload ?? {};
	const text = (key: string) =>
		t(key as Parameters<typeof t>[0], {
			...Object.fromEntries(
				Object.entries(payload).map(([name, value]) => [
					name,
					logPayloadText(value),
				]),
			),
		});
	switch (entry.type) {
		case "time_advanced":
			if (!payload.oldTime || !payload.newTime) return entry.text;
			return t("game.log.timeAdvanced", {
				oldTime: logTimePayloadLabel(payload.oldTime, t),
				newTime: logTimePayloadLabel(payload.newTime, t),
			});
		case "time_rewound":
			if (!payload.oldTime || !payload.newTime) return entry.text;
			return t("game.log.timeRewound", {
				oldTime: logTimePayloadLabel(payload.oldTime, t),
				newTime: logTimePayloadLabel(payload.newTime, t),
			});
		case "player_life_state_changed":
			return t("game.log.lifeStateChanged", {
				player: logPayloadText(payload.playerName ?? payload.playerId),
				oldState: lifeStateLogLabel(payload.oldStatus, t),
				newState: lifeStateLogLabel(payload.newStatus, t),
			});
		case "player_status_applied": {
			const storedStatus =
				payload.status && typeof payload.status === "object"
					? (payload.status as Record<string, unknown>)
					: undefined;
			return t("game.log.statusApplied", {
				status: logPayloadText(payload.statusName ?? storedStatus?.statusId),
				player: logPayloadText(payload.playerName ?? payload.playerId),
			});
		}
		case "roles_randomly_distributed":
			return t("game.log.rolesDistributed", {
				count: Array.isArray(payload.assignments)
					? payload.assignments.length
					: 0,
			});
		case "selected_roles_randomly_distributed":
			return t("game.log.selectedRolesDistributed", {
				count: Array.isArray(payload.assignments)
					? payload.assignments.length
					: 0,
			});
		case "seat_order_changed":
			switch (payload.action) {
				case "move":
					return text("game.log.seatMoved");
				case "swap":
					return text("game.log.seatsSwapped");
				case "append":
					return text("game.log.playerAppended");
				case "insert":
					return text("game.log.playerInserted");
				case "remove":
					return text("game.log.playerRemoved");
				case "replace":
					return t("game.log.seatOrderChanged");
			}
	}
	return entry.text;
}

function logTimePayloadLabel(
	value: unknown,
	t: ReturnType<typeof createGuiTranslator>,
): string {
	if (!value || typeof value !== "object" || Array.isArray(value)) return "";
	const time = value as Record<string, unknown>;
	const number = typeof time.currentNight === "number" ? time.currentNight : 0;
	if (number === 0 || time.phase === "setup") return t("game.setup");
	return t(time.phase === "day" ? "game.dayNumber" : "game.nightNumber", {
		number,
	});
}

function lifeStateLogLabel(
	value: unknown,
	t: ReturnType<typeof createGuiTranslator>,
): string {
	switch (value) {
		case "alive":
			return t("game.life.alive");
		case "dead_vote_available":
			return t("game.life.deadVoteAvailable");
		case "dead_vote_spent":
			return t("game.life.deadVoteSpent");
		case "doubledead_vote_available":
			return t("game.life.doubleDeadVoteAvailable");
		case "doubledead_vote_spent":
			return t("game.life.doubleDeadVoteSpent");
		default:
			return logPayloadText(value);
	}
}

function logPayloadText(value: unknown): string {
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean")
		return String(value);
	return "";
}
