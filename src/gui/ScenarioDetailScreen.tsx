import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type {
	GamePersistenceService,
	GameState,
} from "../application/gameUseCases";
import type {
	RuleSet,
	ScenarioManagementService,
} from "../application/libraryUseCases";
import type { RuleSetExportService } from "../application/ruleSetExportService";
import {
	createUniqueScenarioId,
	type ScenarioEditorFactory,
	type ScenarioEditorSection,
	suggestScenarioCopy,
} from "../application/scenarioEditor";
import { sanitizeText } from "../shared/textSanitizer";
import {
	exportStatus,
	GuiDisplayError,
	guiErrorText,
} from "./applicationFailurePresentation";
import { downloadRequestedText } from "./applicationSuccessPresentation";
import { useBackHandler } from "./backNavigation";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import {
	ScenarioObjectForm,
	type ScenarioObjectFormHandle,
	type ScenarioObjectValues,
} from "./ScenarioObjectForm";
import {
	formatRuleSetMetadata,
	isGameState,
	requireEditorFactory,
	type ScenarioSummary,
} from "./scenarioLibraryShared";
import { useClickCooldown } from "./useClickCooldown";
import { useScenarioSaveRecovery } from "./useScenarioSaveRecovery";

type ScenarioDetailScreenProps = {
	editorFactory?: ScenarioEditorFactory;
	language: string;
	scenario: ScenarioSummary;
	data: RuleSet | GameState;
	error?: string;
	onBack: () => void;
	allScenarios: ScenarioSummary[];
	scenarioManagementService?: ScenarioManagementService;
	ruleSetExportService?: RuleSetExportService;
	gamePersistenceService?: GamePersistenceService;
	isNew?: boolean;
	canShare?: boolean;
	active?: boolean;
} & (
	| {
			isCurrentGame: true;
			onSaveCurrentGame: (document: GameState) => void;
			onStart?: never;
			onSaved?: never;
	  }
	| {
			isCurrentGame?: false;
			onStart: () => void;
			onSaved: (
				scenario: ScenarioSummary,
				document: RuleSet | GameState,
				continueWithCopy: boolean,
			) => void;
			onSaveCurrentGame?: never;
	  }
);

export function ScenarioDetailScreen(props: ScenarioDetailScreenProps) {
	const {
		editorFactory,
		language,
		scenario,
		data,
		error,
		onBack,
		allScenarios,
		scenarioManagementService,
		ruleSetExportService,
		gamePersistenceService,
		isNew,
		canShare = false,
		active = true,
	} = props;
	const t = useMemo(() => createGuiTranslator(language), [language]);
	const scenarioSave = useScenarioSaveRecovery(scenarioManagementService, t);
	const isCurrentGame = props.isCurrentGame === true;
	const isRestored = (scenario.restoredIndex ?? 0) > 0;
	const [editor] = useState(() => {
		const session = isCurrentGame
			? requireEditorFactory(editorFactory).fromGame(
					data as GameState,
					language,
				)
			: scenario.type === "ruleSet"
				? requireEditorFactory(editorFactory).fromRuleSet(
						data as RuleSet,
						language,
					)
				: requireEditorFactory(editorFactory).fromTemplate(
						data as GameState,
						language,
					);
		if (isNew) session.markChanged();
		return session;
	});
	const [section, setSection] = useState<ScenarioEditorSection>("teams");
	const [selectedId, setSelectedId] = useState<string>();
	const [revision, setRevision] = useState(0);
	const [message, setMessage] = useState<string>();
	const [editorError, setEditorError] = useState<string>();
	const [copyDialog, setCopyDialog] = useState(false);
	const [copyName, setCopyName] = useState("");
	const [exitDialog, setExitDialog] = useState(false);
	const [startDialog, setStartDialog] = useState(false);
	const saveClick = useClickCooldown();

	const selected = selectedId ? editor.getItem(section, selectedId) : undefined;
	const objectFormRef = useRef<ScenarioObjectFormHandle>(null);
	const applyButtonRef = useRef<HTMLButtonElement>(null);
	const objectButtonsRef = useRef(new Map<string, HTMLButtonElement>());
	const lastAppliedIdRef = useRef<string>(undefined);
	const focusAfterObjectChangeRef = useRef<"apply" | { itemId: string }>(
		undefined,
	);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const startButtonRef = useRef<HTMLButtonElement>(null);
	const restoreStartFocusRef = useRef(false);
	useLayoutEffect(() => {
		if (!active) return;
		const target = restoreStartFocusRef.current ? startButtonRef : titleRef;
		restoreStartFocusRef.current = false;
		target.current?.focus();
	}, [active]);
	useLayoutEffect(() => {
		const target = focusAfterObjectChangeRef.current;
		focusAfterObjectChangeRef.current = undefined;
		if (target === "apply") applyButtonRef.current?.focus();
		else if (target) objectButtonsRef.current.get(target.itemId)?.focus();
	});
	const updateSelectedObject = (values: ScenarioObjectValues): boolean => {
		if (!selected) return false;
		try {
			const nextId = editor.update(section, selected.id, values);
			lastAppliedIdRef.current = nextId;
			if (document.activeElement === applyButtonRef.current)
				focusAfterObjectChangeRef.current = "apply";
			setSelectedId(nextId);
			setRevision((value) => value + 1);
			setEditorError(undefined);
			return true;
		} catch (updateError) {
			setEditorError(guiErrorText(updateError, t));
			return false;
		}
	};
	const leaveSelectedObject = (next: () => void): void => {
		if (!selected || (objectFormRef.current?.apply() ?? true)) next();
	};
	const closeSelectedObject = (apply: boolean): void => {
		if (!selected) return;
		lastAppliedIdRef.current = selected.id;
		const close = () => {
			focusAfterObjectChangeRef.current = {
				itemId: lastAppliedIdRef.current ?? selected.id,
			};
			setSelectedId(undefined);
		};
		if (apply) leaveSelectedObject(close);
		else close();
	};
	const save = async (asCopy: boolean): Promise<boolean> => {
		if (!editor) return false;
		if (selected && !(objectFormRef.current?.apply() ?? true)) return false;
		setEditorError(undefined);
		try {
			if (props.isCurrentGame) {
				props.onSaveCurrentGame(editor.toDocument() as GameState);
				editor.markSaved();
				setRevision((value) => value + 1);
				return true;
			}
			if (!scenarioManagementService) return false;
			let name = editor.name;
			let id = editor.originalId;
			if (asCopy) {
				name = copyName;
				const existing = allScenarios
					.filter((item) => item.type === scenario.type)
					.map(({ id: itemId, name: itemName }) => ({
						id: itemId,
						name: itemName,
					}));
				id = createUniqueScenarioId(
					name,
					scenario.type,
					existing.map((entry) => entry.id),
				);
			}
			const document = editor.toDocument(name, id);
			const saved = await scenarioSave.save(() =>
				scenario.type === "ruleSet"
					? scenarioManagementService.saveRuleSet(document as RuleSet, {
							callerHandlesRecovery: true,
						})
					: scenarioManagementService.saveTemplate(document as GameState),
			);
			if (!saved) {
				setExitDialog(false);
				setStartDialog(false);
				return false;
			}
			if (scenario.type === "template")
				gamePersistenceService?.clearBrowseCache();
			editor.markSaved();
			setRevision((value) => value + 1);
			setCopyDialog(false);
			setMessage(t(asCopy ? "scenarios.copySaved" : "scenarios.changesSaved"));
			props.onSaved(
				{
					...scenario,
					storageKey: asCopy ? id : scenario.storageKey,
					id,
					...(asCopy ? { restoredIndex: undefined } : {}),
					name: name.trim(),
					names: { [language]: name.trim() },
					metadata: isGameState(document)
						? t("scenarios.templateMetadata", {
								count: document.seatOrder.length,
								ruleSet: document.ruleSetSnapshot.name,
							})
						: formatRuleSetMetadata(t, {
								version: document.version,
								teams: document.teams.length,
								roles: document.roles.length,
							}),
					detail: t("scenarios.justSaved"),
				},
				document,
				asCopy,
			);
			return true;
		} catch (saveError) {
			setEditorError(guiErrorText(saveError, t));
			return false;
		}
	};
	const requestBack = () => {
		if (scenarioSave.saving) return;
		leaveSelectedObject(() => {
			if (editor.isDirty()) setExitDialog(true);
			else onBack();
		});
	};
	const startScenario = () => {
		if (props.isCurrentGame) return;
		restoreStartFocusRef.current = true;
		props.onStart();
	};
	const requestStart = () =>
		leaveSelectedObject(() => {
			if (scenarioSave.saving) return;
			if (scenario.type === "ruleSet" && editor.isDirty()) {
				setStartDialog(true);
				return;
			}
			startScenario();
		});
	useBackHandler(requestBack, active, 20);
	const openCopyDialog = () => {
		if (!editor) return;
		const existing = allScenarios
			.filter((item) => item.type === scenario.type)
			.map(({ id, name }) => ({ id, name }));
		setCopyName(suggestScenarioCopy(editor.name, scenario.type, existing).name);
		setCopyDialog(true);
	};
	const exportScenario = async () => {
		if (!scenarioManagementService) return;
		setEditorError(undefined);
		setMessage(undefined);
		try {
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
			if (status === "cancelled") return;
			setRevision((value) => value + 1);
			setMessage(
				status === "downloadRequested"
					? downloadRequestedText(scenario.type, language)
					: t("scenarios.detailExported"),
			);
		} catch (exportError) {
			setEditorError(guiErrorText(exportError, t));
		}
	};
	const shareScenario = async () => {
		if (!scenarioManagementService) return;
		setEditorError(undefined);
		setMessage(undefined);
		try {
			const document = editor.toDocument();
			if (scenario.type === "ruleSet" && !ruleSetExportService)
				throw new GuiDisplayError(t("scenarios.exportUnsupported"));
			const result =
				scenario.type === "ruleSet" && ruleSetExportService
					? await ruleSetExportService.shareRuleSet(document as RuleSet)
					: await scenarioManagementService.shareTemplate(
							document as GameState,
						);
			const status = exportStatus(result, t);
			if (status === "cancelled") return;
			setMessage(
				status === "downloadRequested"
					? downloadRequestedText(scenario.type, language)
					: t("scenarios.detailShared"),
			);
		} catch (shareError) {
			setEditorError(guiErrorText(shareError, t));
		}
	};
	return (
		<main className="app-shell scenario-detail-shell">
			<section
				className="scenario-detail"
				aria-labelledby="scenario-detail-title"
				inert={scenarioSave.saving}
			>
				<header className="screen-header">
					<button
						type="button"
						data-testid="scenario-detail-back"
						className="icon-button"
						onClick={requestBack}
						aria-label={t("common.back")}
					>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
					</button>
					<div className="scenario-detail__heading">
						<span
							className={`type-badge type-badge--${isCurrentGame ? "game" : scenario.type}`}
						>
							{isCurrentGame
								? t("game.currentGame")
								: scenario.type === "ruleSet"
									? t("scenarios.ruleSet")
									: t("scenarios.template")}
						</span>
						<h1
							ref={titleRef}
							id="scenario-detail-title"
							tabIndex={-1}
							title={scenario.name}
						>
							{scenario.name}
						</h1>
					</div>
					{!isCurrentGame ? (
						<div className="scenario-detail__header-actions">
							<button
								type="button"
								className="text-button"
								onClick={() => void exportScenario()}
							>
								{t("common.export")}
							</button>
							{canShare ? (
								<button
									type="button"
									className="text-button"
									onClick={() => void shareScenario()}
								>
									{t("common.share")}
								</button>
							) : null}
						</div>
					) : null}
				</header>
				<nav
					className="scenario-editor-tabs"
					aria-label={t("scenarioEditor.objectType")}
				>
					{(["teams", "roles", "players", "statuses"] as const).map((value) => {
						const disabled = scenario.type === "ruleSet" && value === "players";
						const labels = {
							teams: t("scenarioEditor.teams"),
							roles: t("scenarioEditor.roles"),
							players: t("scenarioEditor.players"),
							statuses: t("scenarioEditor.statuses"),
						};
						return (
							<button
								type="button"
								key={value}
								data-testid={`scenario-tab-${value}`}
								disabled={disabled}
								className={
									disabled
										? "button-disabled"
										: section === value
											? "prominent-button-active"
											: undefined
								}
								onClick={() => {
									leaveSelectedObject(() => {
										setSection(value);
										setSelectedId(undefined);
									});
								}}
							>
								{labels[value]}
							</button>
						);
					})}
				</nav>
				{error || editorError ? (
					<p className="load-error" role="alert">
						{error ?? editorError}
					</p>
				) : null}
				<p
					className={message ? "prototype-note" : "visually-hidden"}
					role="status"
				>
					{message}
				</p>
				{!data && !error ? (
					<p className="empty-state">{t("scenarioEditor.readingDetails")}</p>
				) : null}
				{editor ? (
					<div className="scenario-editor-content">
						<ul className="scenario-editor-list">
							{editor.items(section).map((item) => (
								<li key={item.id}>
									<button
										type="button"
										ref={(button) => {
											if (button) objectButtonsRef.current.set(item.id, button);
											else objectButtonsRef.current.delete(item.id);
										}}
										onClick={() =>
											leaveSelectedObject(() => setSelectedId(item.id))
										}
									>
										<strong>{item.displayName}</strong>
										<small>
											{section === "teams"
												? `${t("scenarioEditor.order")} ${item.teamOrder}`
												: (item.secondary ?? item.id)}
										</small>
									</button>
								</li>
							))}
						</ul>
						{selected ? (
							<ScenarioObjectForm
								controllerRef={objectFormRef}
								applyButtonRef={applyButtonRef}
								language={language}
								key={`${section}-${selected.id}-${revision}`}
								section={section}
								item={selected}
								teams={editor.teamOptions()}
								statuses={editor.items("statuses").map((status) => ({
									id: status.id,
									name: status.displayName,
								}))}
								onSubmit={updateSelectedObject}
								onDelete={() => {
									try {
										editor.delete(section, selected.id);
										setSelectedId(undefined);
										setRevision((value) => value + 1);
										setEditorError(undefined);
									} catch (deleteError) {
										setEditorError(guiErrorText(deleteError, t));
									}
								}}
								onClose={() => closeSelectedObject(true)}
								onCancel={() => closeSelectedObject(false)}
							/>
						) : null}
					</div>
				) : null}
				<footer className="scenario-editor-actions">
					<button
						type="button"
						data-testid="scenario-object-create"
						onClick={() => {
							if (!editor) return;
							leaveSelectedObject(() => {
								try {
									const id = editor.create(
										section,
										t(`scenarioEditor.new.${section}`),
									);
									setSelectedId(id);
									setRevision((value) => value + 1);
								} catch (createError) {
									setEditorError(guiErrorText(createError, t));
								}
							});
						}}
						disabled={!editor}
					>
						{t("scenarioEditor.create")}
					</button>
					<div>
						{isCurrentGame ? (
							<>
								<button
									type="button"
									onClick={() => {
										saveClick.run(() => {
											void save(false).then((saved) => saved && onBack());
										});
									}}
									disabled={saveClick.locked}
								>
									{t("scenarioEditor.saveChange")}
								</button>
								<button type="button" onClick={onBack}>
									{t("common.cancel")}
								</button>
							</>
						) : (
							<>
								<button
									type="button"
									data-testid="scenario-save"
									disabled={
										saveClick.locked || isRestored || !editor?.isDirty()
									}
									className={
										isRestored || !editor?.isDirty()
											? "button-disabled"
											: undefined
									}
									onClick={() =>
										saveClick.run(() => {
											void save(false);
										})
									}
								>
									{t("scenarioEditor.saveChange")}
								</button>
								<button
									type="button"
									disabled={!isRestored && !editor?.isDirty()}
									className={
										!isRestored && !editor?.isDirty()
											? "button-disabled"
											: undefined
									}
									onClick={openCopyDialog}
								>
									{t(
										scenario.type === "ruleSet"
											? "scenarioEditor.saveAsNewRuleSet"
											: "scenarioEditor.saveAsNewTemplate",
									)}
								</button>
							</>
						)}
					</div>
				</footer>
				{!props.isCurrentGame ? (
					<button
						ref={startButtonRef}
						type="button"
						className="text-button scenario-detail__start"
						onClick={requestStart}
						disabled={!data}
					>
						{scenario.type === "ruleSet"
							? t("scenarioEditor.newGameWithRuleSet")
							: t("scenarioEditor.newGameFromTemplate")}
					</button>
				) : null}
				{copyDialog && !isCurrentGame && !scenarioSave.saving ? (
					<ModalDialog
						open
						onClose={() => setCopyDialog(false)}
						className="save-copy-dialog"
						labelledBy="copy-dialog-title"
					>
						<form
							onSubmit={(event) => {
								event.preventDefault();
								saveClick.run(() => {
									void save(true);
								});
							}}
						>
							<h2 id="copy-dialog-title">{t("scenarioEditor.saveCopy")}</h2>
							<label>
								{t("common.name")}
								<input
									dir="auto"
									data-modal-initial-focus
									required
									value={copyName}
									onChange={(event) =>
										setCopyName(sanitizeText(event.target.value))
									}
								/>
							</label>
							<div>
								<button type="button" onClick={() => setCopyDialog(false)}>
									{t("common.cancel")}
								</button>
								<button type="submit" disabled={saveClick.locked}>
									{t("common.save")}
								</button>
							</div>
						</form>
					</ModalDialog>
				) : null}
				{exitDialog && !scenarioSave.saving ? (
					<ModalDialog
						open
						onClose={() => setExitDialog(false)}
						onBack={onBack}
						className="scenario-exit-dialog"
						role="alertdialog"
						labelledBy="scenario-exit-title"
					>
						<p id="scenario-exit-title">
							{isCurrentGame
								? t("scenarioEditor.unsavedChanges")
								: t(
										scenario.type === "ruleSet"
											? "scenarioEditor.unsavedRuleSet"
											: "scenarioEditor.unsavedTemplate",
									)}
						</p>
						<div>
							<button
								type="button"
								onClick={() => {
									saveClick.run(() => {
										void save(false).then((saved) => {
											if (saved) onBack();
										});
									});
								}}
								disabled={saveClick.locked}
							>
								{t("scenarioEditor.saveAndExit")}
							</button>
							<button type="button" onClick={onBack}>
								{t("scenarioEditor.exitWithoutSaving")}
							</button>
							<button
								type="button"
								data-modal-initial-focus
								onClick={() => setExitDialog(false)}
							>
								{t("common.cancel")}
							</button>
						</div>
					</ModalDialog>
				) : null}
				{startDialog && scenario.type === "ruleSet" && !scenarioSave.saving ? (
					<ModalDialog
						open
						onClose={() => setStartDialog(false)}
						className="scenario-exit-dialog"
						role="alertdialog"
						labelledBy="scenario-start-title"
					>
						<p id="scenario-start-title">
							{t("scenarioEditor.unsavedRuleSet")}
						</p>
						<div>
							<button
								type="button"
								onClick={() => {
									saveClick.run(() => {
										void save(false).then((saved) => {
											if (saved) startScenario();
										});
									});
								}}
								disabled={saveClick.locked}
							>
								{t("scenarioEditor.saveAndContinue")}
							</button>
							<button type="button" onClick={startScenario}>
								{t("scenarioEditor.continueWithoutSaving")}
							</button>
							<button
								type="button"
								data-modal-initial-focus
								onClick={() => setStartDialog(false)}
							>
								{t("common.cancel")}
							</button>
						</div>
					</ModalDialog>
				) : null}
			</section>
			{scenarioSave.dialog}
		</main>
	);
}
