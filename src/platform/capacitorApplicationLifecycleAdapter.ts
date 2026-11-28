import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor, registerPlugin } from "@capacitor/core";
import type { ApplicationLifecyclePort } from "../application/ports/applicationLifecyclePort";

const nativeAccessibility = registerPlugin<{
	waitForWindow(): Promise<{ ready: boolean }>;
}>("AppAccessibility");

export class CapacitorApplicationLifecycleAdapter
	implements ApplicationLifecyclePort
{
	isNativePlatform(): boolean {
		return Capacitor.isNativePlatform();
	}

	waitForAccessibilityWindow = async (): Promise<boolean> => {
		if (Capacitor.getPlatform() !== "android") return false;
		try {
			return (await nativeAccessibility.waitForWindow()).ready;
		} catch (error) {
			console.error("Android accessibility window could not be checked", error);
			return false;
		}
	};

	exitApplication(): void {
		if (this.isNativePlatform()) void CapacitorApp.exitApp();
	}

	async addBackButtonListener(handler: () => void): Promise<() => void> {
		if (!this.isNativePlatform()) return () => {};
		const listener = await CapacitorApp.addListener("backButton", handler);
		return () => {
			void listener.remove();
		};
	}

	async addAppStateListener(
		handler: (active: boolean) => void,
	): Promise<() => void> {
		if (!this.isNativePlatform()) return () => {};
		const listener = await CapacitorApp.addListener(
			"appStateChange",
			({ isActive }) => handler(isActive),
		);
		return () => {
			void listener.remove();
		};
	}
}
