import { type ReactNode, useEffect, useRef, useState } from "react";
import { createGuiTranslator, resolveGuiLocale } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { germanTutorial } from "./tutorial.de";
import { englishTutorial } from "./tutorial.en";

export function TutorialEntry({ language }: { language: string }) {
	const [open, setOpen] = useState(false);
	const t = createGuiTranslator(language);
	return (
		<>
			<button
				type="button"
				className="menu-button interactive-surface tutorial-button"
				onClick={() => setOpen(true)}
			>
				<span aria-hidden="true">ⓘ</span> {t("common.tutorial")}
			</button>
			{open ? (
				<TutorialScreen language={language} onBack={() => setOpen(false)} />
			) : null}
		</>
	);
}

export function TutorialScreen({
	language,
	onBack,
}: {
	language: string;
	onBack: () => void;
}) {
	const t = createGuiTranslator(language);
	const [contentLanguage, setContentLanguage] = useState<"de" | "en">(() =>
		resolveGuiLocale(language).languageCode === "de" ? "de" : "en",
	);
	const content = contentLanguage === "de" ? germanTutorial : englishTutorial;
	const languageButtonRef = useRef<HTMLButtonElement>(null);
	const pendingLanguageRef = useRef<"de" | "en" | null>(null);
	useEffect(() => {
		if (pendingLanguageRef.current !== contentLanguage) return;
		pendingLanguageRef.current = null;
		languageButtonRef.current?.focus({ preventScroll: true });
	}, [contentLanguage]);
	return (
		<ModalDialog
			open
			onClose={onBack}
			className="tutorial-page"
			labelledBy="tutorial-title"
		>
			<header className="screen-header tutorial-page__header">
				<button type="button" className="icon-button" onClick={onBack}>
					<span className="navigation-back-icon" aria-hidden="true">
						‹
					</span>
					<span className="visually-hidden">{t("common.back")}</span>
				</button>
				<h1>{t("common.tutorial")}</h1>
				<span className="tutorial-page__languages">
					{(["de", "en"] as const).map((tutorialLanguage, index) => (
						<span key={tutorialLanguage} lang={tutorialLanguage}>
							{index > 0 ? <span aria-hidden="true"> | </span> : null}
							{contentLanguage === tutorialLanguage ? (
								<strong aria-current="true">
									{tutorialLanguage === "de" ? "Deutsch" : "English"}
								</strong>
							) : (
								<button
									type="button"
									ref={languageButtonRef}
									onClick={() => {
										pendingLanguageRef.current = tutorialLanguage;
										setContentLanguage(tutorialLanguage);
									}}
								>
									{tutorialLanguage === "de" ? "Deutsch" : "English"}
								</button>
							)}
						</span>
					))}
				</span>
			</header>
			<article className="tutorial-page__content" lang={contentLanguage}>
				<h1 id="tutorial-title">{content.title}</h1>
				<p>{content.introduction}</p>
				<nav
					aria-label={content.contentsLabel}
					className="tutorial-page__contents"
				>
					<h2>{content.contentsLabel}</h2>
					{content.chapters.map((chapter) => (
						<div key={chapter.id}>
							<a href={`#tutorial-${chapter.id}`}>{chapter.title}</a>
							<ul>
								{chapter.sections.map((section) => (
									<li key={section.id}>
										<a href={`#tutorial-${section.id}`}>{section.title}</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</nav>
				{content.chapters.map((chapter) => (
					<section key={chapter.id} aria-labelledby={`tutorial-${chapter.id}`}>
						<h2 id={`tutorial-${chapter.id}`}>{chapter.title}</h2>
						{chapter.sections.map((section) => (
							<section
								key={section.id}
								aria-labelledby={`tutorial-${section.id}`}
							>
								<h3 id={`tutorial-${section.id}`}>{section.title}</h3>
								{section.paragraphs.map((paragraph) => (
									<p key={paragraph}>{renderTutorialText(paragraph)}</p>
								))}
								{"bullets" in section && section.bullets ? (
									<ul>
										{section.bullets.map((bullet) => (
											<li key={bullet.label}>
												<strong>{bullet.label}:</strong> {bullet.text}
											</li>
										))}
									</ul>
								) : null}
								{"closingParagraph" in section && section.closingParagraph ? (
									<p>{section.closingParagraph}</p>
								) : null}
							</section>
						))}
					</section>
				))}
			</article>
		</ModalDialog>
	);
}

function renderTutorialText(text: string): ReactNode[] {
	const parts: ReactNode[] = [];
	let offset = 0;
	for (const match of text.matchAll(/\*\*(.+?)\*\*/gu)) {
		parts.push(text.slice(offset, match.index));
		parts.push(<strong key={match.index}>{match[1]}</strong>);
		offset = match.index + match[0].length;
	}
	parts.push(text.slice(offset));
	return parts;
}
