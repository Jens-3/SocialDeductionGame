import { useEffect, useLayoutEffect, useRef } from "react";
import { createGuiTranslator } from "./i18n/translate";

export function RoleRevealScreen({
	language,
	step,
	isRevealed,
	onToggle,
	onBack,
	onNext,
}: {
	language: string;
	step: {
		playerName: string;
		seatNumber: number;
		shownRoleNames: string[];
	};
	isRevealed: boolean;
	onToggle: () => void;
	onBack: () => void;
	onNext: () => void;
}) {
	const t = createGuiTranslator(language);
	const cardRef = useRef<HTMLButtonElement>(null);
	useLayoutEffect(() => {
		cardRef.current?.focus();
	}, []);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			event.preventDefault();
			onBack();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onBack]);
	return (
		<main className="role-reveal-screen">
			<button
				ref={cardRef}
				type="button"
				className="role-reveal-content"
				onClick={onToggle}
			>
				{isRevealed ? (
					<div className="role-reveal-value">
						<p>
							<bdi>{step.playerName}</bdi>:
						</p>
						<p>
							<bdi>{step.shownRoleNames[0] ?? t("game.noRole")}</bdi>
						</p>
						{step.shownRoleNames.length > 1 ? (
							<p className="role-reveal-additional-roles" dir="auto">
								{step.shownRoleNames.slice(1).join(", ")}
							</p>
						) : null}
					</div>
				) : (
					<p className="role-reveal-prompt">
						{t("game.roleReveal.prompt", {
							player: step.playerName,
							seat: step.seatNumber,
						})}
					</p>
				)}
			</button>
			<div className="visually-hidden" role="status">
				{isRevealed ? step.shownRoleNames.join(", ") || t("game.noRole") : ""}
			</div>
			{!isRevealed ? (
				<nav
					className="role-reveal-navigation"
					aria-label={t("game.roleReveal.navigation")}
				>
					<button
						type="button"
						onClick={(event) => {
							event.stopPropagation();
							onBack();
						}}
					>
						{t("common.back")}
					</button>
					<button
						type="button"
						onClick={(event) => {
							event.stopPropagation();
							onNext();
						}}
					>
						{t("common.next")}
					</button>
				</nav>
			) : null}
		</main>
	);
}
