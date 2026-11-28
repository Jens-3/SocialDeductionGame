import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
	createNightAbilityTargets,
	createNightListPresentation,
} from "../application/gameScreenPresentation";
import type {
	PlayerAbilityAction,
	PlayerActionResult,
} from "../application/gameUseCases";
import { gameLogEntryText } from "./gameLogPresentation";
import { createGuiTranslator } from "./i18n/translate";
import { playerActionWarningText } from "./playerActionWarningPresentation";

export function NightList({
	language,
	entries,
	targets,
	checkedPlayers,
	onCheckedChange,
	onUsePlayerAbility,
	targetSelectionRef,
	onSelectionChange,
}: {
	language: string;
	entries: ReturnType<typeof createNightListPresentation>;
	targets: ReturnType<typeof createNightAbilityTargets>;
	checkedPlayers: Set<string>;
	onCheckedChange: (playerId: string, checked: boolean) => void;
	onUsePlayerAbility: (
		actorPlayerId: string,
		targetPlayerId: string,
		action: PlayerAbilityAction,
		statusId?: string,
	) => PlayerActionResult;
	targetSelectionRef: {
		current: ((playerId: string) => void) | undefined;
	};
	onSelectionChange: (
		selection:
			| { actorId: string; targetIds: string[]; locked: boolean }
			| undefined,
	) => void;
}) {
	const t = createGuiTranslator(language);
	const [actorId, setActorId] = useState<string>();
	const [abilityKey, setAbilityKey] = useState("");
	const [targetIds, setTargetIds] = useState<string[]>([]);
	const [activeTargetIndex, setActiveTargetIndex] = useState(0);
	const [completedAction, setCompletedAction] =
		useState<PlayerActionResult[]>();
	const executed = completedAction !== undefined;
	const [warning, setWarning] = useState<string>();
	const actorButtonRef = useRef<HTMLButtonElement>(null);
	const actionSelectRef = useRef<HTMLSelectElement>(null);
	const resultBackRef = useRef<HTMLButtonElement>(null);
	const actor = entries.find((entry) => entry.playerId === actorId);
	const actorLabel = actor ? `${actor.seatNumber} ${actor.playerName}` : "";
	const selectedAbility = actor?.abilityOptions.find(
		(option) => option.key === abilityKey,
	);
	const targetCount = selectedAbility?.targetCount ?? 1;
	const chosenTargets = targetIds.filter(Boolean);
	// Slot identities remain stable when a selection changes or the count grows.
	const targetSlots = targetIds.map((targetId, position) => ({
		slot: `target:${position}`,
		targetId,
	}));
	useLayoutEffect(() => {
		if (!actorId) {
			actorButtonRef.current?.focus();
			actorButtonRef.current = null;
		} else if (executed) {
			const backButton = resultBackRef.current;
			backButton?.focus({ preventScroll: true });
			backButton?.scrollIntoView?.({
				behavior: "instant",
				block: "nearest",
				inline: "nearest",
			});
		} else {
			actionSelectRef.current?.focus();
		}
	}, [actorId, executed]);
	useEffect(() => {
		targetSelectionRef.current =
			actorId && !executed
				? (playerId) => {
						if (!targets.some((target) => target.playerId === playerId)) return;
						if (targetCount === 0) return;
						setTargetIds((current) => {
							if (
								current.some(
									(id, index) => id === playerId && index !== activeTargetIndex,
								)
							)
								return current;
							return current.map((id, index) =>
								index === activeTargetIndex ? playerId : id,
							);
						});
						setWarning(undefined);
					}
				: undefined;
		return () => {
			targetSelectionRef.current = undefined;
		};
	}, [
		actorId,
		executed,
		targetSelectionRef,
		targets,
		targetCount,
		activeTargetIndex,
	]);
	useEffect(() => {
		onSelectionChange(
			actorId && targetIds.some(Boolean)
				? { actorId, targetIds: targetIds.filter(Boolean), locked: executed }
				: undefined,
		);
	}, [actorId, executed, onSelectionChange, targetIds]);
	const openActor = (playerId: string) => {
		const entry = entries.find((candidate) => candidate.playerId === playerId);
		setActorId(playerId);
		setAbilityKey(entry?.abilityOptions[0]?.key ?? "");
		const count = entry?.abilityOptions[0]?.targetCount ?? 1;
		setTargetIds(
			Array.from({ length: count }, (_, index) =>
				index === 0 ? (targets[0]?.playerId ?? "") : "",
			),
		);
		setActiveTargetIndex(0);
		setCompletedAction(undefined);
		setWarning(undefined);
	};
	const closeActor = () => {
		setActorId(undefined);
		setCompletedAction(undefined);
		setWarning(undefined);
	};
	const executeAction = () => {
		if (!actor || !selectedAbility || chosenTargets.length === 0) return;
		const results = chosenTargets.map((targetId) =>
			onUsePlayerAbility(
				actor.playerId,
				targetId,
				selectedAbility.action,
				selectedAbility.statusId,
			),
		);
		const warnings = results.flatMap((result, index) => {
			if (result.changed) return [];
			const text = result.warning
				? playerActionWarningText(result.warning, t)
				: t("game.night.noEffect");
			const target = targets.find(
				(candidate) => candidate.playerId === chosenTargets[index],
			);
			return [
				chosenTargets.length > 1 && target
					? `${target.playerName}: ${text}`
					: text,
			];
		});
		if (results.some((result) => result.changed)) {
			onCheckedChange(actor.playerId, true);
			setCompletedAction(results);
		}
		setWarning(warnings.length > 0 ? warnings.join(" ") : undefined);
	};

	if (entries.length === 0) {
		return <p>{t("game.night.noActiveRoles")}</p>;
	}
	return (
		<div className="night-list-container">
			{actor ? (
				<section
					className="night-action"
					aria-label={t("game.night.actionFor", { player: actorLabel })}
				>
					<strong>
						<bdi>{actorLabel}</bdi> (
						<bdi>{actor.actualRoleName ?? t("game.noRole")}</bdi>)
					</strong>
					<div className="night-action__fields">
						<select
							ref={actionSelectRef}
							aria-label={t("game.night.action")}
							value={abilityKey}
							disabled={executed}
							onChange={(event) => {
								const key = event.target.value;
								const count =
									actor.abilityOptions.find((option) => option.key === key)
										?.targetCount ?? 1;
								setAbilityKey(key);
								setTargetIds((current) =>
									Array.from({ length: count }, (_, index) =>
										count === 1
											? current[index] || targets[0]?.playerId || ""
											: (current[index] ?? ""),
									),
								);
								setActiveTargetIndex(0);
								setWarning(undefined);
							}}
						>
							{actor.abilityOptions.map((option) => (
								<option key={option.key} value={option.key}>
									{nightAbilityOptionText(option, t)}
								</option>
							))}
						</select>
						{targetCount > 0 ? (
							<span>{t("game.night.on")}</span>
						) : (
							<span>{t("game.night.zeroTargets")}</span>
						)}
						{targetSlots.map(({ slot, targetId }, index) => (
							<label key={slot}>
								{targetCount > 1
									? t("game.night.targetNumber", { number: index + 1 })
									: null}
								<select
									aria-label={
										targetCount === 1
											? t("game.night.targetPlayer")
											: t("game.night.targetNumber", { number: index + 1 })
									}
									value={targetId}
									disabled={executed}
									onFocus={() => setActiveTargetIndex(index)}
									onChange={(event) => {
										const value = event.target.value;
										if (
											value &&
											targetIds.some(
												(id, otherIndex) =>
													otherIndex !== index && id === value,
											)
										)
											return;
										setTargetIds((current) =>
											current.map((id, otherIndex) =>
												index === otherIndex ? value : id,
											),
										);
										setActiveTargetIndex(index);
										setWarning(undefined);
									}}
								>
									{targetCount > 1 ? (
										<option value="">{t("game.night.noTarget")}</option>
									) : null}
									{targets.map((target) => (
										<option
											key={target.playerId}
											value={target.playerId}
											disabled={targetIds.some(
												(id, otherIndex) =>
													otherIndex !== index && id === target.playerId,
											)}
										>
											{`${target.seatNumber} – ${target.playerName}${target.isDead ? " ☠" : ""}`}
										</option>
									))}
								</select>
							</label>
						))}
					</div>
					{warning ? (
						<p className="night-action__warning" role="alert">
							{warning}
						</p>
					) : null}
					<div
						className={
							completedAction?.some((result) => result.logEntry)
								? undefined
								: "visually-hidden"
						}
						role="status"
						dir="auto"
					>
						{completedAction
							?.map((result) =>
								result.logEntry ? gameLogEntryText(result.logEntry, t) : "",
							)
							.filter(Boolean)
							.join(" ") ?? ""}
					</div>
					<div className="night-action__buttons">
						<button
							ref={resultBackRef}
							type="button"
							disabled={
								!executed && (!selectedAbility || chosenTargets.length === 0)
							}
							onClick={executed ? closeActor : executeAction}
						>
							{t(executed ? "common.back" : "game.night.execute")}
						</button>
						{!executed ? (
							<button type="button" onClick={closeActor}>
								{t("common.cancel")}
							</button>
						) : null}
					</div>
				</section>
			) : null}
			<ul className="night-list">
				{entries.map((entry) => (
					<li key={entry.playerId}>
						<label>
							<input
								type="checkbox"
								checked={checkedPlayers.has(entry.playerId)}
								onKeyDown={(event) => {
									if (event.key !== "Enter") return;
									event.preventDefault();
									if (!event.repeat) event.currentTarget.click();
								}}
								onChange={(event) =>
									onCheckedChange(entry.playerId, event.target.checked)
								}
							/>
							<span>
								{entry.seatNumber} <bdi>{entry.playerName}</bdi>:{" "}
								{entry.actualRoleDiffers
									? `${entry.shownRoleName ?? t("game.noRole")} (`
									: null}
								{entry.abilityOptions.length > 0 ? (
									<button
										type="button"
										className="night-list__role-button"
										onClick={(event) => {
											event.preventDefault();
											actorButtonRef.current = event.currentTarget;
											if (actorId === entry.playerId && !executed) {
												actionSelectRef.current?.focus();
											}
											openActor(entry.playerId);
										}}
									>
										{entry.actualRoleName ?? t("game.noRole")}
									</button>
								) : (
									(entry.actualRoleName ?? t("game.noRole"))
								)}
								{entry.actualRoleDiffers ? ")" : null}
							</span>
							{entry.isDead ? (
								<span role="img" aria-label={t("game.life.dead")}>
									☠
								</span>
							) : null}
						</label>
					</li>
				))}
			</ul>
		</div>
	);
}

function nightAbilityOptionText(
	option: {
		action: "kill" | "resurrect" | "apply_status";
		statusName?: string;
		statusId?: string;
	},
	t: ReturnType<typeof createGuiTranslator>,
): string {
	switch (option.action) {
		case "kill":
			return t("game.night.kill");
		case "resurrect":
			return t("game.night.resurrect");
		case "apply_status":
			return option.statusName ?? option.statusId ?? t("game.status");
	}
}
