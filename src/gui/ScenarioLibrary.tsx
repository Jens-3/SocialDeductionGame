import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ImportDecisionAction } from "../application/applicationDecision";
import { ApplicationOperationError } from "../application/applicationError";
import type {
	GamePersistenceService,
	GameState,
} from "../application/gameUseCases";
import type {
	LibraryBrowseService,
	RenameScenarioRequest,
	RuleSet,
	ScenarioImportResult,
	ScenarioImportService,
	ScenarioManagementService,
} from "../application/libraryUseCases";
import type { RuleSetExportService } from "../application/ruleSetExportService";
import {
	createUniqueScenarioId,
	createUniqueScenarioIdentity,
	type ScenarioEditorFactory,
	type ScenarioEditorSession,
	suggestScenarioCopy,
} from "../application/scenarioEditor";
import {
	getObjectSerializationErrorDetails,
	getScenarioDisplayName,
} from "../application/scenarioPresentation";
import { sanitizeText } from "../shared/textSanitizer";
import {
	applicationFailureReasonText,
	exportStatus,
	GuiDisplayError,
	guiErrorText,
	objectReadProblemText,
	objectStoreReadProblemText,
} from "./applicationFailurePresentation";
import {
	applicationObjectSuccessText,
	downloadRequestedText,
} from "./applicationSuccessPresentation";
import { useBackHandler } from "./backNavigation";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { SaveRecoveryDialog } from "./SaveRecoveryDialog";
import { ScenarioDetailScreen } from "./ScenarioDetailScreen";
import {
	formatRuleSetMetadata,
	isGameState,
	requireEditorFactory,
	type ScenarioSummary,
	type ScenarioType,
} from "./scenarioLibraryShared";
import {
	type ActionSheetMode,
	useActionSheetFocus,
} from "./useActionSheetFocus";
import { useClickCooldown } from "./useClickCooldown";
import { useScenarioSaveRecovery } from "./useScenarioSaveRecovery";

export { CurrentGameEditorScreen } from "./CurrentGameEditorScreen";

export type ScenarioLibraryProps = {
	editorFactory?: ScenarioEditorFactory;
	language?: string;
	active?: boolean;
	onBack: () => void;
	libraryBrowseService?: LibraryBrowseService;
	scenarioImportService?: ScenarioImportService;
	scenarioManagementService?: ScenarioManagementService;
	ruleSetExportService?: RuleSetExportService;
	gamePersistenceService?: GamePersistenceService;
	onStartScenario?: (type: ScenarioType, sourceKey: string) => void;
	canShare?: boolean;
	waitForAccessibilityWindow?: () => Promise<boolean>;
};

type ScenarioFilter = "all" | ScenarioType;
const filters: ScenarioFilter[] = ["all", "ruleSet", "template"];

function createRenameScenarioRequest(
	type: ScenarioType,
	oldId: string,
	newName: string,
	document: RuleSet | GameState,
): RenameScenarioRequest {
	if (type === "ruleSet") {
		if (isGameState(document))
			throw new Error("Der Regelwerk-Editor lieferte eine Vorlage.");
		return { type, oldId, newName, document };
	}
	if (!isGameState(document))
		throw new Error("Der Vorlagen-Editor lieferte ein Regelwerk.");
	return { type, oldId, newName, document };
}

async function readScenarioItems(
	libraryBrowseService?: LibraryBrowseService,
	gamePersistenceService?: GamePersistenceService,
	language = "de",
): Promise<ScenarioSummary[]> {
	const t = createGuiTranslator(language);
	const [ruleSetResult, templateResult] = await Promise.all([
		libraryBrowseService?.listObjects("ruleSet"),
		gamePersistenceService?.listObjects("template"),
	]);
	if (ruleSetResult?.status === "expectedFailure")
		throw new Error(objectStoreReadProblemText(ruleSetResult.problem, t));
	if (templateResult?.status === "expectedFailure")
		throw new Error(objectStoreReadProblemText(templateResult.problem, t));
	const ruleSets = ruleSetResult?.metadata ?? [];
	const ruleSetProblems = ruleSetResult?.problems ?? [];
	const templates = templateResult?.metadata ?? [];
	return [
		...ruleSets.map((entry) => ({
			storageKey: entry.id,
			id: entry.id,
			name: entry.name,
			names: { [language]: entry.name },
			type: "ruleSet" as const,
			metadata: formatRuleSetMetadata(t, {
				version: entry.version,
				teams: entry.teamCount,
				roles: entry.roleCount,
			}),
			detail: "Library",
		})),
		...ruleSetProblems.map((problem) => ({
			storageKey: problem.id,
			id: problem.id,
			name: problem.id,
			names: { [language]: problem.id },
			type: "ruleSet" as const,
			metadata: t("scenarios.invalidRuleSet"),
			detail: objectReadProblemText(problem, t),
		})),
		...templates.map((entry) => ({
			storageKey: entry.storageKey ?? entry.id,
			id: entry.id,
			...(entry.restoredIndex ? { restoredIndex: entry.restoredIndex } : {}),
			name: entry.name,
			names: { [language]: entry.name },
			type: "template" as const,
			metadata: t("scenarios.templateMetadata", {
				count: entry.playerCount,
				ruleSet: entry.ruleSetName,
			}),
			detail: t("scenarios.savedAt", { date: entry.storedAt }),
		})),
	];
}

export function ScenarioLibrary({
	editorFactory,
	language = "de",
	active = true,
	onBack,
	libraryBrowseService,
	scenarioImportService,
	scenarioManagementService,
	ruleSetExportService,
	gamePersistenceService,
	onStartScenario,
	canShare = false,
	waitForAccessibilityWindow,
}: ScenarioLibraryProps) {
	const t = useMemo(() => createGuiTranslator(language), [language]);
	const templateSave = useScenarioSaveRecovery(scenarioManagementService, t);
	const [filter, setFilter] = useState<ScenarioFilter>("all");
	const [scenarioItems, setScenarioItems] = useState<ScenarioSummary[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [activeScenarioId, setActiveScenarioId] = useState<string>();
	const [importStatus, setImportStatus] = useState<{
		text: string;
		withFocus: boolean;
	}>();
	const setImportMessage = (text?: string, withFocus = false) =>
		setImportStatus(text ? { text, withFocus } : undefined);
	const [importError, setImportError] = useState<string>();
	const [importErrorDetails, setImportErrorDetails] = useState<string>();
	const [importConflict, setImportConflict] =
		useState<Extract<ScenarioImportResult, { status: "decisionRequired" }>>();
	const [isResolvingImport, setIsResolvingImport] = useState(false);
	const resolvingImportRef = useRef(false);
	const [detailScenarioId, setDetailScenarioId] = useState<string>();
	const [detailData, setDetailData] = useState<RuleSet | GameState>();
	const [detailError, setDetailError] = useState<string>();
	const [draftScenario, setDraftScenario] = useState<ScenarioSummary>();
	const [actionMode, setActionMode] = useState<ActionSheetMode>();
	const {
		formRef: actionFormRef,
		actionsRef,
		listRef: scenarioListRef,
		titleRef: libraryTitleRef,
		setReturnKey,
		setTransferReturn,
		restoreTransferAction,
	} = useActionSheetFocus(
		actionMode,
		activeScenarioId !== undefined,
		waitForAccessibilityWindow,
	);
	const [actionName, setActionName] = useState("");
	const fileInputRef = useRef<HTMLInputElement>(null);
	const detailRequestIdRef = useRef(0);
	const detailOpenerRef = useRef<string | null>(undefined);
	const loadingDetailTitleRef = useRef<HTMLHeadingElement>(null);
	const createScenarioRef = useRef<HTMLButtonElement>(null);
	useLayoutEffect(() => {
		if (!active) return;
		if (detailScenarioId) {
			if (!detailData) loadingDetailTitleRef.current?.focus();
			return;
		}
		const opener = detailOpenerRef.current;
		if (opener === undefined) return;
		detailOpenerRef.current = undefined;
		const target =
			opener === null
				? createScenarioRef.current
				: Array.from(
						scenarioListRef.current?.querySelectorAll<HTMLButtonElement>(
							"[data-scenario-key]",
						) ?? [],
					).find((button) => button.dataset.scenarioKey === opener);
		(target ?? libraryTitleRef.current)?.focus();
	}, [active, detailData, detailScenarioId, libraryTitleRef, scenarioListRef]);
	const scenarioActionClick = useClickCooldown();
	const visibleScenarios = scenarioItems.filter(
		(scenario) => filter === "all" || scenario.type === filter,
	);
	const activeScenario = scenarioItems.find(
		(scenario) => scenario.storageKey === activeScenarioId,
	);

	useEffect(() => {
		let active = true;
		void readScenarioItems(
			libraryBrowseService,
			gamePersistenceService,
			language,
		)
			.then((items) => {
				if (!active) return;
				setScenarioItems(items);
				setIsLoading(false);
			})
			.catch((error: unknown) => {
				if (active) {
					setImportError(guiErrorText(error, t));
					setIsLoading(false);
				}
			});
		return () => {
			active = false;
		};
	}, [gamePersistenceService, language, libraryBrowseService, t]);

	const closeActionSheet = () => {
		if (templateSave.saving) return;
		setActiveScenarioId(undefined);
		setActionMode(undefined);
	};

	const openDetails = async (scenario: ScenarioSummary) => {
		const requestId = ++detailRequestIdRef.current;
		detailOpenerRef.current = scenario.storageKey;
		setDetailScenarioId(scenario.storageKey);
		setDetailData(undefined);
		setDetailError(undefined);
		try {
			const document =
				scenario.type === "ruleSet"
					? await libraryBrowseService?.loadRuleSet(scenario.id)
					: await gamePersistenceService?.loadTemplateDocument(
							scenario.storageKey,
						);
			if (detailRequestIdRef.current !== requestId) return;
			if (!document) throw new GuiDisplayError(t("scenarios.loadError"));
			setDetailData(document);
		} catch (error) {
			if (detailRequestIdRef.current !== requestId) return;
			setDetailError(guiErrorText(error, t));
		}
	};
	const closeDetails = () => {
		detailRequestIdRef.current++;
		setDetailScenarioId(undefined);
		setDetailData(undefined);
		setDetailError(undefined);
		setDraftScenario(undefined);
	};
	useBackHandler(
		() => {
			if (templateSave.saving) return;
			if (detailScenarioId) closeDetails();
			else onBack();
		},
		active,
		10,
	);
	const loadScenarioEditor = async (
		scenario: ScenarioSummary,
	): Promise<ScenarioEditorSession> => {
		const document =
			scenario.type === "ruleSet"
				? await libraryBrowseService?.loadRuleSet(scenario.id)
				: await gamePersistenceService?.loadTemplateDocument(
						scenario.storageKey,
					);
		if (!document) throw new GuiDisplayError(t("scenarios.loadError"));
		return scenario.type === "ruleSet"
			? requireEditorFactory(editorFactory).fromRuleSet(
					document as RuleSet,
					language,
				)
			: requireEditorFactory(editorFactory).fromTemplate(
					document as GameState,
					language,
				);
	};
	const exportFromMenu = async (
		scenario: ScenarioSummary,
		action: HTMLButtonElement,
	) => {
		if (!scenarioManagementService) return;
		setImportError(undefined);
		setImportMessage(undefined);
		try {
			const editor = await loadScenarioEditor(scenario);
			const document = editor.toDocument();
			if (scenario.type === "ruleSet" && !ruleSetExportService)
				throw new GuiDisplayError(t("scenarios.exportUnsupported"));
			const result =
				scenario.type === "ruleSet" && ruleSetExportService
					? await ruleSetExportService.exportRuleSet(document as RuleSet)
					: await scenarioManagementService.exportTemplate(
							document as GameState,
						);
			const status = exportStatus(result, t);
			if (status === "cancelled") {
				restoreTransferAction(action);
				return;
			}
			const message =
				status === "downloadRequested"
					? downloadRequestedText(scenario.type, language)
					: t("scenarios.exported", { name: scenario.name });
			const announce = (withFocus = false) =>
				setImportMessage(message, withFocus);
			if (actionsRef.current?.contains(action)) {
				setTransferReturn({
					key: scenario.storageKey,
					announce,
					description: status === "exported" ? message : undefined,
				});
				closeActionSheet();
			} else announce();
		} catch (actionError) {
			setImportError(guiErrorText(actionError, t));
		}
	};
	const shareFromMenu = async (
		scenario: ScenarioSummary,
		action: HTMLButtonElement,
	) => {
		if (!scenarioManagementService) return;
		setImportError(undefined);
		setImportMessage(undefined);
		try {
			const document = (await loadScenarioEditor(scenario)).toDocument();
			if (scenario.type === "ruleSet" && !ruleSetExportService)
				throw new GuiDisplayError(t("scenarios.exportUnsupported"));
			const result =
				scenario.type === "ruleSet" && ruleSetExportService
					? await ruleSetExportService.shareRuleSet(document as RuleSet)
					: await scenarioManagementService.shareTemplate(
							document as GameState,
						);
			const status = exportStatus(result, t);
			if (status === "cancelled") {
				restoreTransferAction(action);
				return;
			}
			const announce = () =>
				setImportMessage(
					status === "downloadRequested"
						? downloadRequestedText(scenario.type, language)
						: t("scenarios.shared", { name: scenario.name }),
				);
			if (actionsRef.current?.contains(action)) {
				setTransferReturn({ key: scenario.storageKey, announce });
				closeActionSheet();
			} else announce();
		} catch (actionError) {
			setImportError(guiErrorText(actionError, t));
		}
	};
	const submitScenarioAction = async (scenario: ScenarioSummary) => {
		if (!scenarioManagementService || !actionMode) return;
		if (scenario.restoredIndex && actionMode !== "duplicate") {
			setImportError(t("scenarios.restoredRestriction"));
			return;
		}
		setImportError(undefined);
		try {
			if (actionMode === "delete") {
				await scenarioManagementService.deleteScenario(
					scenario.type,
					scenario.id,
				);
				setReturnKey(null);
				if (scenario.type === "template")
					gamePersistenceService?.clearBrowseCache();
				setScenarioItems((current) =>
					current.filter(
						(item) => !(item.type === scenario.type && item.id === scenario.id),
					),
				);
				setImportMessage(t("scenarios.deleted", { name: scenario.name }));
			} else {
				const editor = await loadScenarioEditor(scenario);
				if (actionMode === "rename") {
					const renamed = await scenarioManagementService.renameScenario(
						createRenameScenarioRequest(
							scenario.type,
							scenario.id,
							actionName,
							editor.toDocument(),
						),
					);
					setReturnKey(renamed.storageKey);
					if (scenario.type === "template")
						gamePersistenceService?.clearBrowseCache();
					setScenarioItems((current) =>
						current.map((item) =>
							item.type === scenario.type && item.id === scenario.id
								? {
										...item,
										storageKey: renamed.storageKey,
										id: renamed.id,
										name: renamed.name,
										names: { [language]: renamed.name },
									}
								: item,
						),
					);
					setImportMessage(t("scenarios.renamed", { name: renamed.name }));
				} else {
					const existing = scenarioItems
						.filter((item) => item.type === scenario.type)
						.map(({ id, name }) => ({ id, name }));
					const id = createUniqueScenarioId(
						actionName,
						scenario.type,
						existing.map((entry) => entry.id),
					);
					const document = editor.toDocument(actionName, id);
					if (scenario.type === "ruleSet")
						await scenarioManagementService.saveRuleSet(document as RuleSet);
					else {
						if (
							!(await templateSave.save(() =>
								scenarioManagementService.saveTemplate(document as GameState),
							))
						)
							return;
						gamePersistenceService?.clearBrowseCache();
					}
					const name = actionName.trim();
					setScenarioItems((current) => [
						...current,
						{
							...scenario,
							storageKey: id,
							id,
							restoredIndex: undefined,
							name,
							names: { [language]: name },
							detail: t("scenarios.duplicated"),
						},
					]);
					setImportMessage(t("scenarios.duplicatedMessage", { name }));
				}
			}
			setActiveScenarioId(undefined);
			setActionMode(undefined);
		} catch (actionError) {
			setImportError(guiErrorText(actionError, t));
		}
	};
	const resolveScenarioImport = async (resolution: ImportDecisionAction) => {
		if (!scenarioImportService || !importConflict || resolvingImportRef.current)
			return;
		resolvingImportRef.current = true;
		setIsResolvingImport(true);
		setImportError(undefined);
		try {
			const result = await scenarioImportService.resolveScenarioImport(
				importConflict.commandId,
				resolution,
			);
			if (result.status === "decisionRequired") {
				setImportConflict(result);
				return;
			}
			setImportConflict(undefined);
			if (result.status === "cancelled") return;
			gamePersistenceService?.clearBrowseCache();
			setImportMessage(applicationObjectSuccessText(result, t));
			setScenarioItems(
				await readScenarioItems(
					libraryBrowseService,
					gamePersistenceService,
					language,
				),
			);
		} catch (error) {
			if (
				error instanceof ApplicationOperationError &&
				error.reason === "decisionExpired"
			)
				setImportConflict(undefined);
			setImportError(guiErrorText(error, t));
		} finally {
			resolvingImportRef.current = false;
			setIsResolvingImport(false);
		}
	};
	const detailScenario =
		scenarioItems.find((item) => item.storageKey === detailScenarioId) ??
		(draftScenario?.storageKey === detailScenarioId
			? draftScenario
			: undefined);
	if (detailScenario) {
		if (!detailData) {
			return (
				<main className="app-shell scenario-detail-shell">
					<section className="scenario-detail">
						<header className="screen-header">
							<button
								type="button"
								className="icon-button"
								onClick={closeDetails}
								aria-label={t("common.back")}
							>
								<span className="navigation-back-icon" aria-hidden="true">
									‹
								</span>
							</button>
							<h1 ref={loadingDetailTitleRef} tabIndex={-1}>
								{detailScenario.name}
							</h1>
						</header>
						{detailError ? (
							<p className="load-error" role="alert">
								{detailError}
							</p>
						) : (
							<p className="empty-state">{t("scenarios.detailsReading")}</p>
						)}
					</section>
				</main>
			);
		}
		return (
			<ScenarioDetailScreen
				editorFactory={editorFactory}
				language={language}
				active={active}
				key={`${detailScenario.type}-${detailScenario.storageKey}`}
				scenario={detailScenario}
				data={detailData}
				error={detailError}
				onBack={closeDetails}
				onStart={() =>
					onStartScenario?.(detailScenario.type, detailScenario.storageKey)
				}
				allScenarios={scenarioItems}
				scenarioManagementService={scenarioManagementService}
				ruleSetExportService={ruleSetExportService}
				gamePersistenceService={gamePersistenceService}
				canShare={canShare}
				isNew={draftScenario?.storageKey === detailScenario.storageKey}
				onSaved={(saved, savedDocument, continueWithCopy) => {
					setScenarioItems((current) => {
						const next = current.filter(
							(item) => !(item.type === saved.type && item.id === saved.id),
						);
						return [...next, saved];
					});
					setDraftScenario(undefined);
					if (continueWithCopy) {
						detailRequestIdRef.current++;
						setDetailData(savedDocument);
						setDetailError(undefined);
						setDetailScenarioId(saved.id);
					}
				}}
			/>
		);
	}

	return (
		<main className="app-shell library-shell">
			<section
				className="library-screen"
				aria-labelledby="library-title"
				inert={templateSave.saving}
			>
				<header className="screen-header">
					<button
						type="button"
						data-testid="scenarios-back"
						className="icon-button"
						onClick={onBack}
						disabled={templateSave.saving}
					>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
						<span className="visually-hidden">{t("common.back")}</span>
					</button>
					<h1 id="library-title" ref={libraryTitleRef} tabIndex={-1}>
						{t("scenarios.title")}
					</h1>
					<button
						type="button"
						className="text-button"
						onClick={() => fileInputRef.current?.click()}
					>
						{t("common.import")}
					</button>
					<input
						ref={fileInputRef}
						type="file"
						accept=".json,.txt,application/json,text/plain"
						hidden
						aria-label={t("common.import")}
						onChange={(event) => {
							const file = event.target.files?.[0];
							if (!file || !scenarioImportService) return;
							setImportError(undefined);
							setImportErrorDetails(undefined);
							setImportMessage(undefined);
							void scenarioImportService
								.importScenario(file)
								.then(async (result) => {
									if (result.status === "cancelled") return;
									if (result.status === "decisionRequired") {
										setImportConflict(result);
										return;
									}
									if (result.kind === "template")
										gamePersistenceService?.clearBrowseCache();
									setImportMessage(applicationObjectSuccessText(result, t));
									setScenarioItems(
										await readScenarioItems(
											libraryBrowseService,
											gamePersistenceService,
											language,
										),
									);
								})
								.catch((error: unknown) => {
									setImportError(guiErrorText(error, t));
									setImportErrorDetails(
										getObjectSerializationErrorDetails(error),
									);
								});
							event.target.value = "";
						}}
					/>
				</header>
				<span className="visually-hidden" role="status">
					{importStatus?.withFocus ? undefined : importStatus?.text}
				</span>
				{importStatus ? (
					<p className="prototype-note" aria-hidden="true">
						{importStatus.text}
					</p>
				) : null}
				{importError && !importConflict ? (
					<div className="load-error import-error" role="alert">
						<span>{importError}</span>
						{importErrorDetails ? (
							<details>
								<summary>{t("common.detailsParenthetical")}</summary>
								<pre>{importErrorDetails}</pre>
							</details>
						) : null}
					</div>
				) : null}
				{importConflict?.decisionKind === "importWriteRecovery" ? (
					<SaveRecoveryDialog
						t={t}
						reason={importConflict.reason}
						error={importError}
						busy={isResolvingImport}
						retryOrCancelOnly
						onClose={() => void resolveScenarioImport("cancel")}
						onDecision={(decision) => {
							if (decision === "retry" || decision === "cancel")
								void resolveScenarioImport(decision);
						}}
					/>
				) : importConflict ? (
					<ModalDialog
						open
						onClose={() => void resolveScenarioImport("cancel")}
						role="alertdialog"
						labelledBy="scenario-import-conflict-title"
					>
						<h2 id="scenario-import-conflict-title">
							{importConflict.decisionKind === "serializationRepair"
								? t("scenarios.repairImportQuestion")
								: importConflict.type === "ruleSet"
									? t("scenarios.ruleSetExists")
									: t("scenarios.templateExists")}
						</h2>
						{importConflict.decisionKind === "serializationRepair" ? (
							<p>{applicationFailureReasonText(importConflict.reason, t)}</p>
						) : (
							<p>
								{t("scenarios.existingObject")}: {importConflict.existing.name}{" "}
								· {t("common.schemaVersion")}{" "}
								{importConflict.existing.schemaVersion ?? t("common.unknown")}
								<br />
								{t("scenarios.importedObject")}: {importConflict.imported.name}{" "}
								· {t("common.schemaVersion")}{" "}
								{importConflict.imported.schemaVersion ?? t("common.unknown")}
							</p>
						)}
						<div className="modal-actions">
							<button
								type="button"
								data-modal-initial-focus
								disabled={isResolvingImport}
								onClick={() => void resolveScenarioImport("cancel")}
							>
								{t("common.cancelImport")}
							</button>
							{importConflict.availableActions
								.filter((action) => action !== "cancel")
								.map((resolution) => (
									<button
										type="button"
										key={resolution}
										disabled={isResolvingImport}
										onClick={() => void resolveScenarioImport(resolution)}
									>
										{resolution === "repair"
											? t("common.tryRepair")
											: resolution === "keepBoth"
												? t("common.keepBoth")
												: t("scenarios.overwriteExisting")}
									</button>
								))}
						</div>
						{importError ? (
							<p className="load-error" role="alert">
								{importError}
							</p>
						) : null}
					</ModalDialog>
				) : null}

				<fieldset className="filter-bar">
					<legend className="visually-hidden">{t("scenarios.filter")}</legend>
					{filters.map((value) => (
						<button
							type="button"
							className="filter-button"
							aria-pressed={filter === value}
							key={value}
							onClick={() => setFilter(value)}
						>
							{t(
								value === "all"
									? "scenarios.filter.all"
									: value === "ruleSet"
										? "scenarios.filter.ruleSets"
										: "scenarios.filter.templates",
							)}
						</button>
					))}
				</fieldset>

				<ul className="scenario-list" ref={scenarioListRef}>
					{visibleScenarios.map((scenario) => (
						<li key={`${scenario.type}:${scenario.storageKey}`}>
							<article className="scenario-card">
								<button
									type="button"
									className="scenario-card__open"
									data-scenario-key={scenario.storageKey}
									onClick={() => void openDetails(scenario)}
								>
									<span className="scenario-card__heading">
										<strong>
											{getScenarioDisplayName(scenario, language)}
										</strong>
										<span className={`type-badge type-badge--${scenario.type}`}>
											{scenario.type === "ruleSet"
												? t("scenarios.ruleSet")
												: t("scenarios.template")}
										</span>
										{scenario.restoredIndex ? (
											<span className="type-badge type-badge--template">
												{t("common.restored", {
													index: scenario.restoredIndex,
												})}
											</span>
										) : null}
									</span>
									<span>{scenario.metadata}</span>
								</button>
								<footer>
									<small>{scenario.detail}</small>
									<button
										type="button"
										className="more-button"
										data-action-key={scenario.storageKey}
										aria-label={t("common.moreActionsFor", {
											name: scenario.name,
										})}
										aria-haspopup="dialog"
										aria-expanded={activeScenarioId === scenario.storageKey}
										onClick={() => setActiveScenarioId(scenario.storageKey)}
									>
										•••
									</button>
								</footer>
							</article>
						</li>
					))}
				</ul>
				{isLoading ? (
					<p className="empty-state">{t("scenarios.reading")}</p>
				) : null}
				{!isLoading && visibleScenarios.length === 0 ? (
					<p className="empty-state">{t("scenarios.empty")}</p>
				) : null}

				<button
					ref={createScenarioRef}
					type="button"
					data-testid="scenarios-create"
					className="create-button"
					onClick={() => {
						detailOpenerRef.current = null;
						const { id, name } = createUniqueScenarioIdentity(
							t("scenarios.newRuleSet"),
							"ruleSet",
							scenarioItems
								.filter((item) => item.type === "ruleSet")
								.map((item) => ({ id: item.id, name: item.name })),
						);
						const scenario: ScenarioSummary = {
							storageKey: id,
							id,
							name,
							names: { [language]: name },
							type: "ruleSet",
							metadata: formatRuleSetMetadata(t, {
								version: 1,
								teams: 0,
								roles: 0,
							}),
							detail: t("scenarios.newWorkingCopy"),
						};
						setDraftScenario(scenario);
						setDetailData({
							id,
							name,
							version: 1,
							teams: [],
							roles: [],
							statuses: [],
						} satisfies RuleSet);
						setDetailError(undefined);
						setDetailScenarioId(id);
					}}
				>
					<span aria-hidden="true">＋</span> {t("scenarios.create")}
				</button>

				{activeScenario && !templateSave.saving ? (
					<ModalDialog
						open
						onClose={closeActionSheet}
						className="action-sheet"
						labelledBy="action-sheet-title"
					>
						<header>
							<div>
								<small>{t("common.actionsFor")}</small>
								<h2 id="action-sheet-title">{activeScenario.name}</h2>
							</div>
							<button
								type="button"
								className="sheet-close-button"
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
									scenarioActionClick.run(() => {
										void submitScenarioAction(activeScenario);
									});
								}}
							>
								{actionMode === "delete" ? (
									<p>
										{t("scenarios.deleteQuestion", {
											name: activeScenario.name,
										})}
									</p>
								) : (
									<label>
										{t("common.name")}
										<input
											dir="auto"
											required
											data-modal-initial-focus
											value={actionName}
											onChange={(event) =>
												setActionName(sanitizeText(event.target.value))
											}
										/>
									</label>
								)}
								<div>
									<button
										type="button"
										data-modal-initial-focus={
											actionMode === "delete" || undefined
										}
										onClick={() => setActionMode(undefined)}
									>
										{t("common.cancel")}
									</button>
									<button
										type="submit"
										data-testid="scenario-delete-confirm"
										disabled={scenarioActionClick.locked || templateSave.saving}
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
									disabled={Boolean(activeScenario.restoredIndex)}
									className={
										activeScenario.restoredIndex ? "button-disabled" : undefined
									}
									onClick={() => {
										setActionName(activeScenario.name);
										setActionMode("rename");
									}}
								>
									{t("common.rename")}
								</button>
								<button
									type="button"
									data-action-mode="duplicate"
									onClick={() => {
										const existing = scenarioItems
											.filter((item) => item.type === activeScenario.type)
											.map(({ id, name }) => ({ id, name }));
										setActionName(
											suggestScenarioCopy(
												activeScenario.name,
												activeScenario.type,
												existing,
											).name,
										);
										setActionMode("duplicate");
									}}
								>
									{t("common.duplicate")}
								</button>
								<button
									type="button"
									onClick={(event) =>
										void exportFromMenu(activeScenario, event.currentTarget)
									}
								>
									{t("common.export")}
								</button>
								{canShare ? (
									<button
										type="button"
										onClick={(event) =>
											void shareFromMenu(activeScenario, event.currentTarget)
										}
									>
										{t("common.share")}
									</button>
								) : null}
								<button
									type="button"
									data-testid="scenario-delete"
									data-action-mode="delete"
									disabled={Boolean(activeScenario.restoredIndex)}
									className={`danger-action${
										activeScenario.restoredIndex ? " button-disabled" : ""
									}`}
									onClick={() => setActionMode("delete")}
								>
									{t("common.delete")}
								</button>
							</div>
						)}
					</ModalDialog>
				) : null}
			</section>
			{templateSave.dialog}
		</main>
	);
}
