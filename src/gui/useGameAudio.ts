import { useEffect, useState } from "react";
import {
	type AudioStatus,
	GameAudio,
	type GameAudioOptions,
} from "./gameAudio";

function enabledButton(target: EventTarget | null): Element | null {
	if (!(target instanceof Element)) return null;
	const button = target.closest(
		'button, input[type="button"], input[type="submit"], input[type="reset"], [role="button"]',
	);
	return button &&
		!button.matches(":disabled") &&
		!button.closest('[inert], [aria-disabled="true"]')
		? button
		: null;
}

export function useGameAudio(options: GameAudioOptions) {
	const [engine] = useState(() => new GameAudio());
	const [status, setStatus] = useState<AudioStatus>("off");
	const [visible, setVisible] = useState(() => !document.hidden);
	useEffect(() => {
		const unsubscribe = engine.subscribe(setStatus);
		const activate = () => engine.activate();
		let soundedButton: Element | null = null;
		const pointerDown = (event: PointerEvent) => {
			if (!event.isPrimary || event.button !== 0) return;
			const button = enabledButton(event.target);
			const mouse = event.pointerType === "mouse";
			// A first touch can unlock audio only after the finger is lifted.
			soundedButton = button && engine.pressButton(mouse) ? button : null;
			if (!soundedButton && mouse) activate();
		};
		const pointerCancel = (event: PointerEvent) => {
			if (event.isPrimary) soundedButton = null;
		};
		const click = (event: MouseEvent) => {
			const button = enabledButton(event.target);
			const alreadySounded = event.detail > 0 && button === soundedButton;
			if (event.detail > 0) soundedButton = null;
			if (button && (alreadySounded || engine.pressButton())) return;
			activate();
		};
		const visibility = () => setVisible(!document.hidden);
		document.addEventListener("pointerdown", pointerDown, true);
		document.addEventListener("pointercancel", pointerCancel, true);
		document.addEventListener("keydown", activate, true);
		document.addEventListener("click", click, true);
		document.addEventListener("visibilitychange", visibility);
		return () => {
			unsubscribe();
			document.removeEventListener("pointerdown", pointerDown, true);
			document.removeEventListener("pointercancel", pointerCancel, true);
			document.removeEventListener("keydown", activate, true);
			document.removeEventListener("click", click, true);
			document.removeEventListener("visibilitychange", visibility);
			engine.close();
		};
	}, [engine]);
	const {
		gameId,
		phase,
		active,
		musicEnabled,
		effectsEnabled,
		musicVolume,
		effectsVolume,
	} = options;
	useEffect(() => {
		engine.configure({
			gameId,
			phase,
			active: active && visible,
			musicEnabled,
			effectsEnabled,
			musicVolume,
			effectsVolume,
		});
	}, [
		engine,
		gameId,
		phase,
		active,
		visible,
		musicEnabled,
		effectsEnabled,
		musicVolume,
		effectsVolume,
	]);
	return { status, startAudio: () => engine.activate() };
}
