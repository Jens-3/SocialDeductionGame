import { type CSSProperties, useEffect, useRef, useState } from "react";

const BURSTS = [
	{ left: "25%", top: "25%", delay: 0, color: "#ffca68" },
	{ left: "72%", top: "32%", delay: 0.3, color: "#79dfff" },
	{ left: "48%", top: "18%", delay: 0.6, color: "#ff9fcb" },
];
const PARTICLES = Array.from({ length: 16 }, (_, index) => {
	const angle = (index / 16) * Math.PI * 2;
	return {
		id: index,
		x: `${(Math.cos(angle) * 4.5).toFixed(3)}rem`,
		y: `${(Math.sin(angle) * 4.5).toFixed(3)}rem`,
	};
});

export function Day365Fireworks({
	gameId,
	currentNight,
	phase,
	active,
	reduceMotion,
}: {
	gameId: string;
	currentNight: number;
	phase: "setup" | "night" | "day";
	active: boolean;
	reduceMotion: boolean;
}) {
	const previousTimeRef = useRef({ gameId, currentNight, phase });
	const celebratedGamesRef = useRef(new Set<string>());
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const previous = previousTimeRef.current;
		previousTimeRef.current = { gameId, currentNight, phase };
		const celebrate =
			active &&
			previous.gameId === gameId &&
			previous.currentNight === 365 &&
			previous.phase === "night" &&
			currentNight === 365 &&
			phase === "day" &&
			!celebratedGamesRef.current.has(gameId);
		if (celebrate) celebratedGamesRef.current.add(gameId);
		const start = window.setTimeout(() => setVisible(celebrate), 0);
		const finish = window.setTimeout(() => setVisible(false), 2000);
		return () => {
			window.clearTimeout(start);
			window.clearTimeout(finish);
		};
	}, [gameId, currentNight, phase, active]);

	if (!visible || !active || currentNight !== 365 || phase !== "day")
		return null;

	return (
		<div
			className={`day-365-fireworks${reduceMotion ? " day-365-fireworks--static" : ""}`}
			aria-hidden="true"
		>
			<span className="day-365-fireworks__static">🎆</span>
			{BURSTS.map((burst) => (
				<div
					key={burst.color}
					className="day-365-fireworks__burst"
					style={
						{
							left: burst.left,
							top: burst.top,
							color: burst.color,
							"--burst-delay": `${burst.delay}s`,
						} as CSSProperties
					}
				>
					{PARTICLES.map((particle) => (
						<span
							key={particle.id}
							className="day-365-fireworks__particle"
							style={
								{
									"--particle-x": particle.x,
									"--particle-y": particle.y,
								} as CSSProperties
							}
						/>
					))}
				</div>
			))}
		</div>
	);
}
