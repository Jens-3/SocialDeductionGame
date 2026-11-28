import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { TutorialEntry } from "./TutorialScreen";
import type { GameSaveWorkflow } from "./useGameSaveWorkflow";

export function GameMenu({
	language,
	restored,
	saving,
	canSaveAs,
	canSaveAsTemplate,
	canShufflePlayers,
	onClose,
	requestExit,
	onManageGameEntities,
	onRandomizeRoles,
	onShufflePlayers,
	onEditRolesForShowing,
	onShowLog,
	onOpenSettings,
}: {
	language: string;
	restored?: boolean;
	saving: Pick<GameSaveWorkflow, "saveGame" | "requestSaveAs" | "saveError">;
	canSaveAs: boolean;
	canSaveAsTemplate: boolean;
	canShufflePlayers: boolean;
	onClose: () => void;
	requestExit: () => void;
	onManageGameEntities: () => void;
	onRandomizeRoles: () => void;
	onShufflePlayers: () => void;
	onEditRolesForShowing: () => void;
	onShowLog: () => void;
	onOpenSettings: () => void;
}) {
	const t = createGuiTranslator(language);
	const { saveGame, requestSaveAs, saveError } = saving;
	return (
		<ModalDialog
			open
			onClose={() => onClose()}
			className="action-sheet"
			label={t("game.menu.title")}
		>
			<header>
				<h2>{t("game.menu.title")}</h2>
				<button
					type="button"
					className="sheet-close-button"
					aria-label={t("common.close")}
					onClick={() => onClose()}
				>
					×
				</button>
			</header>
			<nav
				className="action-sheet-action-list game-action-menu"
				aria-label={t("game.menu.actions")}
			>
				<button
					data-testid="game-save"
					type="button"
					className={restored ? "button-disabled" : undefined}
					disabled={restored}
					onClick={() => void saveGame()}
				>
					<span aria-hidden="true">💾</span> {t("game.menu.save")}
				</button>
				<button
					type="button"
					className={canSaveAs ? undefined : "button-disabled"}
					disabled={!canSaveAs}
					onClick={() => void requestSaveAs("game")}
				>
					<span aria-hidden="true">📝</span> {t("game.menu.saveAs")}
				</button>
				<button
					type="button"
					className={canSaveAsTemplate ? undefined : "button-disabled"}
					disabled={!canSaveAsTemplate}
					onClick={() => void requestSaveAs("template")}
				>
					<span aria-hidden="true">📋</span> {t("game.menu.saveAsTemplate")}
				</button>
				<button type="button" className="danger-action" onClick={requestExit}>
					<span aria-hidden="true">🚪</span> {t("game.menu.exit")}
				</button>
				<hr />
				<button
					type="button"
					onClick={() => {
						onClose();
						onManageGameEntities();
					}}
				>
					<span aria-hidden="true">🧩</span> {t("game.menu.manageEntities")}
				</button>
				<button
					type="button"
					onClick={() => {
						onClose();
						onRandomizeRoles();
					}}
				>
					<span aria-hidden="true">🎲</span> {t("game.menu.randomizeRoles")}
				</button>
				<button
					type="button"
					disabled={!canShufflePlayers}
					className={!canShufflePlayers ? "button-disabled" : undefined}
					onClick={() => {
						onClose();
						onShufflePlayers();
					}}
				>
					<span aria-hidden="true">🔀</span> {t("game.menu.shufflePlayers")}
				</button>
				<button
					type="button"
					onClick={() => {
						onClose();
						onEditRolesForShowing();
					}}
				>
					<span aria-hidden="true">👁</span> {t("game.menu.rolesForShowing")}
				</button>
				<hr />
				<button
					type="button"
					onClick={() => {
						onClose();
						onShowLog();
					}}
				>
					<span aria-hidden="true">📜</span> {t("game.menu.showLog")}
				</button>
				<button
					type="button"
					onClick={() => {
						onClose();
						onOpenSettings();
					}}
				>
					<span aria-hidden="true">⚙</span> {t("game.menu.settings")}
				</button>
				<hr />
				<TutorialEntry language={language} />
			</nav>
			{saveError ? <p className="load-error">{saveError}</p> : null}
		</ModalDialog>
	);
}
