import { useEffect, useLayoutEffect, useRef } from "react";

const TRANSFER_DESCRIPTION_DURATION_MS = 2000;

export type ActionSheetMode = "rename" | "duplicate" | "delete";

type TransferFeedback = {
	announce?: (withFocus?: boolean) => void;
	description?: string;
};

export function useActionSheetFocus(
	mode: ActionSheetMode | undefined,
	open: boolean,
	waitForAccessibilityWindow?: () => Promise<boolean>,
) {
	const formRef = useRef<HTMLFormElement>(null);
	const actionsRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const returnKeyRef = useRef<string | null>(undefined);
	const transferReturnRef = useRef<{ key: string } & TransferFeedback>(
		undefined,
	);
	const previousMode = useRef(mode);

	useLayoutEffect(() => {
		const previous = previousMode.current;
		previousMode.current = mode;
		if (mode) {
			formRef.current
				?.querySelector<HTMLElement>("[data-modal-initial-focus]")
				?.focus();
		} else if (previous) {
			actionsRef.current
				?.querySelector<HTMLButtonElement>(`[data-action-mode="${previous}"]`)
				?.focus();
		}
	}, [mode]);

	useEffect(() => {
		if (open) return;
		const transfer = transferReturnRef.current;
		const key = transfer?.key ?? returnKeyRef.current;
		if (key === undefined) return;
		transferReturnRef.current = undefined;
		returnKeyRef.current = undefined;
		const button = Array.from(
			listRef.current?.querySelectorAll<HTMLButtonElement>(
				"[data-action-key]",
			) ?? [],
		).find((candidate) => candidate.dataset.actionKey === key);
		const target = button ?? titleRef.current;
		target?.focus();
		if (transfer) {
			if (target)
				focusAfterSystemDialog(target, waitForAccessibilityWindow, transfer);
			else transfer.announce?.();
		}
	}, [open, waitForAccessibilityWindow]);

	const restoreTransferAction = (action: HTMLButtonElement) => {
		if (!actionsRef.current?.contains(action)) return;
		action.focus();
		focusAfterSystemDialog(action, waitForAccessibilityWindow);
	};

	return {
		formRef,
		actionsRef,
		listRef,
		titleRef,
		setReturnKey: (key: string | null) => {
			returnKeyRef.current = key;
		},
		setTransferReturn: (transfer: { key: string } & TransferFeedback) => {
			transferReturnRef.current = transfer;
		},
		restoreTransferAction,
	};
}

function focusAfterSystemDialog(
	target: HTMLElement,
	waitForAccessibilityWindow?: () => Promise<boolean>,
	feedback?: TransferFeedback,
): void {
	if (!waitForAccessibilityWindow) {
		feedback?.announce?.();
		return;
	}
	void waitForAccessibilityWindow().then((ready) => {
		if (!target.isConnected) return;
		if (ready && target === document.activeElement)
			moveWebViewAccessibilityFocus(target, feedback);
		else feedback?.announce?.();
	});
}

function moveWebViewAccessibilityFocus(
	target: HTMLElement,
	feedback?: TransferFeedback,
): void {
	const original = new URL(window.location.href);
	const previousId = target.id;
	const anchor = previousId || "action-sheet-return-focus";
	const destination = new URL(original);
	destination.hash = anchor;
	if (destination.href === original.href) {
		feedback?.announce?.();
		return;
	}

	const previousDescription = target.getAttribute("aria-describedby");
	const description = feedback?.description
		? document.createElement("span")
		: undefined;
	if (description) {
		description.id = `${anchor}-description`;
		description.hidden = true;
		description.textContent = feedback?.description ?? "";
		target.append(description);
		target.setAttribute(
			"aria-describedby",
			[previousDescription, description.id].filter(Boolean).join(" "),
		);
	}

	const clearDescription = () => {
		if (!description?.parentNode) return;
		description.remove();
		if (previousDescription === null)
			target.removeAttribute("aria-describedby");
		else target.setAttribute("aria-describedby", previousDescription);
	};
	// Keep the focus anchor for navigation, but let the one-time description expire.
	const descriptionTimer = description
		? window.setTimeout(clearDescription, TRANSFER_DESCRIPTION_DURATION_MS)
		: undefined;
	const controller = new AbortController();
	const cleanup = () => {
		controller.abort();
		window.clearTimeout(descriptionTimer);
		clearDescription();
		if (window.location.href === destination.href)
			window.history.replaceState(window.history.state, "", original.href);
		if (!previousId && target.id === anchor) target.removeAttribute("id");
	};
	if (!previousId) target.id = anchor;
	// A same-document anchor also moves Chromium's accessibility cursor.
	// Keep the anchor through TalkBack traversal and clear it on the next action.
	const options = { capture: true, signal: controller.signal };
	document.addEventListener("click", cleanup, options);
	document.addEventListener("keydown", cleanup, options);
	document.addEventListener(
		"focusin",
		(event) => {
			if (event.target !== target) cleanup();
		},
		options,
	);
	const announce = feedback?.announce;
	if (description) {
		announce?.(true);
	} else if (announce) {
		// Present the live-region text after the same-document focus change.
		const announceAfterAnchor = () => {
			window.clearTimeout(fallback);
			window.removeEventListener("hashchange", announceAfterAnchor);
			window.setTimeout(() => {
				if (target.isConnected) announce();
			}, 500);
		};
		const fallback = window.setTimeout(announceAfterAnchor, 350);
		window.addEventListener("hashchange", announceAfterAnchor, { once: true });
	}
	window.location.replace(destination.href);
}
