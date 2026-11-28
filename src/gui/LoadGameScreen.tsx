import { useEffect, useMemo, useRef, useState } from "react";
import type { ImportDecisionAction } from "../application/applicationDecision";
import { ApplicationOperationError } from "../application/applicationError";
import type {
	GamePersistenceService,
	GameSessionService,
	LoadedGameDocument,
	SavedGameImportResult,
	SavedGameSummary,
} from "../application/gameUseCases";
import { isObjectSaveInterruptedError } from "../application/storageRecovery";
import { sanitizeText } from "../shared/textSanitizer";
import {
	applicationFailureReasonText,
	exportStatus,
	guiErrorText,
	objectStoreReadProblemText,
} from "./applicationFailurePresentation";
import {
	applicationObjectSuccessText,
	downloadRequestedText,
} from "./applicationSuccessPresentation";
import {
	createGuiTranslator,
	type GuiTranslator,
	resolveGuiLocale,
} from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import {
	type SaveRecoveryDecision,
	SaveRecoveryDialog,
	type SaveRecoveryReason,
} from "./SaveRecoveryDialog";
import { TutorialEntry } from "./TutorialScreen";
import {
	type ActionSheetMode,
	useActionSheetFocus,
} from "./useActionSheetFocus";

export type LoadGameScreenProps = {
	gamePersistenceService?: GamePersistenceService;
	gameSessionService?: GameSessionService;
	onLoadGame: (gameId: string) => Promise<void>;
	onBack: () => void;
	currentGameStorageKey?: string;
	onLoadedGameChanged?: (game: LoadedGameDocument) => void;
	language?: string;
	canShare?: boolean;
	waitForAccessibilityWindow?: () => Promise<boolean>;
};

export function LoadGameScreen({
	gamePersistenceService,
	gameSessionService,
	onLoadGame,
	onBack,
	currentGameStorageKey,
	onLoadedGameChanged,
	language = "de",
	canShare = false,
	waitForAccessibilityWindow,
}: LoadGameScreenProps) {
	const t = useMemo(() => createGuiTranslator(language), [language]);
	const [searchText, setSearchText] = useState("");
	const [savedGames, setSavedGames] = useState<SavedGameSummary[]>([]);
	const [isLoadingList, setIsLoadingList] = useState(
		gamePersistenceService !== undefined,
	);
	const [loadingGameId, setLoadingGameId] = useState<string>();
	const [errorMessage, setErrorMessage] = useState<string>();
	const [activeGameStorageKey, setActiveGameStorageKey] = useState<string>();
	const [actionMode, setActionMode] = useState<ActionSheetMode>();
	const {
		formRef: actionFormRef,
		actionsRef,
		listRef,
		titleRef,
		setReturnKey,
		setTransferReturn,
		restoreTransferAction,
	} = useActionSheetFocus(
		actionMode,
		activeGameStorageKey !== undefined,
		waitForAccessibilityWindow,
	);
	const [actionName, setActionName] = useState("");
	const [actionError, setActionError] = useState<string>();
	const [isRunningAction, setIsRunningAction] = useState(false);
	const [fileActionRecovery, setFileActionRecovery] = useState<{
		commandId: string;
		reason: SaveRecoveryReason;
		action: "rename" | "duplicate";
		allowOverwrite: boolean;
	}>();
	const [fileActionRecoveryError, setFileActionRecoveryError] =
		useState<string>();
	const [isResolvingFileAction, setIsResolvingFileAction] = useState(false);
	const resolvingFileActionRef = useRef(false);
	const [importConflict, setImportConflict] =
		useState<Extract<SavedGameImportResult, { status: "decisionRequired" }>>();
	const [isResolvingImport, setIsResolvingImport] = useState(false);
	const resolvingImportRef = useRef(false);
	const [status, setStatus] = useState<{ text: string; withFocus: boolean }>();
	const setStatusMessage = (text?: string, withFocus = false) =>
		setStatus(text ? { text, withFocus } : undefined);
	const importInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		let isActive = true;
		if (!gamePersistenceService) return;

		void gamePersistenceService
			.listObjects("game")
			.then((result) => {
				if (!isActive) return;
				if (result.status === "expectedFailure") {
					setErrorMessage(objectStoreReadProblemText(result.problem, t));
					return;
				}
				setSavedGames(result.metadata);
			})
			.catch((error: unknown) => {
				if (isActive) setErrorMessage(toErrorMessage(error, t));
			})
			.finally(() => {
				if (isActive) setIsLoadingList(false);
			});
		return () => {
			isActive = false;
		};
	}, [gamePersistenceService, t]);

	const normalizedSearch = searchText.trim().toLocaleLowerCase();
	const visibleGames = savedGames.filter((game) =>
		`${game.name} ${game.ruleSetName}`
			.toLocaleLowerCase()
			.includes(normalizedSearch),
	);

	const loadGame = (gameId: string) => {
		setLoadingGameId(gameId);
		setErrorMessage(undefined);
		void onLoadGame(gameId)
			.catch((error: unknown) => setErrorMessage(toErrorMessage(error, t)))
			.finally(() => setLoadingGameId(undefined));
	};
	const activeGame = savedGames.find(
		(game) => (game.storageKey ?? game.id) === activeGameStorageKey,
	);
	const resetActionForm = () => {
		setActionMode(undefined);
		setActionName("");
		setActionError(undefined);
	};
	const closeActionSheet = () => {
		setActiveGameStorageKey(undefined);
		resetActionForm();
	};
	const refreshGames = async () => {
		if (!gamePersistenceService) return;
		const result = await gamePersistenceService.listObjects("game");
		if (result.status === "expectedFailure")
			throw new Error(objectStoreReadProblemText(result.problem, t));
		setSavedGames(result.metadata);
	};
	const beginDuplicate = async (game: SavedGameSummary) => {
		if (!gamePersistenceService) return;
		setErrorMessage(undefined);
		try {
			setActionName(
				await gamePersistenceService.suggestSavedGameCopyName(
					game.storageKey ?? game.id,
				),
			);
			setActionMode("duplicate");
		} catch (error) {
			setErrorMessage(toErrorMessage(error, t));
			closeActionSheet();
		}
	};
	const exportGame = async (
		game: SavedGameSummary,
		action: HTMLButtonElement,
	) => {
		if (!gamePersistenceService) return;
		setErrorMessage(undefined);
		setStatusMessage(undefined);
		try {
			const result = await gamePersistenceService.exportSavedGame(
				game.storageKey ?? game.id,
			);
			const status = exportStatus(result, t);
			if (status === "cancelled") {
				restoreTransferAction(action);
				return;
			}
			const message =
				status === "downloadRequested"
					? downloadRequestedText("game", language)
					: t("scenarios.exported", { name: game.name });
			const announce = (withFocus = false) =>
				setStatusMessage(message, withFocus);
			if (actionsRef.current?.contains(action)) {
				setTransferReturn({
					key: game.storageKey ?? game.id,
					announce,
					description: status === "exported" ? message : undefined,
				});
				closeActionSheet();
			} else announce();
		} catch (error) {
			setErrorMessage(toErrorMessage(error, t));
		}
	};
	const shareGame = async (
		game: SavedGameSummary,
		action: HTMLButtonElement,
	) => {
		if (!gamePersistenceService) return;
		setErrorMessage(undefined);
		setStatusMessage(undefined);
		try {
			const result = await gamePersistenceService.shareSavedGame(
				game.storageKey ?? game.id,
			);
			const status = exportStatus(result, t);
			if (status === "cancelled") {
				restoreTransferAction(action);
				return;
			}
			const announce =
				status === "downloadRequested"
					? () => setStatusMessage(downloadRequestedText("game", language))
					: undefined;
			if (actionsRef.current?.contains(action)) {
				setTransferReturn({ key: game.storageKey ?? game.id, announce });
				closeActionSheet();
			} else announce?.();
		} catch (error) {
			setErrorMessage(toErrorMessage(error, t));
		}
	};
	const submitAction = async (game: SavedGameSummary) => {
		if (!gamePersistenceService || !actionMode) return;
		setIsRunningAction(true);
		setErrorMessage(undefined);
		setActionError(undefined);
		const storageKey = game.storageKey ?? game.id;
		try {
			if (actionMode === "rename") {
				const renamed = await gamePersistenceService.renameSavedGame(
					storageKey,
					actionName,
				);
				setReturnKey(renamed?.storageKey ?? storageKey);
				const current = gameSessionService?.getLoadedGame();
				if (current) onLoadedGameChanged?.(current);
			} else if (actionMode === "duplicate") {
				await gamePersistenceService.duplicateSavedGame(storageKey, actionName);
			} else {
				await gamePersistenceService.deleteSavedGame(storageKey);
				setReturnKey(null);
			}
			await refreshGames().catch((error: unknown) =>
				setErrorMessage(toErrorMessage(error, t)),
			);
			closeActionSheet();
		} catch (error) {
			if (
				actionMode !== "delete" &&
				isObjectSaveInterruptedError(error) &&
				error.commandId
			) {
				closeActionSheet();
				setFileActionRecoveryError(undefined);
				setFileActionRecovery({
					commandId: error.commandId,
					reason: error.reason,
					action: actionMode,
					allowOverwrite:
						actionMode !== "duplicate" ||
						error.file?.fileName !== `${storageKey}.json`,
				});
			} else setActionError(toErrorMessage(error, t));
		} finally {
			setIsRunningAction(false);
		}
	};
	const resolveFileAction = async (decision: SaveRecoveryDecision) => {
		if (
			!gamePersistenceService ||
			!fileActionRecovery ||
			resolvingFileActionRef.current
		)
			return;
		resolvingFileActionRef.current = true;
		setIsResolvingFileAction(true);
		setFileActionRecoveryError(undefined);
		try {
			const result = await gamePersistenceService.continueGameFileAction(
				fileActionRecovery.commandId,
				decision,
			);
			setFileActionRecovery(undefined);
			if (result.status === "saved") {
				if (fileActionRecovery.action === "rename") {
					const current = gameSessionService?.getLoadedGame();
					if (current) onLoadedGameChanged?.(current);
				}
				await refreshGames().catch((error: unknown) =>
					setErrorMessage(toErrorMessage(error, t)),
				);
			}
		} catch (error) {
			const message = toErrorMessage(error, t);
			if (isObjectSaveInterruptedError(error) && error.commandId) {
				setFileActionRecovery({
					...fileActionRecovery,
					commandId: error.commandId,
					reason: error.reason,
				});
				setFileActionRecoveryError(message);
			} else if (
				error instanceof ApplicationOperationError &&
				error.reason === "decisionExpired"
			) {
				setFileActionRecovery(undefined);
				setErrorMessage(message);
			} else {
				setFileActionRecoveryError(message);
			}
		} finally {
			resolvingFileActionRef.current = false;
			setIsResolvingFileAction(false);
		}
	};
	const importGame = async (file: File) => {
		if (!gamePersistenceService) return;
		setErrorMessage(undefined);
		setStatusMessage(undefined);
		const result = await gamePersistenceService.importSavedGame(file);
		if (result.status === "cancelled") return;
		if (result.status === "decisionRequired") {
			setImportConflict(result);
			return;
		}
		setStatusMessage(applicationObjectSuccessText(result, t));
		await refreshGames();
	};
	const resolveImport = async (resolution: ImportDecisionAction) => {
		if (
			!gamePersistenceService ||
			!importConflict ||
			resolvingImportRef.current
		)
			return;
		resolvingImportRef.current = true;
		setIsResolvingImport(true);
		setErrorMessage(undefined);
		try {
			const result = await gamePersistenceService.resolveSavedGameImport(
				importConflict.commandId,
				resolution,
			);
			if (result.status === "decisionRequired") {
				setImportConflict(result);
				return;
			}
			setImportConflict(undefined);
			if (result.status === "imported") {
				setStatusMessage(applicationObjectSuccessText(result, t));
				await refreshGames();
			}
		} catch (error) {
			if (
				error instanceof ApplicationOperationError &&
				error.reason === "decisionExpired"
			)
				setImportConflict(undefined);
			setErrorMessage(toErrorMessage(error, t));
		} finally {
			resolvingImportRef.current = false;
			setIsResolvingImport(false);
		}
	};

	return (
		<main className="app-shell form-shell">
			<section className="form-screen" aria-labelledby="load-game-title">
				<header className="screen-header settings-header">
					<button type="button" className="icon-button" onClick={onBack}>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
						<span className="visually-hidden">{t("common.back")}</span>
					</button>
					<h1 id="load-game-title" ref={titleRef} tabIndex={-1}>
						{t("loadGame.title")}
					</h1>
					<button
						type="button"
						className="text-button"
						disabled={!gamePersistenceService}
						onClick={() => importInputRef.current?.click()}
					>
						{t("common.import")}
					</button>
					<input
						ref={importInputRef}
						type="file"
						accept=".json,.txt,application/json,text/plain"
						hidden
						aria-label={t("common.import")}
						onChange={(event) => {
							const file = event.target.files?.[0];
							if (file)
								void importGame(file).catch((error: unknown) =>
									setErrorMessage(toErrorMessage(error, t)),
								);
							event.target.value = "";
						}}
					/>
				</header>

				<label className="search-field">
					<span className="visually-hidden">{t("loadGame.search")}</span>
					<input
						dir="auto"
						type="search"
						placeholder={t("loadGame.search")}
						value={searchText}
						onChange={(event) =>
							setSearchText(sanitizeText(event.target.value))
						}
					/>
				</label>

				{isLoadingList ? (
					<p className="empty-state">{t("loadGame.reading")}</p>
				) : null}
				{errorMessage && !importConflict ? (
					<p className="load-error" role="alert">
						{errorMessage}
					</p>
				) : null}
				<span className="visually-hidden" role="status">
					{status?.withFocus ? undefined : status?.text}
				</span>
				{status ? (
					<p className="prototype-note" aria-hidden="true">
						{status.text}
					</p>
				) : null}
				{fileActionRecovery ? (
					<SaveRecoveryDialog
						t={t}
						reason={fileActionRecovery.reason}
						error={fileActionRecoveryError}
						busy={isResolvingFileAction}
						allowOverwrite={fileActionRecovery.allowOverwrite}
						keepBothLabel={t(
							fileActionRecovery.action === "rename"
								? "loadGame.renameToAvailableName"
								: "loadGame.duplicateToAvailableName",
						)}
						onClose={() => void resolveFileAction("cancel")}
						onDecision={(decision) => void resolveFileAction(decision)}
					/>
				) : null}
				{importConflict?.decisionKind === "importWriteRecovery" ? (
					<SaveRecoveryDialog
						t={t}
						reason={importConflict.reason}
						error={errorMessage}
						busy={isResolvingImport}
						retryOrCancelOnly
						onClose={() => void resolveImport("cancel")}
						onDecision={(decision) => {
							if (decision === "retry" || decision === "cancel")
								void resolveImport(decision);
						}}
					/>
				) : importConflict ? (
					<ModalDialog
						open
						onClose={() => void resolveImport("cancel")}
						role="alertdialog"
						labelledBy="game-import-conflict-title"
					>
						<h2 id="game-import-conflict-title">
							{importConflict.decisionKind === "serializationRepair"
								? t("loadGame.repairImportQuestion")
								: t("loadGame.alreadyExists")}
						</h2>
						{importConflict.decisionKind === "serializationRepair" ? (
							<p>{applicationFailureReasonText(importConflict.reason, t)}</p>
						) : (
							<p>
								{t("loadGame.existingFile")}: {importConflict.existing.name} ·
								{t("common.schemaVersion")}{" "}
								{importConflict.existing.schemaVersion ?? t("common.unknown")}
								<br />
								{t("loadGame.importedFile")}: {importConflict.imported.name} ·
								{t("common.schemaVersion")}{" "}
								{importConflict.imported.schemaVersion ?? t("common.unknown")}
							</p>
						)}
						<div className="modal-actions">
							{importConflict.availableActions.includes("cancel") ? (
								<button
									type="button"
									data-modal-initial-focus
									disabled={isResolvingImport}
									onClick={() => void resolveImport("cancel")}
								>
									{t("common.cancelImport")}
								</button>
							) : null}
							{importConflict.availableActions
								.filter((action) => action !== "cancel")
								.map((action) => (
									<button
										type="button"
										key={action}
										disabled={isResolvingImport}
										onClick={() => void resolveImport(action)}
									>
										{action === "repair"
											? t("common.tryRepair")
											: action === "keepBoth"
												? t("common.keepBoth")
												: t("loadGame.overwriteExisting")}
									</button>
								))}
						</div>
						{errorMessage ? (
							<p className="load-error" role="alert">
								{errorMessage}
							</p>
						) : null}
					</ModalDialog>
				) : null}

				<ul className="saved-game-list scenario-list" ref={listRef}>
					{visibleGames.map((game) => {
						const storageKey = game.storageKey ?? game.id;
						return (
							<li key={storageKey}>
								<article className="scenario-card saved-game-card">
									<button
										type="button"
										className={`scenario-card__open interactive-surface${
											loadingGameId !== undefined ? " button-disabled" : ""
										}`}
										disabled={loadingGameId !== undefined}
										onClick={() => loadGame(storageKey)}
									>
										<span className="saved-game-card__heading">
											<strong>{game.name}</strong>
											<small>{formatStoredAt(game.storedAt, language)}</small>
										</span>
										<span>
											{game.ruleSetName} ·{" "}
											{t("loadGame.players", { count: game.playerCount })}
										</span>
									</button>
									<footer>
										<small>
											{game.restoredIndex
												? `${t("common.restored", { index: game.restoredIndex })} · `
												: ""}
											{loadingGameId === storageKey
												? t("loadGame.loading")
												: formatGameTime(game, t)}
										</small>
										<button
											type="button"
											className="more-button"
											data-action-key={storageKey}
											aria-label={t("common.moreActionsFor", {
												name: game.name,
											})}
											aria-haspopup="dialog"
											aria-expanded={activeGameStorageKey === storageKey}
											onClick={() => setActiveGameStorageKey(storageKey)}
										>
											•••
										</button>
									</footer>
								</article>
							</li>
						);
					})}
				</ul>

				{!isLoadingList && !errorMessage && visibleGames.length === 0 ? (
					<p className="empty-state">{t("loadGame.noMatches")}</p>
				) : null}
				{activeGame ? (
					<ModalDialog
						open
						onClose={() => {
							if (!isRunningAction) closeActionSheet();
						}}
						className="action-sheet"
						labelledBy="saved-game-actions-title"
					>
						<header>
							<div>
								<small>{t("common.actionsFor")}</small>
								<h2 id="saved-game-actions-title">{activeGame.name}</h2>
							</div>
							<button
								type="button"
								className="sheet-close-button"
								disabled={isRunningAction}
								aria-label={t("common.close")}
								onClick={closeActionSheet}
							>
								×
							</button>
						</header>
						{actionMode ? (
							<form
								ref={actionFormRef}
								className="scenario-card-action-form"
								onSubmit={(event) => {
									event.preventDefault();
									void submitAction(activeGame);
								}}
							>
								{actionMode === "delete" ? (
									<p>
										{t("loadGame.deleteQuestion", { name: activeGame.name })}
									</p>
								) : (
									<label>
										{t("common.name")}
										<input
											dir="auto"
											required
											data-modal-initial-focus
											aria-describedby={
												actionError ? "saved-game-action-error" : undefined
											}
											value={actionName}
											onChange={(event) =>
												setActionName(sanitizeText(event.target.value))
											}
										/>
									</label>
								)}
								{actionError ? (
									<p
										id="saved-game-action-error"
										className="load-error"
										role="alert"
									>
										{actionError}
									</p>
								) : null}
								<div>
									<button
										type="button"
										data-modal-initial-focus={
											actionMode === "delete" || undefined
										}
										disabled={isRunningAction}
										onClick={resetActionForm}
									>
										{t("common.cancel")}
									</button>
									<button
										type="submit"
										disabled={isRunningAction}
										className={
											actionMode === "delete" ? "danger-action" : undefined
										}
									>
										{actionMode === "delete"
											? t("common.deletePermanently")
											: actionMode === "rename"
												? t("common.rename")
												: t("common.duplicate")}
									</button>
								</div>
							</form>
						) : (
							<div
								ref={actionsRef}
								className="action-sheet-action-list action-sheet__actions"
							>
								<button
									type="button"
									data-action-mode="rename"
									onClick={() => {
										setActionName(activeGame.name);
										setActionMode("rename");
									}}
								>
									{t("common.rename")}
								</button>
								<button
									type="button"
									data-action-mode="duplicate"
									onClick={() => void beginDuplicate(activeGame)}
								>
									{t("common.duplicate")}
								</button>
								<button
									type="button"
									onClick={(event) =>
										void exportGame(activeGame, event.currentTarget)
									}
								>
									{t("common.export")}
								</button>
								{canShare ? (
									<button
										type="button"
										onClick={(event) =>
											void shareGame(activeGame, event.currentTarget)
										}
									>
										{t("common.share")}
									</button>
								) : null}
								<button
									type="button"
									data-action-mode="delete"
									disabled={
										currentGameStorageKey ===
										(activeGame.storageKey ?? activeGame.id)
									}
									className={`danger-action${
										currentGameStorageKey ===
										(activeGame.storageKey ?? activeGame.id)
											? " button-disabled"
											: ""
									}`}
									onClick={() => setActionMode("delete")}
								>
									{t("common.delete")}
								</button>
							</div>
						)}
					</ModalDialog>
				) : null}
				<TutorialEntry language={language} />
			</section>
		</main>
	);
}

function formatGameTime(game: SavedGameSummary, t: GuiTranslator): string {
	if (game.phase === "setup") return t("loadGame.setup");
	return t(game.phase === "night" ? "loadGame.night" : "loadGame.day", {
		number: game.currentNight,
	});
}

function formatStoredAt(value: string, language: string): string {
	const date = new Date(value);
	return Number.isNaN(date.getTime())
		? value
		: date.toLocaleString(resolveGuiLocale(language).languageTag);
}

function toErrorMessage(error: unknown, t: GuiTranslator): string {
	return guiErrorText(error, t, t("loadGame.readError"));
}
