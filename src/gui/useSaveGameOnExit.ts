import { useRef, useState } from "react";
import { ApplicationOperationError } from "../application/applicationError";
import type {
	GamePersistenceService,
	LoadedGameDocument,
} from "../application/gameUseCases";
import { isObjectSaveInterruptedError } from "../application/storageRecovery";

type SaveFailure = {
	error: unknown;
	commandId?: string;
	targetExists?: boolean;
};

function isExpired(error: unknown): boolean {
	return (
		error instanceof ApplicationOperationError &&
		error.reason === "decisionExpired"
	);
}

export function useSaveGameOnExit({
	persistence,
	goHome,
	returnToGame,
	releaseGame,
	acceptSavedGame,
}: {
	persistence?: GamePersistenceService;
	goHome: () => void;
	returnToGame: () => void;
	releaseGame: () => Promise<void>;
	acceptSavedGame: (game: LoadedGameDocument) => boolean;
}) {
	const [state, setState] = useState<"saving" | "resolving" | SaveFailure>();
	const busyRef = useRef(false);

	const save = async (
		pending?: SaveFailure,
		decision: "retry" | "overwrite" | "keepBoth" = "retry",
	) => {
		if (!persistence || busyRef.current) return;
		busyRef.current = true;
		setState("saving");
		try {
			const saved = pending?.commandId
				? await persistence.continueGameSave(pending.commandId, decision)
				: await persistence.saveLoadedGame();
			if (!("status" in saved) && acceptSavedGame(saved)) setState(undefined);
			else {
				returnToGame();
				setState(undefined);
			}
		} catch (error) {
			setState(
				isObjectSaveInterruptedError(error)
					? {
							error,
							commandId: error.commandId,
							targetExists: error.reason === "targetExists",
						}
					: isExpired(error)
						? { error }
						: { ...pending, error },
			);
		} finally {
			busyRef.current = false;
		}
	};

	const failure = typeof state === "object" ? state : undefined;
	const leave = async (discard: boolean) => {
		if (!failure || busyRef.current) return;
		busyRef.current = true;
		setState("resolving");
		try {
			if (failure.commandId && persistence) {
				try {
					await persistence.continueGameFileAction(failure.commandId, "cancel");
				} catch (error) {
					if (!isExpired(error)) throw error;
				}
			}
			if (discard) await releaseGame();
			else returnToGame();
			setState(undefined);
		} catch (error) {
			setState({ ...failure, error });
		} finally {
			busyRef.current = false;
		}
	};

	return {
		active: state !== undefined,
		busy: state === "saving" || state === "resolving",
		failure,
		start: () => {
			if (!persistence || busyRef.current) return;
			goHome();
			void save();
		},
		retry: (decision?: "retry" | "overwrite" | "keepBoth") =>
			void save(failure, decision),
		returnToGame: () => void leave(false),
		discard: () => void leave(true),
	};
}
