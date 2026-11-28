import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { AppSettings } from "../application/appSettings";
import type {
	GamePersistenceService,
	GameSessionService,
	LoadedGameDocument,
} from "../application/gameUseCases";
import type { HapticFeedbackKind } from "../application/ports/hapticFeedbackPort";
import type { ResolvedTheme } from "../application/ports/systemThemePort";
import type { ScenarioEditorFactory } from "../application/scenarioEditor";
import { GuiDisplayError } from "./applicationFailurePresentation";
import type { AppScreen, RunAppAction } from "./appTypes";
import { GameScreen } from "./GameScreen";
import { createGuiTranslator } from "./i18n/translate";
import { RoleDistributionFlow } from "./RoleDistributionFlow";
import { RolesForShowingScreen } from "./RolesForShowingScreen";
import { CurrentGameEditorScreen } from "./ScenarioLibrary";
import type { useGameAudio } from "./useGameAudio";

export function AppGameSession({
	setScreen,
	screen,
	loadedGame,
	setLoadedGame,
	settings,
	settingsScreen,
	foreground,
	audio,
	contentLanguage,
	resolvedTheme,
	reduceMotion,
	gameBoardBackgroundSource,
	goHome,
	onSaveAndExit,
	gameSessionService,
	gamePersistenceService,
	runDomainAction,
	scenarioEditorFactory,
	openSettings,
	triggerHapticFeedback,
}: {
	screen: AppScreen;
	setScreen: Dispatch<SetStateAction<AppScreen>>;
	loadedGame: LoadedGameDocument;
	setLoadedGame: Dispatch<SetStateAction<LoadedGameDocument | undefined>>;
	settings: AppSettings;
	settingsScreen: ReactNode;
	foreground: boolean;
	audio: ReturnType<typeof useGameAudio>;
	contentLanguage: string;
	resolvedTheme: ResolvedTheme;
	reduceMotion: boolean;
	gameBoardBackgroundSource?: string;
	goHome: () => void;
	onSaveAndExit?: () => void;
	gameSessionService?: GameSessionService;
	gamePersistenceService?: GamePersistenceService;
	runDomainAction: RunAppAction;
	scenarioEditorFactory?: ScenarioEditorFactory;
	openSettings: (returnTo?: "home" | "game") => void;
	triggerHapticFeedback: (kind: HapticFeedbackKind) => void;
}) {
	const t = createGuiTranslator(contentLanguage);
	const isSettingsOverGame = screen === "settings";
	const isEditorOverGame = screen === "gameEditor";
	const isRoleDistributionOverGame = screen === "roleDistribution";
	const isRolesForShowingOverGame = screen === "rolesForShowing";
	const isGameScreenInactive =
		isSettingsOverGame ||
		isEditorOverGame ||
		isRoleDistributionOverGame ||
		isRolesForShowingOverGame;
	return (
		<>
			<div className="game-screen-layer" inert={isGameScreenInactive}>
				<GameScreen
					game={loadedGame}
					active={!isGameScreenInactive && foreground}
					audio={audio}
					language={contentLanguage}
					theme={resolvedTheme}
					reduceMotion={reduceMotion}
					hideExpiredStatuses={settings.hideExpiredStatuses}
					initialSeatOrderUnlocked={settings.unlockSeatOrderByDefault}
					seatCircleFirstSeatAtTop={settings.seatCircleFirstSeatAtTop}
					seatCircleClockwise={settings.seatCircleClockwise}
					showRoleSymbols={settings.showRoleSymbols}
					seatBoardBackgroundSource={gameBoardBackgroundSource}
					onBack={goHome}
					onSaveAndExit={onSaveAndExit}
					isDirty={gameSessionService?.isLoadedGameDirty() ?? false}
					onSave={async () => {
						if (!gamePersistenceService) return;
						setLoadedGame(await gamePersistenceService.saveLoadedGame());
					}}
					onContinueStorageCommand={async (commandId, decision) => {
						if (!gamePersistenceService)
							throw new GuiDisplayError(t("appError.continueStorageCommand"));
						const result = await gamePersistenceService.continueGameSave(
							commandId,
							decision,
						);
						if (!("status" in result)) setLoadedGame(result);
					}}
					onSuggestSaveAsName={async () => {
						if (!gamePersistenceService)
							throw new GuiDisplayError(t("appError.saveGamesUnavailable"));
						return await gamePersistenceService.suggestLoadedGameSaveAsName();
					}}
					onSaveAs={async (name) => {
						if (!gamePersistenceService)
							throw new GuiDisplayError(t("appError.saveGamesUnavailable"));
						setLoadedGame(await gamePersistenceService.saveLoadedGameAs(name));
					}}
					onSuggestTemplateName={async () => {
						if (!gamePersistenceService)
							throw new GuiDisplayError(t("appError.saveTemplatesUnavailable"));
						return await gamePersistenceService.suggestLoadedGameTemplateName(
							t("scenarios.template"),
						);
					}}
					onSaveAsTemplate={async (name) => {
						if (!gamePersistenceService)
							throw new GuiDisplayError(t("appError.saveTemplatesUnavailable"));
						await gamePersistenceService.saveLoadedGameAsTemplate(name);
					}}
					onExit={() => {
						setLoadedGame(undefined);
						goHome();
					}}
					onManageGameEntities={() => setScreen("gameEditor")}
					onRandomizeRoles={() => setScreen("roleDistribution")}
					onShufflePlayers={() => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.changeSeatOrder"), () =>
							gameSessionService.shuffleLoadedPlayers(),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onEditRolesForShowing={() => setScreen("rolesForShowing")}
					onOpenSettings={() => openSettings("game")}
					onMoveSeat={(command) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.changeSeatOrder"), () =>
							gameSessionService.moveLoadedSeat(command),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onMoveShownRole={(command) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.savePlayer"), () =>
							gameSessionService.moveLoadedShownRole(command),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onShownRoleLongPress={() => triggerHapticFeedback("selection")}
					onChangeShownRole={(command) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.savePlayer"), () =>
							gameSessionService.changeLoadedShownRole(command),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onSavePlayer={(command) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.savePlayer"), () =>
							gameSessionService.saveLoadedPlayer(command),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onDeleteEmptySeat={(seatNumber) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.deleteEmptySeat"), () =>
							gameSessionService.deleteLoadedEmptySeat(seatNumber),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onDeletePlayer={(seatNumber) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("appError.deletePlayer"), () =>
							gameSessionService.deleteLoadedPlayerAtSeat(seatNumber),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onDeleteLogEntry={(logEntryId) => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("common.delete"), () =>
							gameSessionService.deleteLoadedGameLogEntry(logEntryId),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onClearLog={() => {
						if (!gameSessionService) return false;
						const updated = runDomainAction(t("common.delete"), () =>
							gameSessionService.clearLoadedGameLog(),
						);
						if (!updated) return false;
						setLoadedGame(updated);
						return true;
					}}
					onUsePlayerAbility={(
						actorPlayerId,
						targetPlayerId,
						action,
						statusId,
					) => {
						if (!gameSessionService) return { changed: false, logEntry: null };
						const outcome = gameSessionService.useLoadedPlayerAbility(
							actorPlayerId,
							targetPlayerId,
							action,
							statusId,
						);
						if (outcome.result.changed) {
							setLoadedGame(outcome.game);
							triggerHapticFeedback("success");
						}
						return outcome.result;
					}}
					onAdvanceTime={() => {
						if (!gameSessionService) return;
						const updated = runDomainAction(t("appError.advanceTime"), () =>
							gameSessionService.advanceLoadedGameTime(),
						);
						if (updated) {
							setLoadedGame(updated);
							triggerHapticFeedback("selection");
						}
					}}
					onRewindTime={() => {
						if (!gameSessionService) return;
						const updated = runDomainAction(t("appError.rewindTime"), () =>
							gameSessionService.rewindLoadedGameTime(),
						);
						if (updated) {
							setLoadedGame(updated);
							triggerHapticFeedback("warning");
						}
					}}
				/>
			</div>
			{isSettingsOverGame ? (
				<div className="settings-over-game">{settingsScreen}</div>
			) : null}
			{isEditorOverGame ? (
				<div className="editor-over-game">
					<CurrentGameEditorScreen
						editorFactory={scenarioEditorFactory}
						game={loadedGame}
						language={contentLanguage}
						onCancel={() => setScreen("game")}
						onSave={(document) => {
							if (!gameSessionService) {
								throw new GuiDisplayError(t("appError.applyGameChanges"));
							}
							setLoadedGame(
								gameSessionService.replaceLoadedGameWithEditedCopy(document),
							);
						}}
					/>
				</div>
			) : null}
			{isRoleDistributionOverGame ? (
				<div className="role-distribution-over-game">
					<RoleDistributionFlow
						game={loadedGame.document}
						language={contentLanguage}
						onBack={() => setScreen("game")}
						initializeFromAssignments
						confirmOverwrite
						onDistribute={(mode, counts) => {
							if (!gameSessionService)
								throw new GuiDisplayError(t("appError.distributeRoles"));
							const updated =
								mode === "teams"
									? gameSessionService.assignLoadedGameRolesByTeamCounts(counts)
									: gameSessionService.assignLoadedGameRolesByRoleCounts(
											counts,
										);
							setLoadedGame(updated);
							setScreen("game");
						}}
					/>
				</div>
			) : null}
			{isRolesForShowingOverGame && gameSessionService ? (
				<div className="roles-for-showing-over-game">
					<RolesForShowingScreen
						language={contentLanguage}
						model={gameSessionService.getLoadedRolesForShowingEditorModel()}
						onCancel={() => setScreen("game")}
						onCreatePresentation={(draft) =>
							gameSessionService.createLoadedRolesForShowingPresentation(draft)
						}
						onSave={(draft) => {
							setLoadedGame(
								gameSessionService.updateLoadedRolesForShowing(draft),
							);
							setScreen("game");
						}}
					/>
				</div>
			) : null}
		</>
	);
}
