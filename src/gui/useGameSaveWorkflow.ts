import { useRef, useState } from "react";
import { isObjectSaveInterruptedError } from "../application/storageRecovery";
import {
	GuiDisplayError,
	guiErrorText,
} from "./applicationFailurePresentation";
import { createGuiTranslator } from "./i18n/translate";

export type GameSaveActions = {
	onSave: () => Promise<void>;
	onContinueStorageCommand?: (
		commandId: string,
		decision: "retry" | "cancel" | "finishLater" | "overwrite" | "keepBoth",
	) => Promise<void>;

	onSuggestSaveAsName?: () => Promise<string>;
	onSaveAs?: (name: string) => Promise<void>;
	onSuggestTemplateName?: () => Promise<string>;
	onSaveAsTemplate?: (name: string) => Promise<void>;
};

export function useGameSaveWorkflow({
	language,
	closeMenu,
	onSave,
	onContinueStorageCommand,
	onSuggestSaveAsName,
	onSaveAs,
	onSuggestTemplateName,
	onSaveAsTemplate,
}: GameSaveActions & { language: string; closeMenu: () => void }) {
	const t = createGuiTranslator(language);
	const [isExitDialogOpen, setIsExitDialogOpen] = useState(false);
	const [saveAsMode, setSaveAsMode] = useState<"game" | "template">();
	const [saveAsName, setSaveAsName] = useState("");
	const [isSavingAs, setIsSavingAs] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const savingRef = useRef(false);
	const [saveError, setSaveError] = useState<string>();
	const [isSaveRecoveryOpen, setIsSaveRecoveryOpen] = useState(false);
	const [saveRecoveryCommandId, setSaveRecoveryCommandId] = useState<string>();
	const [saveRecoveryReason, setSaveRecoveryReason] = useState<
		"diskFull" | "writeFailure" | "targetExists"
	>("writeFailure");
	const [isResolvingRecovery, setIsResolvingRecovery] = useState(false);
	const isResolvingSaveRecoveryRef = useRef(false);
	const saveGame = async () => {
		if (savingRef.current) return false;
		savingRef.current = true;
		setIsSaving(true);
		setSaveError(undefined);
		try {
			await onSave();
			closeMenu();
			return true;
		} catch (error) {
			if (isObjectSaveInterruptedError(error)) {
				setSaveRecoveryCommandId(error.commandId);
				setSaveRecoveryReason(error.reason);
				closeMenu();
				setIsExitDialogOpen(false);
				setIsSaveRecoveryOpen(true);
				return false;
			}
			setSaveError(guiErrorText(error, t));
			return false;
		} finally {
			savingRef.current = false;
			setIsSaving(false);
		}
	};
	const requestSaveAs = async (mode: "game" | "template") => {
		if (isSavingAs) return;
		const suggestName =
			mode === "game" ? onSuggestSaveAsName : onSuggestTemplateName;
		const saveAs = mode === "game" ? onSaveAs : onSaveAsTemplate;
		if (!suggestName || !saveAs) return;
		setSaveError(undefined);
		try {
			setSaveAsName(await suggestName());
			closeMenu();
			setSaveAsMode(mode);
		} catch (error) {
			setSaveError(guiErrorText(error, t));
		}
	};
	const saveGameAs = async () => {
		const saveAs = saveAsMode === "game" ? onSaveAs : onSaveAsTemplate;
		if (!saveAs) return;
		setSaveError(undefined);
		setIsSavingAs(true);
		try {
			await saveAs(saveAsName);
			setSaveAsMode(undefined);
		} catch (error) {
			if (isObjectSaveInterruptedError(error)) {
				setSaveRecoveryCommandId(error.commandId);
				setSaveRecoveryReason(error.reason);
				setSaveAsMode(undefined);
				setIsSaveRecoveryOpen(true);
			} else setSaveError(guiErrorText(error, t));
		} finally {
			setIsSavingAs(false);
		}
	};

	const continueStorageCommand = async (
		decision: "retry" | "cancel" | "finishLater" | "overwrite" | "keepBoth",
	) => {
		const commandId = saveRecoveryCommandId;
		if (!commandId || !onContinueStorageCommand)
			throw new GuiDisplayError(t("game.storageCommandInactive"));
		await onContinueStorageCommand(commandId, decision);
		setIsSaveRecoveryOpen(false);
	};
	const resolveStorageDecision = async (
		decision: "retry" | "cancel" | "finishLater" | "overwrite" | "keepBoth",
	) => {
		if (isResolvingSaveRecoveryRef.current) return;
		isResolvingSaveRecoveryRef.current = true;
		setSaveError(undefined);
		setIsResolvingRecovery(true);
		try {
			await continueStorageCommand(decision);
		} catch (error) {
			if (isObjectSaveInterruptedError(error)) {
				setSaveRecoveryCommandId(error.commandId);
				setSaveRecoveryReason(error.reason);
			}
			setSaveError(guiErrorText(error, t));
		} finally {
			isResolvingSaveRecoveryRef.current = false;
			setIsResolvingRecovery(false);
		}
	};
	const resolveStorageCollision = resolveStorageDecision;
	const finishSaveRecoveryLater = () => resolveStorageDecision("finishLater");
	const retrySaveRecovery = () => {
		void resolveStorageDecision("retry");
	};
	const restoreSaveRecovery = () => {
		void resolveStorageDecision("cancel");
	};

	return {
		isExitDialogOpen,
		setIsExitDialogOpen,
		saveAsMode,
		setSaveAsMode,
		saveAsName,
		setSaveAsName,
		isSavingAs,
		isSaving,
		saveError,
		isSaveRecoveryOpen,
		saveRecoveryReason,
		isResolvingRecovery,
		saveGame,
		requestSaveAs,
		saveGameAs,
		resolveStorageCollision,
		finishSaveRecoveryLater,
		retrySaveRecovery,
		restoreSaveRecovery,
	};
}

export type GameSaveWorkflow = ReturnType<typeof useGameSaveWorkflow>;
