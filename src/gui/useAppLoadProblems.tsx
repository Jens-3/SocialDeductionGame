import type { Dispatch, SetStateAction } from "react";
import { useEffect, useState } from "react";
import { ApplicationOperationError } from "../application/applicationError";
import type {
	ApplicationObjectReadProblem,
	GameUseCases,
} from "../application/gameUseCases";
import type {
	LibraryLoadProblem,
	LibraryRepairReport,
	LibraryUseCases,
} from "../application/libraryUseCases";
import {
	LoadProblemDecisionService,
	sortLoadProblems,
} from "../application/loadProblemQueue";
import {
	LoadProblemResolutionService,
	type QueuedLoadProblem,
} from "../application/loadProblemResolutionService";
import type { PersistenceActivityService } from "../application/persistenceActivityService";
import type {
	ObjectRecoveryResolution,
	StorageRecoverySummary,
} from "../application/storageRecovery";
import {
	createGuiErrorPresentation,
	GuiDisplayError,
	type GuiErrorPresentation,
	guiErrorText,
	objectStoreReadProblemText,
} from "./applicationFailurePresentation";
import type { AppScreen } from "./appTypes";
import type { GuiTranslator } from "./i18n/translate";

class BackgroundCommandRegistry {
	readonly #commandIds = new Set<string>();

	has(commandId: string): boolean {
		return this.#commandIds.has(commandId);
	}

	start(commandId: string): boolean {
		if (this.#commandIds.has(commandId)) return false;
		this.#commandIds.add(commandId);
		return true;
	}

	finish(commandId: string): void {
		this.#commandIds.delete(commandId);
	}
}

export function useAppLoadProblems({
	screen,
	persistenceActivity,
	gameUseCases,
	libraryUseCases,
	t,
	reportApplicationError,
	setApplicationError,
}: {
	screen: AppScreen;
	persistenceActivity?: PersistenceActivityService;
	gameUseCases?: GameUseCases;
	libraryUseCases?: LibraryUseCases;
	t: GuiTranslator;
	reportApplicationError: (context: string, error: unknown) => void;
	setApplicationError: Dispatch<
		SetStateAction<GuiErrorPresentation | undefined>
	>;
}) {
	const libraryBrowseService = libraryUseCases?.browse;
	const libraryRecoveryService = libraryUseCases?.recovery;
	const objectReadProblemService =
		libraryUseCases?.objectProblems ?? gameUseCases?.objectProblems;
	const gamePersistenceService = gameUseCases?.persistence;
	const [writeRecoveries, setWriteRecoveries] = useState<
		StorageRecoverySummary[]
	>([]);
	const [pendingLibraryWrite, setPendingLibraryWrite] =
		useState<StorageRecoverySummary>();
	const [backgroundWriteRecoveryCommands] = useState(
		() => new BackgroundCommandRegistry(),
	);
	const [gameObjectReadProblems, setGameObjectReadProblems] = useState<
		ApplicationObjectReadProblem<"game" | "template">[]
	>([]);
	const [ruleSetReadProblems, setRuleSetReadProblems] = useState<
		ApplicationObjectReadProblem<"ruleSet">[]
	>([]);
	const [objectReadProblemError, setObjectReadProblemError] =
		useState<string>();
	const [isResolvingObjectReadProblem, setIsResolvingObjectReadProblem] =
		useState(false);
	const [libraryLoadProblem, setLibraryLoadProblem] =
		useState<LibraryLoadProblem>();
	const [libraryRepairReport, setLibraryRepairReport] =
		useState<LibraryRepairReport>();
	const [isResolvingLibraryProblem, setIsResolvingLibraryProblem] =
		useState(false);
	const [libraryProblemError, setLibraryProblemError] = useState<string>();
	const [loadProblemDecisionService] = useState(
		() => new LoadProblemDecisionService(),
	);
	const [loadProblemResolutionService] = useState(
		() =>
			new LoadProblemResolutionService(
				loadProblemDecisionService,
				gamePersistenceService,
				libraryRecoveryService,
				objectReadProblemService,
				libraryBrowseService,
			),
	);
	const queuedLoadProblems = sortLoadProblems<QueuedLoadProblem>(
		[
			...writeRecoveries
				.filter((recovery) => !recovery.pendingSaveReason)
				.map((value) => ({
					...value,
					queueType: "write" as const,
					value,
				})),
			...(pendingLibraryWrite
				? [
						{
							...pendingLibraryWrite,
							queueType: "write" as const,
							value: pendingLibraryWrite,
						},
					]
				: []),
			...gameObjectReadProblems.map((value) => ({
				...value,
				queueType: "object" as const,
				value,
			})),
			...ruleSetReadProblems.map((value) => ({
				...value,
				queueType: "object" as const,
				value,
			})),
			...(libraryLoadProblem
				? [
						{
							...libraryLoadProblem,
							queueType: "library" as const,
							value: libraryLoadProblem,
						},
					]
				: []),
		],
		(problem) => {
			if (problem.queueType === "write") return problem.value.recoveryKey;
			if (problem.queueType === "object")
				return "storageKey" in problem.value
					? problem.value.storageKey
					: problem.value.id;
			return "library";
		},
	);
	const displayableProblems =
		loadProblemResolutionService.problemsForDisplay(queuedLoadProblems);
	const activeLoadProblem =
		displayableProblems.find(
			(problem) =>
				problem.queueType === "write" && problem.value.pendingSaveReason,
		) ?? displayableProblems[0];
	const activeProblemGroupSize = activeLoadProblem
		? loadProblemResolutionService.matchingProblemCount(
				queuedLoadProblems,
				activeLoadProblem,
			)
		: 0;
	const activeProblemIdentity = activeLoadProblem
		? activeLoadProblem.queueType === "write"
			? `write:${activeLoadProblem.value.recoveryKey}`
			: activeLoadProblem.queueType === "object"
				? `object:${activeLoadProblem.value.kind}:${
						"storageKey" in activeLoadProblem.value
							? activeLoadProblem.value.storageKey
							: activeLoadProblem.value.id
					}`
				: "library"
		: "";
	const loadProblemProcessingKey =
		loadProblemResolutionService.processingKey(queuedLoadProblems);

	const dismissWriteRecovery = (recovery: StorageRecoverySummary) => {
		if (recovery.pendingSaveReason)
			setPendingLibraryWrite((current) =>
				current?.commandId === recovery.commandId ? undefined : current,
			);
		setWriteRecoveries((current) =>
			current.filter((entry) => entry.commandId !== recovery.commandId),
		);
	};
	const dismissObjectReadProblem = (problem: ApplicationObjectReadProblem) => {
		setObjectReadProblemError(undefined);
		if (problem.kind === "ruleSet") {
			setRuleSetReadProblems((current) =>
				current.filter((entry) => entry.id !== problem.id),
			);
			return;
		}
		setGameObjectReadProblems((current) =>
			current.filter(
				(entry) =>
					entry.kind !== problem.kind ||
					entry.storageKey !== problem.storageKey,
			),
		);
	};
	const resolveObjectReadProblem = async (
		problem: ApplicationObjectReadProblem,
		action:
			| "retry"
			| "export"
			| "delete"
			| "repair"
			| "repairFileName"
			| "keepBoth"
			| "later",
		remember = false,
	): Promise<boolean> => {
		if (!objectReadProblemService && action !== "later" && action !== "retry")
			return false;
		setIsResolvingObjectReadProblem(true);
		setObjectReadProblemError(undefined);
		try {
			const result = await loadProblemResolutionService.resolve(
				{ ...problem, queueType: "object", value: problem },
				action,
				remember,
			);
			if (!result.applied) return false;
			if (result.libraryRepairReport)
				setLibraryRepairReport(result.libraryRepairReport);
			dismissObjectReadProblem(problem);
			if (problem.kind === "ruleSet") await refreshRuleSetReadProblems();
			return true;
		} catch (error) {
			setObjectReadProblemError(guiErrorText(error, t));
			return false;
		} finally {
			setIsResolvingObjectReadProblem(false);
		}
	};
	const restoreBackgroundRecovery = async (
		recovery: StorageRecoverySummary,
		error?: unknown,
	): Promise<void> => {
		loadProblemResolutionService.forget(recovery);
		const expired =
			error instanceof ApplicationOperationError &&
			error.reason === "decisionExpired";
		let refreshedRecoveries: StorageRecoverySummary[] = [];
		try {
			refreshedRecoveries =
				recovery.kind === "ruleSet"
					? ((await libraryRecoveryService?.listWriteRecoveries(
							recovery.pendingSaveReason ? { pendingOnly: true } : undefined,
						)) ?? [])
					: ((await gamePersistenceService?.listWriteRecoveries(
							recovery.kind,
						)) ?? []);
		} catch {
			// Der ursprüngliche Eintrag bleibt als sichere Rückfalloption erhalten.
		}
		const matchingRecoveries = refreshedRecoveries.filter(
			(candidate) =>
				candidate.kind === recovery.kind &&
				candidate.recoveryKey === recovery.recoveryKey &&
				(!expired || candidate.commandId !== recovery.commandId),
		);
		const recoveriesToRestore =
			matchingRecoveries.length > 0 || expired
				? matchingRecoveries
				: [recovery];
		if (recovery.pendingSaveReason)
			setPendingLibraryWrite(
				recoveriesToRestore.find((candidate) => candidate.pendingSaveReason),
			);
		setWriteRecoveries((current) => [
			...current.filter(
				(entry) =>
					!recoveriesToRestore.some(
						(candidate) => candidate.commandId === entry.commandId,
					),
			),
			...recoveriesToRestore,
		]);
		if (error !== undefined)
			reportApplicationError(t("appError.continueStorageCommand"), error);
	};
	const runWriteRecoveryInBackground = (
		recovery: StorageRecoverySummary,
		action: ObjectRecoveryResolution | "later" | "export",
		remember = false,
	): void => {
		if (!backgroundWriteRecoveryCommands.start(recovery.commandId)) return;
		dismissWriteRecovery(recovery);

		void (async () => {
			const result = await loadProblemResolutionService.resolve(
				{ ...recovery, queueType: "write", value: recovery },
				action,
				remember,
			);
			if ("status" in result) {
				await restoreBackgroundRecovery(recovery);
				return;
			}
			if (!result.applied)
				throw new GuiDisplayError(t("error.invalidDecision"));
		})()
			.then(() => {
				if (recovery.kind !== "ruleSet") return;
				void refreshLibraryLoadProblem().catch((error: unknown) =>
					reportApplicationError(t("appError.checkFiles"), error),
				);
			})
			.catch((error: unknown) => restoreBackgroundRecovery(recovery, error))
			.finally(() =>
				backgroundWriteRecoveryCommands.finish(recovery.commandId),
			);
	};
	const deferWriteRecovery = (
		recovery: StorageRecoverySummary,
		remember = false,
	): void => runWriteRecoveryInBackground(recovery, "later", remember);
	const resolveWriteRecovery = (
		recovery: StorageRecoverySummary,
		resolution: ObjectRecoveryResolution,
		remember = false,
	): void => runWriteRecoveryInBackground(recovery, resolution, remember);
	const exportFailedWrite = (recovery: StorageRecoverySummary): void =>
		runWriteRecoveryInBackground(recovery, "export");
	const refreshLibraryLoadProblem = async (): Promise<void> => {
		const problem = await libraryRecoveryService?.inspectLibraryLoadProblem();
		setLibraryLoadProblem(problem);
	};
	const refreshRuleSetReadProblems = async (): Promise<void> => {
		const result = await libraryBrowseService?.listObjects("ruleSet");
		if (result?.status === "loaded") {
			setRuleSetReadProblems(result.problems);
			setLibraryLoadProblem(undefined);
			return;
		}
		setRuleSetReadProblems([]);
		if (result?.status === "expectedFailure") await refreshLibraryLoadProblem();
	};
	const resolveLibraryProblem = async (
		action: "restoreBackup" | "repair" | "createEmpty" | "export" | "later",
		remember = false,
	): Promise<boolean> => {
		if (!libraryRecoveryService) return false;
		setIsResolvingLibraryProblem(true);
		setLibraryProblemError(undefined);
		try {
			if (!libraryLoadProblem) return false;
			const result = await loadProblemResolutionService.resolve(
				{
					...libraryLoadProblem,
					queueType: "library",
					value: libraryLoadProblem,
				},
				action,
				remember,
			);
			if (!result.applied) return false;
			if (result.libraryRepairReport)
				setLibraryRepairReport(result.libraryRepairReport);
			if (action !== "export") setLibraryLoadProblem(undefined);
			return true;
		} catch (error) {
			setLibraryProblemError(guiErrorText(error, t));
			return false;
		} finally {
			setIsResolvingLibraryProblem(false);
		}
	};

	// Die Identität und Generation sind hier absichtlich die einzigen Auslöser;
	// die Handler gehören zur jeweils dadurch ausgelösten Render-Version.
	/* eslint-disable react-hooks/exhaustive-deps -- siehe Begründung oben */
	// biome-ignore lint/correctness/useExhaustiveDependencies: siehe Begründung oben
	useEffect(() => {
		let active = true;
		void loadProblemResolutionService
			.applyRemembered(
				queuedLoadProblems,
				async ({ problem, libraryRepairReport }) => {
					if (!active) return;
					if (problem.queueType === "write")
						dismissWriteRecovery(problem.value);
					else if (problem.queueType === "object") {
						dismissObjectReadProblem(problem.value);
						if (problem.value.kind === "ruleSet")
							await refreshRuleSetReadProblems();
					} else setLibraryLoadProblem(undefined);
					if (libraryRepairReport) setLibraryRepairReport(libraryRepairReport);
				},
			)
			.catch((error: unknown) => {
				if (active) reportApplicationError(t("appError.checkFiles"), error);
			});
		return () => {
			active = false;
		};
	}, [loadProblemProcessingKey]);
	/* eslint-enable react-hooks/exhaustive-deps */
	useEffect(() => {
		if (!libraryRecoveryService) return;
		let active = true;
		let refreshTimer: number | undefined;
		const scheduleRefresh = () => {
			window.clearTimeout(refreshTimer);
			// Let Persistence register a failed write after the adapter reports completion.
			refreshTimer = window.setTimeout(() => {
				void libraryRecoveryService
					.listWriteRecoveries({ pendingOnly: true })
					.then((recoveries) => {
						if (active)
							setPendingLibraryWrite(
								recoveries.find(
									(recovery) =>
										!backgroundWriteRecoveryCommands.has(recovery.commandId),
								),
							);
					})
					.catch(() => undefined);
			});
		};
		const unsubscribe = persistenceActivity?.subscribe(scheduleRefresh);
		scheduleRefresh();
		return () => {
			active = false;
			window.clearTimeout(refreshTimer);
			unsubscribe?.();
		};
	}, [
		libraryRecoveryService,
		persistenceActivity,
		backgroundWriteRecoveryCommands,
	]);
	useEffect(() => {
		let active = true;
		if (screen !== "loadGame" && screen !== "newGame" && screen !== "scenarios")
			return;
		void (async () => {
			if (screen === "loadGame") {
				const result = await gamePersistenceService?.listObjects("game");
				if (!active) return;
				if (result?.status === "expectedFailure")
					throw new Error(objectStoreReadProblemText(result.problem, t));
				setGameObjectReadProblems(result?.problems ?? []);
				setWriteRecoveries(
					(await gamePersistenceService?.listWriteRecoveries("game")) ?? [],
				);
				return;
			}

			const [
				templateResult,
				ruleSetResult,
				templateRecoveries,
				libraryRecoveries,
			] = await Promise.all([
				gamePersistenceService?.listObjects("template"),
				libraryBrowseService?.listObjects("ruleSet"),
				gamePersistenceService?.listWriteRecoveries("template") ??
					Promise.resolve([]),
				libraryRecoveryService?.listWriteRecoveries() ?? Promise.resolve([]),
			]);
			if (!active) return;
			if (templateResult?.status === "expectedFailure")
				throw new Error(objectStoreReadProblemText(templateResult.problem, t));
			setGameObjectReadProblems(templateResult?.problems ?? []);
			setWriteRecoveries([...templateRecoveries, ...libraryRecoveries]);
			const pendingWrite = libraryRecoveries.find(
				(recovery) =>
					recovery.pendingSaveReason &&
					!backgroundWriteRecoveryCommands.has(recovery.commandId),
			);
			if (pendingWrite) setPendingLibraryWrite(pendingWrite);
			if (
				libraryRecoveries.length === 0 &&
				ruleSetResult?.status === "expectedFailure"
			)
				setLibraryLoadProblem(
					await libraryRecoveryService?.inspectLibraryLoadProblem(),
				);
			else if (ruleSetResult?.status === "loaded") {
				setLibraryLoadProblem(undefined);
				setRuleSetReadProblems(ruleSetResult.problems);
			}
			if (ruleSetResult?.status === "expectedFailure")
				setRuleSetReadProblems([]);
		})().catch((error: unknown) => {
			if (active) {
				const presentation = createGuiErrorPresentation(error, t);
				setApplicationError({
					...presentation,
					message: `${t("appError.checkFiles")} ${presentation.message}`,
				});
			}
		});
		return () => {
			active = false;
		};
	}, [
		gamePersistenceService,
		backgroundWriteRecoveryCommands,
		libraryBrowseService,
		libraryRecoveryService,
		screen,
		t,
		setApplicationError,
	]);
	return {
		libraryRepairReport,
		setLibraryRepairReport,
		activeLoadProblem,
		activeProblemIdentity,
		queuedLoadProblems,
		activeProblemGroupSize,
		resolveWriteRecovery,
		exportFailedWrite,
		deferWriteRecovery,
		isResolvingObjectReadProblem,
		objectReadProblemError,
		resolveObjectReadProblem,
		isResolvingLibraryProblem,
		libraryProblemError,
		resolveLibraryProblem,
	};
}
export type AppLoadProblems = ReturnType<typeof useAppLoadProblems>;
