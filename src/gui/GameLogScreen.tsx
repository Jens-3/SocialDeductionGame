import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gameLogEntryText } from "./gameLogPresentation";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";

export function GameLogScreen({
	entries,
	language,
	onBack,
	onDeleteEntry,
	onClear,
}: {
	entries: Array<{
		id: string;
		night: number;
		phase: string;
		createdAt: string;
		type: string;
		text: string;
		payload?: Record<string, unknown>;
	}>;
	language: string;
	onBack: () => void;
	onDeleteEntry: (logEntryId: string) => boolean;
	onClear: () => boolean;
}) {
	const t = createGuiTranslator(language);
	const [isClearConfirmationOpen, setIsClearConfirmationOpen] = useState(false);
	const titleRef = useRef<HTMLHeadingElement>(null);
	useLayoutEffect(() => {
		titleRef.current?.focus();
	}, []);
	useEffect(() => {
		if (isClearConfirmationOpen) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			event.preventDefault();
			onBack();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onBack, isClearConfirmationOpen]);
	return (
		<main className="app-shell game-log-shell">
			<section className="game-log-screen">
				<header className="screen-header">
					<button
						type="button"
						className="icon-button"
						aria-label={t("game.backToGame")}
						onClick={onBack}
					>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
					</button>
					<div>
						<p className="eyebrow">{t("game.currentGame")}</p>
						<h1 ref={titleRef} tabIndex={-1}>
							{t("game.log.title")}
						</h1>
					</div>
				</header>
				{entries.length > 0 ? (
					<ol className="game-log-list">
						{entries.map((entry) => (
							<li key={entry.id} className="game-log-entry">
								<header>
									<strong>{formatLogGameTime(entry, t)}</strong>
									<div className="game-log-entry__actions">
										<time dateTime={entry.createdAt}>
											{formatLogCreatedAt(entry.createdAt, language)}
										</time>
										<button
											type="button"
											className="icon-button interactive-surface danger-action game-log-entry__delete"
											aria-label={t("common.delete")}
											onClick={() => onDeleteEntry(entry.id)}
										>
											<span aria-hidden="true">🗑</span>
										</button>
									</div>
								</header>
								<p>{gameLogEntryText(entry, t)}</p>
							</li>
						))}
					</ol>
				) : (
					<p className="empty-state">{t("game.log.empty")}</p>
				)}
				<div className="exit-dialog-actions centered-dialog-actions game-log-actions">
					<button
						type="button"
						className="danger-action"
						disabled={entries.length === 0}
						onClick={() => setIsClearConfirmationOpen(true)}
					>
						{t("common.delete")}
					</button>
					<button type="button" onClick={onBack}>
						{t("common.cancel")}
					</button>
				</div>
				{isClearConfirmationOpen ? (
					<ModalDialog
						open
						onClose={() => setIsClearConfirmationOpen(false)}
						className="seat-action-confirmation"
						role="alertdialog"
						labelledBy="clear-log-confirmation-title"
					>
						<h2 id="clear-log-confirmation-title">
							{t("game.log.title")} <br />
							{t("game.deleteQuestion")}
						</h2>
						<div className="exit-dialog-actions centered-dialog-actions seat-action-confirmation__actions">
							<button
								type="button"
								className="danger-action"
								onClick={() => {
									if (onClear()) setIsClearConfirmationOpen(false);
								}}
							>
								{t("common.ok")}
							</button>
							<button
								type="button"
								data-modal-initial-focus
								onClick={() => setIsClearConfirmationOpen(false)}
							>
								{t("game.seatActionCancel")}
							</button>
						</div>
					</ModalDialog>
				) : null}
			</section>
		</main>
	);
}

function formatLogGameTime(
	entry: { night: number; phase: string },
	t: ReturnType<typeof createGuiTranslator>,
): string {
	if (entry.night === 0 || entry.phase === "setup") return t("game.setup");
	if (entry.phase === "night")
		return t("game.nightNumber", { number: entry.night });
	if (entry.phase === "day")
		return t("game.dayNumber", { number: entry.night });
	return `${entry.phase} ${entry.night}`;
}

function formatLogCreatedAt(value: string, language: string): string {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? value : date.toLocaleString(language);
}
