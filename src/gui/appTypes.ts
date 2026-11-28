import type { AppearanceService } from "../application/appearanceService";
import type { AppSettings } from "../application/appSettings";
import type { GameUseCases } from "../application/gameUseCases";
import type { ImageResourceService } from "../application/imageResourceService";
import type { LibraryUseCases } from "../application/libraryUseCases";
import type { MotionPreferenceService } from "../application/motionPreferenceService";
import type { PersistenceActivityService } from "../application/persistenceActivityService";
import type { ApplicationLifecyclePort } from "../application/ports/applicationLifecyclePort";
import type { HapticFeedbackPort } from "../application/ports/hapticFeedbackPort";
import type { ScreenOrientationPort } from "../application/ports/screenOrientationPort";
import type { ScreenWakeLockPort } from "../application/ports/screenWakeLockPort";
import type { RuleSetExportService } from "../application/ruleSetExportService";
import type { SettingsService } from "../application/settingsService";

export type AppProps = {
	currentGameName?: string;
	currentGameId?: string;
	onContinueGame?: () => void;
	initialSettings?: AppSettings;
	initialError?: string;
	settingsService?: SettingsService;
	gameUseCases?: GameUseCases;
	libraryUseCases?: LibraryUseCases;
	ruleSetExportService?: RuleSetExportService;
	imageResourceService?: ImageResourceService;
	appearanceService?: AppearanceService;
	motionPreferenceService?: MotionPreferenceService;
	applicationLifecycle?: ApplicationLifecyclePort;
	persistenceActivity?: PersistenceActivityService;
	hapticFeedback?: HapticFeedbackPort;
	screenOrientation?: ScreenOrientationPort;
	screenWakeLock?: ScreenWakeLockPort;
};

export type AppScreen =
	| "home"
	| "newGame"
	| "loadGame"
	| "scenarios"
	| "settings"
	| "game"
	| "gameEditor"
	| "roleDistribution"
	| "rolesForShowing";
export type RunAppAction = <Result>(
	context: string,
	action: () => Result,
) => Result | undefined;
