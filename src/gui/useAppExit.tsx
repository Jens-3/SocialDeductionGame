import { useEffect, useState } from "react";
import type { ApplicationLifecyclePort } from "../application/ports/applicationLifecyclePort";

export function useAppExit({
	applicationLifecycle,
	activeWriteCount,
}: {
	applicationLifecycle?: ApplicationLifecyclePort;
	activeWriteCount: number;
}) {
	const [isAppExitDialogOpen, setIsAppExitDialogOpen] = useState(false);
	const [isExitGracePeriodExpired, setIsExitGracePeriodExpired] =
		useState(false);
	const [isBrowserExited, setIsBrowserExited] = useState(false);

	const exitApplication = () => {
		if (applicationLifecycle?.isNativePlatform())
			applicationLifecycle.exitApplication();
		else setIsBrowserExited(true);
	};
	const openAppExitDialog = () => {
		setIsExitGracePeriodExpired(false);
		setIsAppExitDialogOpen(true);
	};
	const canExitApplication = activeWriteCount === 0 || isExitGracePeriodExpired;
	const attemptExitApplication = () => {
		if (canExitApplication) exitApplication();
	};
	useEffect(() => {
		if (!isAppExitDialogOpen) return;
		const timer = window.setTimeout(
			() => setIsExitGracePeriodExpired(true),
			2_000,
		);
		return () => window.clearTimeout(timer);
	}, [isAppExitDialogOpen]);

	return {
		isAppExitDialogOpen,
		setIsAppExitDialogOpen,
		isExitGracePeriodExpired,
		isBrowserExited,
		setIsBrowserExited,
		openAppExitDialog,
		canExitApplication,
		attemptExitApplication,
	};
}
export type AppExitWorkflow = ReturnType<typeof useAppExit>;
