import type { PlayerOverviewEntry } from "../application/playerOverview";
import { createGuiTranslator } from "./i18n/translate";

export function PlayerOverviewTable({
	language,
	entries,
	selectedSeat,
	nightSelection,
	onSelectPlayer,
}: {
	language: string;
	entries: PlayerOverviewEntry[];
	selectedSeat?: number;
	nightSelection?: { actorId: string; targetIds: string[]; locked: boolean };
	onSelectPlayer: (playerId: string, seatNumber: number | null) => void;
}) {
	const t = createGuiTranslator(language);
	return (
		<div className="player-overview-board">
			<table
				className="player-overview-table"
				aria-label={t("game.playerOverview")}
			>
				<thead>
					<tr>
						<th scope="col">{t("game.overview.seat")}</th>
						<th scope="col">{t("game.player")}</th>
						<th scope="col">{t("game.overview.role")}</th>
						<th scope="col">{t("game.statuses")}</th>
					</tr>
				</thead>
				<tbody>
					{entries.map((entry) => {
						const isSource = entry.playerId === nightSelection?.actorId;
						const isTarget =
							nightSelection?.targetIds.includes(entry.playerId) ?? false;
						const nightMarker =
							isSource && isTarget
								? t("game.sourceAndTarget")
								: isSource
									? t("game.source")
									: isTarget
										? t("game.target")
										: undefined;
						return (
							<tr
								key={entry.playerId}
								className={`${selectedSeat === entry.seatNumber ? "player-overview-row--selected " : ""}${isSource ? "player-overview-row--night-source " : ""}${isTarget ? "player-overview-row--night-target " : ""}${nightSelection?.locked && (isSource || isTarget) ? "player-overview-row--night-locked" : ""}`}
								onClick={() => onSelectPlayer(entry.playerId, entry.seatNumber)}
							>
								<td>{entry.seatNumber ?? "–"}</td>
								<td>
									<button
										type="button"
										className="player-overview-row-action"
										aria-label={t("game.overview.playerAccessible", {
											name: entry.playerName,
											seat: entry.seatNumber ?? t("common.unknown"),
											marker: nightMarker ? `, ${nightMarker}` : "",
										})}
									>
										<span aria-hidden="true">
											{formatPlayerLifeState(entry.lifeState, t).icon}
										</span>{" "}
										<bdi>{entry.playerName}</bdi>
										{nightMarker ? (
											<small className="player-overview-night-marker">
												{nightMarker}
											</small>
										) : null}
									</button>
									<small>
										{formatPlayerLifeState(entry.lifeState, t).label}
									</small>
								</td>
								<td>
									<span>
										<bdi>{entry.actualRole.roleName ?? "–"}</bdi>
									</span>
									{entry.actualRole.teamName ? (
										<small>
											<bdi>{entry.actualRole.teamName}</bdi>
										</small>
									) : null}
									{entry.shownRole?.roleName ? (
										<small>
											{t("game.overview.shownRole", {
												role: entry.shownRole.roleName,
											})}
										</small>
									) : null}
									{entry.nightRole?.roleName ? (
										<small>
											{t("game.overview.nightRole", {
												role: entry.nightRole.roleName,
											})}
										</small>
									) : null}
								</td>
								<td>
									{entry.activeStatuses.length > 0
										? entry.activeStatuses
												.map((status) => status.name)
												.join(", ")
										: "–"}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

function formatPlayerLifeState(
	lifeState: PlayerOverviewEntry["lifeState"],
	t: ReturnType<typeof createGuiTranslator>,
): {
	icon: string;
	label: string;
} {
	switch (lifeState) {
		case "alive":
			return { icon: "●", label: t("game.life.aliveShort") };
		case "dead_vote_available":
			return { icon: "✝", label: t("game.life.deadVoteAvailableShort") };
		case "dead_vote_spent":
			return { icon: "✝", label: t("game.life.deadVoteSpentShort") };
		case "doubledead_vote_available":
			return { icon: "✝✝", label: t("game.life.doubleDeadVoteAvailableShort") };
		case "doubledead_vote_spent":
			return { icon: "✝✝", label: t("game.life.doubleDeadVoteSpentShort") };
	}
}
