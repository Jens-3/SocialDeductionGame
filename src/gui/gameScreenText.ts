import type { createGameTimePresentation } from "../application/gameScreenPresentation";
import type { createGuiTranslator } from "./i18n/translate";

export function readGameTime(document: unknown): {
	currentNight: number;
	phase: "setup" | "night" | "day";
} {
	if (typeof document !== "object" || document === null)
		return { currentNight: 0, phase: "setup" };
	const time = (document as { time?: unknown }).time;
	if (typeof time !== "object" || time === null)
		return { currentNight: 0, phase: "setup" };
	const currentNight = (time as { currentNight?: unknown }).currentNight;
	const phase = (time as { phase?: unknown }).phase;
	return {
		currentNight: typeof currentNight === "number" ? currentNight : 0,
		phase:
			phase === "night" || phase === "day" || phase === "setup"
				? phase
				: "setup",
	};
}

export function gameTimePresentationText(
	time: ReturnType<typeof createGameTimePresentation>,
	t: ReturnType<typeof createGuiTranslator>,
): string {
	switch (time.phase) {
		case "setup":
			return t("game.setup");
		case "day":
			return t("game.dayNumber", { number: time.currentNight });
		case "night":
			return t("game.nightNumber", { number: time.currentNight });
	}
}

export function playerRoleFieldText(
	field: "actualRoleId" | "shownRoleId" | "nightRoleId" | "claimedRoleId",
	t: ReturnType<typeof createGuiTranslator>,
): string {
	switch (field) {
		case "actualRoleId":
			return t("game.role.actual");
		case "shownRoleId":
			return t("game.role.shown");
		case "nightRoleId":
			return t("game.role.night");
		case "claimedRoleId":
			return t("game.role.claimed");
	}
}
