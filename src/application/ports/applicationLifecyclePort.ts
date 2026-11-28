export interface ApplicationLifecyclePort {
	isNativePlatform(): boolean;
	exitApplication(): void;
	addBackButtonListener(handler: () => void): Promise<() => void>;
	addAppStateListener?(handler: (active: boolean) => void): Promise<() => void>;
	waitForAccessibilityWindow?(): Promise<boolean>;
}
