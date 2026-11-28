import { useEffect, useRef, useState } from "react";

const CLICK_COOLDOWN_MS = 500;

export function useClickCooldown(durationMs = CLICK_COOLDOWN_MS): {
	locked: boolean;
	run(action: () => void): boolean;
} {
	const lockedRef = useRef(false);
	const timerRef = useRef<number | undefined>(undefined);
	const [locked, setLocked] = useState(false);
	useEffect(
		() => () => {
			if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
		},
		[],
	);
	return {
		locked,
		run(action) {
			if (lockedRef.current) return false;
			lockedRef.current = true;
			setLocked(true);
			timerRef.current = window.setTimeout(() => {
				lockedRef.current = false;
				timerRef.current = undefined;
				setLocked(false);
			}, durationMs);
			action();
			return true;
		},
	};
}
