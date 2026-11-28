import { resolveGuiLocale } from "./i18n/translate";

const labels = {
	de: {
		rotate: "Sitzkreis drehen",
		counterclockwise: "Gegen den Uhrzeigersinn drehen",
		clockwise: "Im Uhrzeigersinn drehen",
		pan: "Ausschnitt verschieben",
		left: "Ausschnitt nach links verschieben",
		up: "Ausschnitt nach oben verschieben",
		down: "Ausschnitt nach unten verschieben",
		right: "Ausschnitt nach rechts verschieben",
	},
	en: {
		rotate: "Rotate seating circle",
		counterclockwise: "Rotate counterclockwise",
		clockwise: "Rotate clockwise",
		pan: "Move viewport",
		left: "Move viewport left",
		up: "Move viewport up",
		down: "Move viewport down",
		right: "Move viewport right",
	},
};

const panDirections = [
	{ direction: "left", arrow: "←", x: -1, y: 0 },
	{ direction: "up", arrow: "↑", x: 0, y: -1 },
	{ direction: "down", arrow: "↓", x: 0, y: 1 },
	{ direction: "right", arrow: "→", x: 1, y: 0 },
] as const;

export function SeatCircleControls({
	language,
	onRotate,
	onPan,
}: {
	language: string;
	onRotate?: (direction: -1 | 1) => void;
	onPan?: (x: number, y: number) => void;
}) {
	const lang = resolveGuiLocale(language).languageCode === "de" ? "de" : "en";
	const text = labels[lang];
	return (
		<div className="seat-circle-controls" lang={lang}>
			{onRotate && (
				<fieldset className="seat-circle-control-group">
					<legend>{text.rotate}</legend>
					<button
						type="button"
						className="interactive-surface"
						aria-label={text.counterclockwise}
						aria-controls="seat-circle-content"
						onClick={() => onRotate(-1)}
					>
						<span aria-hidden="true">↶</span>
					</button>
					<button
						type="button"
						className="interactive-surface"
						aria-label={text.clockwise}
						aria-controls="seat-circle-content"
						onClick={() => onRotate(1)}
					>
						<span aria-hidden="true">↷</span>
					</button>
				</fieldset>
			)}
			{onPan && (
				<fieldset className="seat-circle-control-group">
					<legend>{text.pan}</legend>
					{panDirections.map(({ direction, arrow, x, y }) => (
						<button
							key={direction}
							type="button"
							className="interactive-surface"
							aria-label={text[direction]}
							aria-controls="seat-circle-content"
							onClick={() => onPan(x, y)}
						>
							<span aria-hidden="true">{arrow}</span>
						</button>
					))}
				</fieldset>
			)}
		</div>
	);
}
