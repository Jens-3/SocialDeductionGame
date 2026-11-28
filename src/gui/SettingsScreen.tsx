import { lazy, Suspense, useId, useRef, useState } from "react";
import { appMetadata } from "../application/appMetadata";
import type {
	AppSettings,
	TextSize,
	ThemePreference,
} from "../application/appSettings";
import type {
	LibraryBackupService,
	LibraryRestorePreview,
} from "../application/libraryUseCases";
import { exportStatus, guiErrorText } from "./applicationFailurePresentation";
import {
	applicationObjectSuccessText,
	downloadRequestedText,
} from "./applicationSuccessPresentation";
import { supportedGuiLanguageTags } from "./i18n/registry";
import { createGuiTranslator } from "./i18n/translate";
import { ModalDialog } from "./ModalDialog";
import { thirdPartyLicenseSubtitle } from "./thirdPartyLicenseSubtitle";

const SoftwareLicenseText = lazy(() => import("./SoftwareLicenseText"));
const ThirdPartyLicenseViews = lazy(() =>
	import("./ThirdPartyLicenseViews").then((module) => ({
		default: module.ThirdPartyLicenseViews,
	})),
);

export type SettingsScreenProps = {
	onBack: () => void;
	settings: AppSettings;
	translationLanguage?: string;
	onSettingsChange: (settings: AppSettings) => void;
	libraryBackupService?: LibraryBackupService;
	isSaving?: boolean;
	saveError?: string;
	canShare?: boolean;
};

const languageDisplayNameOverrides: Readonly<Record<string, string>> = {
	as: "Assamese",
	ay: "Aymara",
	bm: "Bambara",
	bo: "Tibetan",
	bs: "Bosnian",
	bt: "Tibetan",
	cop: "Coptic",
	crs: "Seychellois Creole",
	cy: "Welsh",
	dsb: "Lower Sorbian",
	dv: "Dhivehi",
	dz: "Dzongkha",
	ee: "Ewe",
	ems: "Alutiiq / Sugpiaq",
	eo: "Esperanto",
	ff: "Fulfulde",
	fj: "Fijian",
	fy: "West Frisian",
	ga: "Irish",
	gd: "Scottish Gaelic",
	gn: "Guarani",
	ha: "Hausa",
	hsb: "Upper Sorbian",
	ht: "Haitian Creole",
	ig: "Igbo",
	"iu-Cans": "Inuktitut (Syllabics)",
	"iu-Latn": "Inuktitut (Latin)",
	jbn: "Nafusi",
	jv: "Javanese",
	kg: "Kikongo / Kongo",
	kl: "Kalaallisut / Greenlandic",
	km: "Khmer",
	ku: "Kurdish (Kurmanji)",
	ktu: "Kituba",
	la: "Latin",
	lb: "Luxembourgish",
	lg: "Luganda",
	ln: "Lingala",
	lua: "Tshiluba / Luba-Lulua",
	mg: "Malagasy",
	mh: "Marshallese",
	ml: "Malayalam",
	mt: "Maltese",
	nds: "Low German",
	ne: "Nepali",
	nn: "Norwegian Nynorsk",
	nr: "Southern Ndebele",
	nso: "Sepedi / Nord-Sotho",
	ny: "Chichewa",
	om: "Oromo",
	or: "Odia",
	ps: "Pashto",
	qu: "Quechua",
	rmo: "Sintitikes / Sinte Romani",
	rn: "Kirundi",
	rw: "Kinyarwanda",
	sd: "Sindhi",
	sg: "Sango",
	sm: "Samoan",
	sn: "Shona",
	so: "Somali",
	ss: "Swati",
	st: "Southern Sotho",
	su: "Sundanese",
	syr: "Syriac",
	tet: "Tetum",
	tg: "Tajik",
	thv: "Tahaggart-Tamahaq",
	ti: "Tigrinya",
	tk: "Turkmen",
	tn: "Tswana",
	to: "Tongan",
	tpi: "Tok Pisin",
	ts: "Tsonga",
	tw: "Twi",
	ug: "Uyghur",
	ve: "Venda",
	wo: "Wolof",
	xh: "Xhosa",
	yi: "Yiddish",
	yo: "Yoruba",
	ynk: "Naukan-Yupik",
	zgh: "Standard Moroccan Tamazight",
};

const feedbackAddress = (x: string) => {
	const a = "\x40";
	const b = "de";

	return `${x}${a}web.${b}`;
};

export function SettingsScreen({
	onBack,
	settings,
	translationLanguage = settings.language,
	onSettingsChange,
	libraryBackupService,
	isSaving = false,
	saveError,
	canShare = false,
}: SettingsScreenProps) {
	const {
		language,
		theme,
		textSize,
		reduceMotion,
		hideExpiredStatuses,
		unlockSeatOrderByDefault,
		seatCircleFirstSeatAtTop,
		seatCircleClockwise,
		showRoleSymbols,
		keepScreenAwake,
		hapticFeedback,
		autoRotate,
	} = settings;
	const t = createGuiTranslator(translationLanguage);
	const languageOptions: ReadonlyArray<readonly [string, string]> = [
		["system", t("settings.language.system")],
		...supportedGuiLanguageTags
			.map(
				(languageTag) =>
					[languageTag, displayLanguageName(languageTag)] as const,
			)
			.sort(([leftTag], [rightTag]) => compareLanguageTags(leftTag, rightTag)),
	];
	const restoreInputRef = useRef<HTMLInputElement>(null);
	const [restoreFile, setRestoreFile] = useState<File>();
	const [restorePreview, setRestorePreview] = useState<LibraryRestorePreview>();
	const [libraryMessage, setLibraryMessage] = useState<string>();
	const [libraryError, setLibraryError] = useState<string>();
	const [isResolvingRestore, setIsResolvingRestore] = useState(false);
	const [isLicenseOpen, setIsLicenseOpen] = useState(false);
	const [isThirdPartyLicensesOpen, setIsThirdPartyLicensesOpen] =
		useState(false);
	const resolvingRestoreRef = useRef(false);
	const exportBackup = async () => {
		if (!libraryBackupService) return;
		setLibraryError(undefined);
		setLibraryMessage(undefined);
		try {
			const result = await libraryBackupService.exportLibraryBackup();
			const status = exportStatus(result, t);
			if (status === "cancelled") return;
			setLibraryMessage(
				status === "downloadRequested"
					? downloadRequestedText("library", translationLanguage)
					: t("settings.backupCreated"),
			);
		} catch (error) {
			setLibraryError(guiErrorText(error, t));
		}
	};
	const shareBackup = async () => {
		if (!libraryBackupService) return;
		setLibraryError(undefined);
		setLibraryMessage(undefined);
		try {
			const result = await libraryBackupService.shareLibraryBackup();
			const status = exportStatus(result, t);
			if (status === "cancelled") return;
			setLibraryMessage(
				status === "downloadRequested"
					? downloadRequestedText("library", translationLanguage)
					: t("settings.backupShared"),
			);
		} catch (error) {
			setLibraryError(guiErrorText(error, t));
		}
	};
	const restoreBackup = async (
		resolution: "replace" | "repair" | "importValidObjects",
	) => {
		if (!libraryBackupService || !restorePreview || resolvingRestoreRef.current)
			return;
		resolvingRestoreRef.current = true;
		setIsResolvingRestore(true);
		setLibraryError(undefined);
		try {
			const result = await libraryBackupService.resolveLibraryBackupRestore(
				restorePreview.commandId,
				resolution,
			);
			setRestoreFile(undefined);
			setRestorePreview(undefined);
			if (result.status === "cancelled") return;
			const discarded =
				resolution === "importValidObjects"
					? result.preview.discardedObjectCount
					: 0;
			setLibraryMessage(
				discarded > 0
					? t("settings.restoreDiscarded", { count: discarded })
					: applicationObjectSuccessText(result, t),
			);
		} catch (error) {
			setLibraryError(guiErrorText(error, t));
		} finally {
			resolvingRestoreRef.current = false;
			setIsResolvingRestore(false);
		}
	};
	const cancelRestore = async () => {
		if (!libraryBackupService || !restorePreview || resolvingRestoreRef.current)
			return;
		resolvingRestoreRef.current = true;
		setIsResolvingRestore(true);
		setLibraryError(undefined);
		try {
			await libraryBackupService.resolveLibraryBackupRestore(
				restorePreview.commandId,
				"cancel",
			);
		} catch (error) {
			setLibraryError(guiErrorText(error, t));
		} finally {
			resolvingRestoreRef.current = false;
			setIsResolvingRestore(false);
			setRestoreFile(undefined);
			setRestorePreview(undefined);
		}
	};

	return (
		<main className="app-shell settings-shell">
			<section className="settings-screen" aria-labelledby="settings-title">
				<header className="screen-header settings-header">
					<button
						type="button"
						data-testid="settings-back"
						className={isSaving ? "icon-button button-disabled" : "icon-button"}
						disabled={isSaving}
						onClick={onBack}
					>
						<span className="navigation-back-icon" aria-hidden="true">
							‹
						</span>
						<span className="visually-hidden">{t("common.back")}</span>
					</button>
					<h1 id="settings-title" tabIndex={-1}>
						{t("settings.title")}
					</h1>
				</header>

				<SettingsGroup title={t("settings.general")}>
					<LanguageSelect
						testId="settings-language"
						label={t("settings.language")}
						closeLabel={t("common.close")}
						value={language}
						disabled={isSaving}
						onChange={(value) => {
							onSettingsChange({ ...settings, language: value });
						}}
						options={languageOptions}
					/>
					<SettingSelect
						testId="settings-theme"
						label={t("settings.appearance")}
						value={theme}
						disabled={isSaving}
						onChange={(value) =>
							onSettingsChange({
								...settings,
								theme: value as ThemePreference,
							})
						}
						options={[
							["system", t("settings.theme.system")],
							["light", t("settings.theme.light")],
							["dark", t("settings.theme.dark")],
						]}
					/>
				</SettingsGroup>

				<SettingsGroup title={t("audio.title")}>
					<p className="prototype-note">{t("audio.description")}</p>
					{(["music", "effects"] as const).map((channel) => {
						const enabledKey =
							channel === "music" ? "musicEnabled" : "effectsEnabled";
						const volumeKey =
							channel === "music" ? "musicVolume" : "effectsVolume";
						return (
							<div key={channel}>
								<label className="setting-row">
									<span>
										{t(channel === "music" ? "audio.music" : "audio.effects")}
									</span>
									<input
										type="checkbox"
										className="switch-input"
										data-testid={`settings-${channel}-enabled`}
										checked={settings[enabledKey]}
										disabled={isSaving}
										onChange={(event) =>
											onSettingsChange({
												...settings,
												[enabledKey]: event.target.checked,
											})
										}
									/>
								</label>
								<label className="setting-row setting-row--adaptive">
									<span>
										{t("audio.volume")}{" "}
										<output role="none">
											{Math.round(settings[volumeKey] * 100)} %
										</output>
									</span>
									<input
										className="setting-row__control"
										type="range"
										min="0"
										max="100"
										step="1"
										data-testid={`settings-${channel}-volume`}
										aria-label={t(
											channel === "music"
												? "audio.musicVolume"
												: "audio.effectsVolume",
										)}
										value={Math.round(settings[volumeKey] * 100)}
										disabled={isSaving || !settings[enabledKey]}
										onChange={(event) =>
											onSettingsChange({
												...settings,
												[volumeKey]: Number(event.target.value) / 100,
											})
										}
									/>
								</label>
							</div>
						);
					})}
				</SettingsGroup>

				<SettingsGroup title={t("settings.duringGame")}>
					<label className="setting-row">
						<span>{t("game.unlockSeatOrder")}</span>
						<input
							data-testid="settings-keep-awake"
							type="checkbox"
							className="switch-input"
							checked={unlockSeatOrderByDefault}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									unlockSeatOrderByDefault: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>
							{t(
								seatCircleFirstSeatAtTop
									? "settings.seatCircleNorthFirst"
									: "settings.seatCircleNorthLast",
							)}
						</span>
						<input
							data-testid="settings-haptics"
							type="checkbox"
							className="switch-input"
							checked={seatCircleFirstSeatAtTop}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									seatCircleFirstSeatAtTop: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>
							{t(
								seatCircleClockwise
									? "settings.seatCircleClockwise"
									: "settings.seatCircleCounterClockwise",
							)}
						</span>
						<input
							data-testid="settings-auto-rotate"
							type="checkbox"
							className="switch-input"
							checked={seatCircleClockwise}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									seatCircleClockwise: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>{t("settings.hideExpiredStatuses")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={hideExpiredStatuses}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									hideExpiredStatuses: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>{t("rolesForShowing.showSymbol")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={showRoleSymbols}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									showRoleSymbols: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>{t("settings.keepScreenAwake")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={keepScreenAwake}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									keepScreenAwake: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>{t("settings.hapticFeedback")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={hapticFeedback}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									hapticFeedback: event.target.checked,
								})
							}
						/>
					</label>
					<label className="setting-row">
						<span>{t("settings.autoRotate")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={autoRotate}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									autoRotate: event.target.checked,
								})
							}
						/>
					</label>
				</SettingsGroup>

				<SettingsGroup title={t("settings.accessibility")}>
					<SettingSelect
						label={t("settings.textSize")}
						value={textSize}
						disabled={isSaving}
						onChange={(value) =>
							onSettingsChange({
								...settings,
								textSize: value as TextSize,
							})
						}
						options={[
							["small", t("settings.textSize.small")],
							["standard", t("settings.textSize.standard")],
							["large", t("settings.textSize.large")],
						]}
					/>
					<label className="setting-row">
						<span>{t("settings.reduceMotion")}</span>
						<input
							type="checkbox"
							className="switch-input"
							checked={reduceMotion}
							disabled={isSaving}
							onChange={(event) =>
								onSettingsChange({
									...settings,
									reduceMotion: event.target.checked,
								})
							}
						/>
					</label>
				</SettingsGroup>

				<SettingsGroup title={t("settings.data")}>
					<button
						data-testid="settings-export"
						type="button"
						className="setting-row setting-action-button"
						onClick={() => void exportBackup()}
						disabled={!libraryBackupService || isSaving}
					>
						<span>{t("settings.createBackup")}</span>
						<small>{t("settings.exportLibrary")}</small>
					</button>
					{canShare ? (
						<button
							data-testid="settings-share"
							type="button"
							className="setting-row setting-action-button"
							onClick={() => void shareBackup()}
							disabled={!libraryBackupService || isSaving}
						>
							<span>{t("settings.shareBackup")}</span>
							<small>{t("settings.shareLibrary")}</small>
						</button>
					) : null}
					<button
						data-testid="settings-restore"
						type="button"
						className="setting-row setting-action-button"
						onClick={() => restoreInputRef.current?.click()}
						disabled={!libraryBackupService || isSaving}
					>
						<span>{t("settings.restoreLibrary")}</span>
						<small>{t("settings.replaceLibrary")}</small>
					</button>
					<input
						data-testid="settings-restore-input"
						ref={restoreInputRef}
						type="file"
						accept=".json,application/json"
						hidden
						aria-label={t("settings.restoreLibrary")}
						onChange={(event) => {
							const file = event.target.files?.[0];
							if (file && libraryBackupService) {
								setLibraryError(undefined);
								setLibraryMessage(undefined);
								void libraryBackupService
									.prepareLibraryBackupRestore(file)
									.then((preview) => {
										if ("status" in preview) return;
										setRestoreFile(file);
										setRestorePreview(preview);
									})
									.catch((error: unknown) =>
										setLibraryError(guiErrorText(error, t)),
									);
							}
							event.target.value = "";
						}}
					/>
				</SettingsGroup>
				<p
					className={libraryMessage ? "prototype-note" : "visually-hidden"}
					role="status"
				>
					{libraryMessage}
				</p>
				{libraryError ? (
					<p className="load-error" role="alert">
						{libraryError}
					</p>
				) : null}
				{saveError ? (
					<p className="load-error" role="alert">
						{saveError}
					</p>
				) : null}
				{restoreFile && restorePreview ? (
					<ModalDialog
						open
						onClose={() => void cancelRestore()}
						className="library-restore-dialog"
						role="alertdialog"
						labelledBy="library-restore-title"
					>
						<h2 id="library-restore-title">{t("settings.replaceQuestion")}</h2>
						<p>
							{t("settings.replaceDescription", {
								fileName: restoreFile.name,
							})}
							<br />
							{t("settings.currentStorageVersion")}:{" "}
							{restorePreview.currentStorageVersion ?? t("settings.unknown")}
							<br />
							{t("settings.importedStorageVersion")}:{" "}
							{restorePreview.importedStorageVersion}
							<br />
							{t("settings.validRuleSets")}: {restorePreview.validObjectCount}
							<br />
							{t("settings.discardedRuleSets")}:{" "}
							{restorePreview.discardedObjectCount}
							{restorePreview.discardedRuleSetIds.length > 0 ? (
								<>
									<br />
									{t("settings.invalidRuleSetsDiscarded", {
										ids: restorePreview.discardedRuleSetIds.join(", "),
									})}
								</>
							) : null}
						</p>
						<div>
							<button
								type="button"
								data-modal-initial-focus
								disabled={isResolvingRestore}
								onClick={() => void cancelRestore()}
							>
								{t("common.cancel")}
							</button>
							{hasRestoreDecision(restorePreview, "importValidObjects") ? (
								<>
									<button
										type="button"
										disabled={isResolvingRestore}
										onClick={() => void restoreBackup("importValidObjects")}
									>
										{t("settings.importValidOnly")}
									</button>
									<button
										type="button"
										disabled={isResolvingRestore}
										onClick={() => void restoreBackup("repair")}
									>
										{t("settings.tryRepair")}
									</button>
								</>
							) : hasRestoreDecision(restorePreview, "repair") ? (
								<button
									data-testid="settings-restore-confirm"
									type="button"
									disabled={isResolvingRestore}
									onClick={() => void restoreBackup("repair")}
								>
									{t("settings.tryRepair")}
								</button>
							) : (
								<button
									data-testid="settings-restore-confirm"
									type="button"
									disabled={isResolvingRestore}
									onClick={() => void restoreBackup("replace")}
								>
									{t("settings.restoreLibrary")}
								</button>
							)}
						</div>
					</ModalDialog>
				) : null}

				<SettingsGroup title={t("settings.about")}>
					<PlannedSetting
						label={t("settings.version")}
						value={appMetadata.version}
					/>
					<PlannedSetting
						label={t("settings.softwareLicense")}
						value={appMetadata.softwareLicenseName}
					/>
					<PlannedSetting
						label={t("settings.copyrightHolder")}
						value={appMetadata.author}
					/>
					<p className="license-notice">{t("settings.licenseNotice")}</p>
					<p className="license-notice">
						{t("settings.licenseSummaryDisclaimer")}
					</p>
					<button
						type="button"
						className="setting-row setting-action-button"
						onClick={() => setIsLicenseOpen(true)}
					>
						<span>{t("settings.viewLicense")}</span>
						<small>{appMetadata.licenseSpdx}</small>
					</button>
					<button
						type="button"
						className="setting-row setting-action-button"
						onClick={() => setIsThirdPartyLicensesOpen(true)}
					>
						<span>{t("settings.openSourceLicenses")}</span>
						<small>{thirdPartyLicenseSubtitle(translationLanguage)}</small>
					</button>
					<button
						type="button"
						className="setting-row setting-action-button"
						onClick={() => {
							window.location.href = `mailto:${feedbackAddress("SocialDeductionGame")}`;
						}}
					>
						<span>{t("settings.feedback")}</span>
						<small>{feedbackAddress("SocialDeductionGame")}</small>
					</button>
				</SettingsGroup>
				{isLicenseOpen ? (
					<ModalDialog
						open
						onClose={() => setIsLicenseOpen(false)}
						className="license-dialog action-sheet"
						labelledBy="software-license-title"
					>
						<header>
							<h2 id="software-license-title">{t("settings.viewLicense")}</h2>
							<button
								type="button"
								className="sheet-close-button"
								data-modal-initial-focus
								onClick={() => setIsLicenseOpen(false)}
							>
								<span aria-hidden="true">×</span>
								<span className="visually-hidden">{t("common.close")}</span>
							</button>
						</header>
						<p className="license-dialog__copyright">
							{appMetadata.copyrightNotice}
						</p>
						<Suspense fallback={<p role="status">{t("loadGame.loading")}</p>}>
							<SoftwareLicenseText />
						</Suspense>
					</ModalDialog>
				) : null}
				{isThirdPartyLicensesOpen ? (
					<ModalDialog
						open
						onClose={() => setIsThirdPartyLicensesOpen(false)}
						className="license-dialog action-sheet"
						labelledBy="third-party-licenses-title"
					>
						<header>
							<h2 id="third-party-licenses-title">
								{t("settings.openSourceLicenses")}
							</h2>
							<button
								type="button"
								className="sheet-close-button"
								data-modal-initial-focus
								onClick={() => setIsThirdPartyLicensesOpen(false)}
							>
								<span aria-hidden="true">×</span>
								<span className="visually-hidden">{t("common.close")}</span>
							</button>
						</header>
						<Suspense fallback={<p role="status">{t("loadGame.loading")}</p>}>
							<ThirdPartyLicenseViews />
						</Suspense>
					</ModalDialog>
				) : null}
			</section>
		</main>
	);
}

function displayLanguageName(languageTag: string): string {
	const override = languageDisplayNameOverrides[languageTag];
	if (override) return override;
	try {
		return (
			new Intl.DisplayNames([languageTag], { type: "language" }).of(
				languageTag,
			) ?? languageTag
		);
	} catch {
		return languageTag;
	}
}

function compareLanguageTags(left: string, right: string): number {
	if (left === right) return 0;
	return left < right ? -1 : 1;
}

function hasRestoreDecision(
	preview: LibraryRestorePreview,
	decision: string,
): boolean {
	return (preview.availableDecisions as readonly string[]).includes(decision);
}

function SettingsGroup({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="settings-group">
			<h2>{title}</h2>
			<div className="settings-group__content">{children}</div>
		</section>
	);
}

function SettingSelect({
	testId,
	label,
	value,
	options,
	onChange,
	disabled = false,
}: {
	testId?: string;
	label: string;
	value: string;
	options: ReadonlyArray<readonly [string, string]>;
	onChange: (value: string) => void;
	disabled?: boolean;
}) {
	return (
		<label className="setting-row setting-row--adaptive">
			<span>{label}</span>
			<select
				className="setting-row__control"
				data-testid={testId}
				value={value}
				disabled={disabled}
				onChange={(event) => onChange(event.target.value)}
			>
				{options.map(([optionValue, optionLabel]) => (
					<option value={optionValue} key={optionValue}>
						{optionLabel}
					</option>
				))}
			</select>
		</label>
	);
}

function LanguageSelect({
	testId,
	label,
	closeLabel,
	value,
	options,
	onChange,
	disabled = false,
}: {
	testId?: string;
	label: string;
	closeLabel: string;
	value: string;
	options: ReadonlyArray<readonly [string, string]>;
	onChange: (value: string) => void;
	disabled?: boolean;
}) {
	const [isOpen, setIsOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [focusedOption, setFocusedOption] = useState(value);
	const dialogId = useId();
	const titleId = useId();
	const selectedLabelId = useId();
	const listRef = useRef<HTMLDivElement>(null);
	const selectedLabel =
		options.find(([optionValue]) => optionValue === value)?.[1] ?? value;
	const normalizedQuery = normalizeLanguageSearch(query);
	const filteredOptions = options.filter(([optionValue, optionLabel]) =>
		normalizeLanguageSearch(`${optionLabel} ${optionValue}`).includes(
			normalizedQuery,
		),
	);
	const tabOption = filteredOptions.some(([option]) => option === focusedOption)
		? focusedOption
		: filteredOptions[0]?.[0];
	const open = () => {
		setFocusedOption(value);
		setIsOpen(true);
	};
	const close = () => {
		setIsOpen(false);
		setQuery("");
	};

	return (
		<div className="setting-row setting-row--adaptive language-select">
			<span>{label}</span>
			<button
				type="button"
				data-testid={testId}
				className="setting-row__control language-select__trigger"
				role="combobox"
				aria-label={label}
				aria-haspopup="dialog"
				aria-expanded={isOpen}
				aria-controls={isOpen ? dialogId : undefined}
				aria-describedby={selectedLabelId}
				disabled={disabled}
				onClick={open}
				onKeyDown={(event) => {
					if (event.key !== "ArrowDown") return;
					event.preventDefault();
					open();
				}}
			>
				<bdi id={selectedLabelId}>{selectedLabel}</bdi>
				<span aria-hidden="true">
					<svg viewBox="0 0 24 24" focusable="false">
						<title>{label}</title>
						<path d="m6 9 6 6 6-6" />
					</svg>
				</span>
			</button>

			{isOpen ? (
				<ModalDialog
					id={dialogId}
					open
					onClose={close}
					className="language-picker action-sheet"
					labelledBy={titleId}
				>
					<header>
						<h2 id={titleId}>{label}</h2>
						<button
							type="button"
							className="sheet-close-button"
							onClick={close}
						>
							<span aria-hidden="true">×</span>
							<span className="visually-hidden">{closeLabel}</span>
						</button>
					</header>
					<label className="language-picker__search">
						<span className="language-picker__search-icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" focusable="false">
								<title>{label}</title>
								<circle cx="11" cy="11" r="6" />
								<path d="m16 16 4 4" />
							</svg>
						</span>
						<span className="visually-hidden">{label}</span>
						<input
							data-modal-initial-focus
							dir="auto"
							type="search"
							value={query}
							placeholder={label}
							onChange={(event) => setQuery(event.target.value)}
						/>
					</label>
					<div
						ref={listRef}
						role="listbox"
						aria-label={label}
						className="language-picker__list"
					>
						{filteredOptions.map(([optionValue, optionLabel]) => (
							<button
								type="button"
								data-testid={testId ? `${testId}-${optionValue}` : undefined}
								role="option"
								aria-selected={optionValue === value}
								tabIndex={optionValue === tabOption ? 0 : -1}
								onFocus={() => setFocusedOption(optionValue)}
								onKeyDown={(event) => {
									const index = filteredOptions.findIndex(
										([option]) => option === optionValue,
									);
									let next: number;
									switch (event.key) {
										case "ArrowDown":
											next = index + 1;
											break;
										case "ArrowUp":
											next = index - 1;
											break;
										case "Home":
											next = 0;
											break;
										case "End":
											next = filteredOptions.length - 1;
											break;
										default:
											return;
									}
									event.preventDefault();
									listRef.current
										?.querySelectorAll<HTMLButtonElement>(
											"button[role='option']",
										)
										[next]?.focus();
								}}
								className="language-picker__option"
								key={optionValue}
								onClick={() => {
									onChange(optionValue);
									close();
								}}
							>
								<bdi>{optionLabel}</bdi>
								{optionValue === "system" ? null : (
									<small dir="ltr">{optionValue}</small>
								)}
							</button>
						))}
					</div>
				</ModalDialog>
			) : null}
		</div>
	);
}

function normalizeLanguageSearch(value: string): string {
	return value
		.normalize("NFKD")
		.replaceAll(/\p{Diacritic}/gu, "")
		.toLocaleLowerCase();
}

function PlannedSetting({ label, value }: { label: string; value: string }) {
	return (
		<div className="setting-row">
			<span>{label}</span>
			<small>{value}</small>
		</div>
	);
}
