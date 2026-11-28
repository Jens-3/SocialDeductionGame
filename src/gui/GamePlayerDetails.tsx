import { Fragment } from "react";
import {
	changePlayerDraftRole,
	type createGameSeatEditorModel,
} from "../application/gameScreenPresentation";
import type {
	ChangeShownRoleCommand,
	MoveShownRoleCommand,
	SavePlayerCommand,
} from "../application/gameUseCases";
import {
	EditableNameField,
	ManualSeatInput,
	ShownRoleEditor,
} from "./GamePlayerEditors";
import { playerRoleFieldText } from "./gameScreenText";
import { createGuiTranslator } from "./i18n/translate";
export function GamePlayerDetails({
	editorModel,
	selectedSeat,
	language,
	reduceMotion,
	onShownRoleLongPress,
	onSavePlayer,
	onMoveShownRole,
	onChangeShownRole,
	changeSelectedSeat,
	requestSeatAction,
	setEditingStatusId,
}: {
	editorModel: NonNullable<ReturnType<typeof createGameSeatEditorModel>>;
	selectedSeat: number;
	language: string;
	reduceMotion: boolean;
	onShownRoleLongPress: () => void;
	onSavePlayer: (command: SavePlayerCommand) => boolean;
	onMoveShownRole: (command: MoveShownRoleCommand) => boolean;
	onChangeShownRole: (command: ChangeShownRoleCommand) => boolean;
	changeSelectedSeat: (seatNumber: number) => boolean;
	requestSeatAction: (action: "delete" | "add", seatNumber: number) => void;
	setEditingStatusId: (id: string) => void;
}) {
	const t = createGuiTranslator(language);
	return (
		<div className="player-editor">
			<EditableNameField
				language={language}
				key={`${selectedSeat}:${editorModel.playerName}`}
				name={editorModel.playerName}
				onSave={(name) =>
					onSavePlayer({
						originalPlayerId: editorModel.originalPlayerId,
						player: { ...editorModel.player, name },
						seatNumber: selectedSeat,
					})
				}
			/>
			<div className="seat-number-editor">
				<ManualSeatInput
					key={`${editorModel.originalPlayerId}:${editorModel.seatNumber}`}
					label={t("game.manualSeat")}
					seatNumber={editorModel.seatNumber}
					seatCount={editorModel.seatOptions.length}
					onCommit={changeSelectedSeat}
				/>
				<label className="player-editor__field">
					<span>{t("game.selectSeat")}</span>
					<select
						value={editorModel.seatNumber}
						onChange={(event) => changeSelectedSeat(Number(event.target.value))}
					>
						{editorModel.seatOptions.map((seat) => (
							<option value={seat} key={seat}>
								{seat}
							</option>
						))}
					</select>
				</label>
			</div>
			<label className="player-editor__field">
				<span>{t("game.lifeState")}</span>
				<select
					value={editorModel.player.lifeState}
					onChange={(event) =>
						onSavePlayer({
							originalPlayerId: editorModel.originalPlayerId,
							player: {
								...editorModel.player,
								lifeState: event.target.value,
							},
							seatNumber: selectedSeat,
						})
					}
				>
					<option value="alive">{t("game.life.alive")}</option>
					<option value="dead_vote_available">
						{t("game.life.deadVoteAvailable")}
					</option>
					<option value="dead_vote_spent">
						{t("game.life.deadVoteSpent")}
					</option>
					<option value="doubledead_vote_available">
						{t("game.life.doubleDeadVoteAvailable")}
					</option>
					<option value="doubledead_vote_spent">
						{t("game.life.doubleDeadVoteSpent")}
					</option>
				</select>
			</label>
			{editorModel.roleFields.map((roleField) => (
				<Fragment key={roleField.field}>
					<label className="player-editor__field">
						<span>{playerRoleFieldText(roleField.field, t)}</span>
						<select
							value={roleField.value}
							onChange={(event) =>
								onSavePlayer({
									originalPlayerId: editorModel.originalPlayerId,
									player: changePlayerDraftRole(
										editorModel.player,
										roleField.field,
										event.target.value || null,
									),
									seatNumber: selectedSeat,
								})
							}
						>
							<option value="">{t("game.noRole")}</option>
							{roleField.optionGroups.map((group, index) => (
								<optgroup
									label={
										group.kind === "unassigned"
											? t("game.rolesWithoutTeam")
											: (group.label ?? t("game.team"))
									}
									key={`${group.kind}-${group.label ?? index}`}
								>
									{group.options.map((option) => (
										<option value={option.value} key={option.value}>
											{option.label}
										</option>
									))}
								</optgroup>
							))}
						</select>
					</label>
					{roleField.field === "actualRoleId" ? (
						<ShownRoleEditor
							language={language}
							roles={editorModel.shownRoles}
							addOptionGroups={editorModel.shownRoleOptionGroups}
							reduceMotion={reduceMotion}
							onLongPress={onShownRoleLongPress}
							onMove={(fromIndex, toInsertionIndex) =>
								onMoveShownRole({
									playerId: editorModel.originalPlayerId,
									fromIndex,
									toInsertionIndex,
								})
							}
							onChange={(index, roleId) =>
								onChangeShownRole({
									playerId: editorModel.originalPlayerId,
									index,
									roleId,
								})
							}
							onDelete={(index) =>
								onSavePlayer({
									originalPlayerId: editorModel.originalPlayerId,
									player: {
										...editorModel.player,
										roles:
											index === 0
												? changePlayerDraftRole(
														editorModel.player,
														"shownRoleId",
														null,
													).roles
												: {
														...editorModel.player.roles,
														shownRoleIds:
															editorModel.player.roles.shownRoleIds.filter(
																(_, currentIndex) => currentIndex !== index,
															),
													},
									},
									seatNumber: selectedSeat,
								})
							}
							onAdd={(roleId) =>
								onSavePlayer({
									originalPlayerId: editorModel.originalPlayerId,
									player: {
										...editorModel.player,
										roles: {
											...editorModel.player.roles,
											shownRoleIds: [
												...editorModel.player.roles.shownRoleIds,
												roleId,
											],
										},
									},
									seatNumber: selectedSeat,
								})
							}
						/>
					) : null}
				</Fragment>
			))}
			<h3>{t("game.statuses")}</h3>
			<div className="status-editor-list">
				{editorModel.statuses.map((status) => (
					<button
						type="button"
						className="status-editor-card interactive-surface"
						key={status.id}
						onClick={() => setEditingStatusId(status.id)}
					>
						<strong>{status.name}</strong>
						<small>
							{t("game.statusDuration", {
								from: status.fromNight,
								until: status.untilNight ?? t("game.openEnded"),
							})}
						</small>
					</button>
				))}
				<label className="player-editor__field player-editor__new-status">
					<span>{t("game.newStatus")}</span>
					<select
						value=""
						onChange={(event) => {
							if (!event.target.value) return;
							onSavePlayer({
								originalPlayerId: editorModel.originalPlayerId,
								player: {
									...editorModel.player,
									statuses: [
										...editorModel.player.statuses,
										{
											id: "",
											statusId: event.target.value,
											fromNight: 0,
											untilNight: null,
										},
									],
								},
								seatNumber: selectedSeat,
							});
						}}
					>
						<option value="">{t("common.select")}</option>
						{editorModel.statusOptions.map((option) => (
							<option value={option.value} key={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</label>
			</div>
			<button
				type="button"
				className="danger-action player-editor__delete-button"
				onClick={() => requestSeatAction("delete", selectedSeat)}
			>
				{t("game.deletePlayer")}
			</button>
		</div>
	);
}
