// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { version } from "../package.json";
import { defaultAppSettings } from "../src/application/appSettings";
import { createLibraryUseCases } from "../src/application/libraryUseCases";
import { supportedGuiLanguageTags } from "../src/gui/i18n/registry";
import {
	SettingsScreen as ProductionSettingsScreen,
	type SettingsScreenProps,
} from "../src/gui/SettingsScreen";
import type { DataFileStorage } from "../src/persistence/ports/dataFileStorage";
import { createTestObjectPersistence } from "./createTestObjectPersistence";
import { fixedClock } from "./fixedClock";

afterEach(cleanup);

it("bietet getrennte Audiokanäle mit beschrifteten Lautstärkereglern", () => {
	const onSettingsChange = vi.fn();
	render(
		<SettingsScreen
			settings={{ ...defaultAppSettings, musicEnabled: true }}
			onBack={vi.fn()}
			onSettingsChange={onSettingsChange}
		/>,
	);
	expect(
		screen.getByTestId<HTMLInputElement>("settings-effects-volume").disabled,
	).toBe(true);
	fireEvent.change(screen.getByRole("slider", { name: "Musiklautstärke" }), {
		target: { value: "65" },
	});
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		musicEnabled: true,
		musicVolume: 0.65,
	});
	fireEvent.click(screen.getByRole("checkbox", { name: "Soundeffekte" }));
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		musicEnabled: true,
		effectsEnabled: true,
	});
});

function SettingsScreen({
	translationLanguage = "de",
	...props
}: SettingsScreenProps) {
	return (
		<ProductionSettingsScreen
			{...props}
			translationLanguage={translationLanguage}
		/>
	);
}

const licenseLocales = [
	{
		language: "de",
		viewLicense: "Lizenz anzeigen",
		close: "Schließen",
		thirdPartyLicenses: "Drittanbieter-Lizenzen",
		licenseNotice:
			"Es besteht keine Gewährleistung. Sie dürfen diese Software unter den Bedingungen der AGPL-3.0-only verwenden, verändern und weitergeben.",
		licenseSummaryDisclaimer:
			"Diese Kurzinfo ist nur eine Zusammenfassung und ersetzt nicht den vollständigen Lizenztext. Maßgeblich ist ausschließlich der vollständige Lizenztext.",
	},
	{
		language: "en",
		viewLicense: "View license",
		close: "Close",
		thirdPartyLicenses: "Third-party licenses",
		licenseNotice:
			"No warranty is provided. You may use, modify, and redistribute this software under the terms of AGPL-3.0-only.",
		licenseSummaryDisclaimer:
			"This notice is only a summary and does not replace the full license text. Only the full license text is authoritative.",
	},
] as const;

it.each(licenseLocales)(
	"zeigt Version, Rechteinhaber sowie lokale Software- und Drittanbieterlizenzen auf $language",
	async ({
		language,
		viewLicense,
		close,
		thirdPartyLicenses,
		licenseNotice,
		licenseSummaryDisclaimer,
	}) => {
		render(
			<SettingsScreen
				translationLanguage={language}
				onBack={() => undefined}
				settings={defaultAppSettings}
				onSettingsChange={() => undefined}
			/>,
		);

		expect(screen.getByText(version)).toBeDefined();
		expect(screen.getByText("GNU AGPL v3.0 only")).toBeDefined();
		expect(screen.getByText("Jens Aßmus")).toBeDefined();
		expect(screen.getByText(licenseNotice)).toBeDefined();
		expect(screen.getByText(licenseSummaryDisclaimer)).toBeDefined();

		fireEvent.click(
			screen.getByRole("button", {
				name: new RegExp(viewLicense, "u"),
			}),
		);

		const dialog = screen.getByRole("dialog", {
			name: viewLicense,
		});

		await waitFor(() =>
			expect(dialog.textContent).toContain("GNU AFFERO GENERAL PUBLIC LICENSE"),
		);
		expect(dialog.textContent).toContain("END OF TERMS AND CONDITIONS");

		fireEvent.click(
			within(dialog).getByRole("button", {
				name: close,
			}),
		);

		fireEvent.click(
			screen.getByRole("button", {
				name: new RegExp(thirdPartyLicenses, "u"),
			}),
		);

		const thirdPartyDialog = screen.getByRole("dialog", {
			name: thirdPartyLicenses,
		});

		expect(screen.queryByText("Alle Daten löschen")).toBeNull();

		expect(
			within(dialog).getByText("Copyright © 2026 Jens Aßmus"),
		).toBeDefined();
		expect(dialog.textContent).toContain("GNU AFFERO GENERAL PUBLIC LICENSE");
		expect(dialog.textContent).toContain("END OF TERMS AND CONDITIONS");

		const htmlButton = await within(thirdPartyDialog).findByRole("button", {
			name: "HTML",
		});
		const txtButton = within(thirdPartyDialog).getByRole("button", {
			name: "TXT",
		});
		expect(htmlButton.getAttribute("aria-pressed")).toBe("true");
		const htmlView = thirdPartyDialog.querySelector<HTMLElement>(
			".license-dialog__html",
		);
		const textView = thirdPartyDialog.querySelector<HTMLElement>(
			".license-dialog__text",
		);
		expect(htmlView?.hidden).toBe(false);
		expect(textView?.hidden).toBe(true);
		const details = htmlView?.querySelector("details");
		if (!details || !htmlView)
			throw new Error("HTML license content is missing");
		details.open = true;
		htmlView.scrollTop = 100;
		fireEvent.click(txtButton);
		expect(htmlView.hidden).toBe(true);
		expect(textView?.hidden).toBe(false);
		expect(txtButton.getAttribute("aria-pressed")).toBe("true");
		fireEvent.click(htmlButton);
		expect(htmlView.hidden).toBe(false);
		expect(details.open).toBe(true);
		expect(htmlView.scrollTop).toBe(100);
		expect(thirdPartyDialog.textContent).toContain(
			"THIRD-PARTY SOFTWARE NOTICES",
		);
		expect(thirdPartyDialog.textContent).toContain("NPM RUNTIME PACKAGE INDEX");
		expect(thirdPartyDialog.textContent).toContain("react@19.3.1 — MIT");
		expect(thirdPartyDialog.textContent).toContain(
			"ANDROID RELEASE-RUNTIME ARTIFACT INDEX",
		);
		expect(thirdPartyDialog.textContent).toContain("LICENSE AND NOTICE TEXTS");
		expect(thirdPartyDialog.textContent).toContain("ANDROID LICENSE TEXTS");
		expect(thirdPartyDialog.textContent).toContain("Apache License");
	},
);

it("bietet die Systemsprache als Sprachoption an", async () => {
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
		/>,
	);

	fireEvent.keyDown(screen.getByRole("combobox", { name: "Sprache" }), {
		key: "ArrowDown",
	});
	expect(
		await screen.findByRole("option", { name: "Systemsprache" }),
	).toBeDefined();
});

it("bietet alle registrierten Lokalisierungen als Sprachoptionen an", async () => {
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
		/>,
	);

	const languageSelect = screen.getByRole<HTMLInputElement>("combobox", {
		name: "Sprache",
	});
	fireEvent.keyDown(languageSelect, { key: "ArrowDown" });
	const languageList = await screen.findByRole("listbox");
	expect(within(languageList).getAllByRole("option")).toHaveLength(
		supportedGuiLanguageTags.length + 1,
	);
	expect(within(languageList).getByText("en-GB")).toBeDefined();
	expect(within(languageList).getByText("de-AT")).toBeDefined();
	expect(within(languageList).getByText("es-419")).toBeDefined();
	expect(within(languageList).getByText("iu-Cans")).toBeDefined();
	expect(within(languageList).getByText("pt-BR")).toBeDefined();
});

it("hält die Sprachauswahl nach einem kurzen Touch auf den Pfeil offen", async () => {
	const user = userEvent.setup();
	const { container } = render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
		/>,
	);
	const openButton = container.querySelector<HTMLButtonElement>(
		".language-select__trigger",
	);
	if (!openButton) throw new Error("Pfeil der Sprachauswahl fehlt.");

	await user.pointer([
		{ keys: "[TouchA>]", target: openButton },
		{ keys: "[/TouchA]", target: openButton },
	]);

	const languageList = await screen.findByRole("listbox");
	expect(languageList.isConnected).toBe(true);
});

it("zeigt manuelle Langbezeichnungen für nicht von Intl unterstützte Sprachen", async () => {
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
		/>,
	);

	fireEvent.keyDown(screen.getByRole("combobox", { name: "Sprache" }), {
		key: "ArrowDown",
	});
	const languageList = await screen.findByRole("listbox");
	for (const languageName of [
		"Tibetan",
		"Coptic",
		"Inuktitut (Syllabics)",
		"Khmer",
		"Nafusi",
		"Sintitikes / Sinte Romani",
		"Tahaggart-Tamahaq",
		"Twi",
		"Standard Moroccan Tamazight",
	]) {
		expect(within(languageList).getByText(languageName)).toBeDefined();
	}
	expect(within(languageList).queryByText("Akan")).toBeNull();
});

it("sortiert die App-Sprachen stabil nach ihrem Kürzel", async () => {
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
		/>,
	);

	fireEvent.keyDown(screen.getByRole("combobox", { name: "Sprache" }), {
		key: "ArrowDown",
	});
	const languageList = await screen.findByRole("listbox");
	const options = within(languageList).getAllByRole("option");
	const displayedLanguageTags = options.slice(1).map((option) => {
		const languageTag = option.querySelector("small")?.textContent;
		if (!languageTag) throw new Error("Sprachkürzel fehlt.");
		return languageTag;
	});
	const expectedLanguageTags = [...supportedGuiLanguageTags].sort(
		(left, right) => (left === right ? 0 : left < right ? -1 : 1),
	);

	expect(options[0].textContent).toContain("Systemsprache");
	expect(displayedLanguageTags).toEqual(expectedLanguageTags);
});

it("verwendet bei Systemsprache die bereits aufgelöste GUI-Sprache", () => {
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={{ ...defaultAppSettings, language: "system" }}
			translationLanguage="en"
			onSettingsChange={() => undefined}
		/>,
	);

	expect(screen.getByRole("heading", { name: "Settings" })).toBeDefined();
	expect(
		screen.getByRole("combobox", { name: "Language" }).textContent,
	).toContain("System language");
});

it("filtert Sprachen nach Sprachcode und übernimmt nur die Auswahl", async () => {
	const user = userEvent.setup();
	const onSettingsChange = vi.fn();
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	const languageSelect = screen.getByRole("combobox", {
		name: "Sprache",
	});
	await user.click(languageSelect);
	const languageInput = screen.getByRole<HTMLInputElement>("searchbox", {
		name: "Sprache",
	});
	await user.type(languageInput, "en-GB");

	const languageList = await screen.findByRole("listbox");
	const options = within(languageList).getAllByRole("option");
	expect(options).toHaveLength(1);
	expect(within(options[0]).getByText("en-GB")).toBeDefined();
	expect(onSettingsChange).not.toHaveBeenCalled();

	await user.click(options[0]);
	expect(onSettingsChange).toHaveBeenCalledWith({
		...defaultAppSettings,
		language: "en-GB",
	});
});

it("führt in RTL von der Sprachsuche zur Auswahl und zurück zum Auslöser", async () => {
	const user = userEvent.setup();
	const onSettingsChange = vi.fn();
	render(
		<div dir="rtl" lang="ar">
			<SettingsScreen
				onBack={() => undefined}
				settings={{ ...defaultAppSettings, language: "ar" }}
				translationLanguage="ar"
				onSettingsChange={onSettingsChange}
			/>
		</div>,
	);

	const trigger = screen.getByTestId("settings-language");
	trigger.focus();
	await user.keyboard("{Enter}");
	expect(document.activeElement).toBe(screen.getByRole("searchbox"));
	await user.tab();
	expect(document.activeElement).toBe(
		screen.getByTestId("settings-language-ar"),
	);
	await user.keyboard("{ArrowDown}");
	expect(document.activeElement).toBe(
		screen.getByTestId("settings-language-ar-EG"),
	);
	await user.tab({ shift: true });
	expect(document.activeElement).toBe(screen.getByRole("searchbox"));
	expect(onSettingsChange).not.toHaveBeenCalled();
	await user.keyboard("{Escape}");
	expect(document.activeElement).toBe(trigger);
});

it("ändert die Einstellung zum Ausblenden abgelaufener Zustände", () => {
	const onSettingsChange = vi.fn();
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	const toggle = screen.getByLabelText<HTMLInputElement>(
		"Abgelaufene Zustände ausblenden",
	);
	expect(toggle.checked).toBe(defaultAppSettings.hideExpiredStatuses);
	fireEvent.click(toggle);

	expect(onSettingsChange).toHaveBeenCalledWith({
		...defaultAppSettings,
		hideExpiredStatuses: !defaultAppSettings.hideExpiredStatuses,
	});
});

it("ändert den Standard für eine entsperrte Sitzordnung", () => {
	const onSettingsChange = vi.fn();
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	const toggle = screen.getByLabelText<HTMLInputElement>(
		"Sitzordnung entsperren",
	);
	expect(toggle.checked).toBe(defaultAppSettings.unlockSeatOrderByDefault);
	fireEvent.click(toggle);

	expect(onSettingsChange).toHaveBeenCalledWith({
		...defaultAppSettings,
		unlockSeatOrderByDefault: !defaultAppSettings.unlockSeatOrderByDefault,
	});
});

it("ändert Einnordung und Laufrichtung des Sitzkreises", () => {
	const onSettingsChange = vi.fn();
	const { rerender } = render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	const northToggle = screen.getByLabelText<HTMLInputElement>(
		"1. Sitzplatz einnorden.",
	);
	expect(northToggle.checked).toBe(true);
	fireEvent.click(northToggle);
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		seatCircleFirstSeatAtTop: false,
	});

	rerender(
		<SettingsScreen
			onBack={() => undefined}
			settings={{ ...defaultAppSettings, seatCircleFirstSeatAtTop: false }}
			onSettingsChange={onSettingsChange}
		/>,
	);
	expect(
		screen.getByLabelText<HTMLInputElement>("Letzten Sitzplatz einnorden.")
			.checked,
	).toBe(false);

	const directionToggle =
		screen.getByLabelText<HTMLInputElement>("Im Uhrzeigersinn");
	fireEvent.click(directionToggle);
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		seatCircleFirstSeatAtTop: false,
		seatCircleClockwise: false,
	});

	rerender(
		<SettingsScreen
			onBack={() => undefined}
			settings={{
				...defaultAppSettings,
				seatCircleFirstSeatAtTop: false,
				seatCircleClockwise: false,
			}}
			onSettingsChange={onSettingsChange}
		/>,
	);
	expect(
		screen.getByLabelText<HTMLInputElement>("Gegen den Uhrzeigersinn").checked,
	).toBe(false);
});

it("ändert die Einstellung für Rollensymbole in der Rollenanzeige", () => {
	const onSettingsChange = vi.fn();
	render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	const toggle = screen.getByLabelText<HTMLInputElement>(
		"Rollensymbol anzeigen",
	);
	expect(toggle.checked).toBe(defaultAppSettings.showRoleSymbols);
	fireEvent.click(toggle);

	expect(onSettingsChange).toHaveBeenCalledWith({
		...defaultAppSettings,
		showRoleSymbols: !defaultAppSettings.showRoleSymbols,
	});
});

it("ändert die nativen Spieleinstellungen", () => {
	const onSettingsChange = vi.fn();
	const { rerender } = render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={onSettingsChange}
		/>,
	);

	fireEvent.click(screen.getByLabelText("Bildschirm eingeschaltet lassen"));
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		keepScreenAwake: !defaultAppSettings.keepScreenAwake,
	});

	rerender(
		<SettingsScreen
			onBack={() => undefined}
			settings={{
				...defaultAppSettings,
				keepScreenAwake: !defaultAppSettings.keepScreenAwake,
			}}
			onSettingsChange={onSettingsChange}
		/>,
	);
	fireEvent.click(screen.getByLabelText("Haptisches Feedback"));
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		keepScreenAwake: !defaultAppSettings.keepScreenAwake,
		hapticFeedback: !defaultAppSettings.hapticFeedback,
	});

	rerender(
		<SettingsScreen
			onBack={() => undefined}
			settings={{
				...defaultAppSettings,
				keepScreenAwake: !defaultAppSettings.keepScreenAwake,
				hapticFeedback: !defaultAppSettings.hapticFeedback,
			}}
			onSettingsChange={onSettingsChange}
		/>,
	);
	fireEvent.click(screen.getByLabelText("Automatisch drehen"));
	expect(onSettingsChange).toHaveBeenLastCalledWith({
		...defaultAppSettings,
		keepScreenAwake: !defaultAppSettings.keepScreenAwake,
		hapticFeedback: !defaultAppSettings.hapticFeedback,
		autoRotate: !defaultAppSettings.autoRotate,
	});
});

it("bestätigt das Ersetzen durch ein aktuelles Bibliotheks-Backup", async () => {
	const current = libraryDocument(1);
	const imported = libraryDocument(1);
	const storage: DataFileStorage = {
		readInternal: () =>
			Promise.resolve({
				status: "success",
				bytes: new TextEncoder().encode(JSON.stringify(current)),
			}),
		readExternal: () =>
			Promise.resolve(new TextEncoder().encode(JSON.stringify(imported))),
		writeInternal: () => Promise.resolve(),
	};
	const { container } = render(
		<SettingsScreen
			onBack={() => undefined}
			settings={defaultAppSettings}
			onSettingsChange={() => undefined}
			libraryBackupService={
				createLibraryUseCases(
					createTestObjectPersistence(storage, fixedClock),
					fixedClock,
				).backup
			}
		/>,
	);
	const input = container.querySelector<HTMLInputElement>('input[type="file"]');
	if (!input) throw new Error("Dateiauswahl fehlt.");
	const status = container.querySelector('[role="status"]');
	if (!status) throw new Error("Statusbereich fehlt.");
	expect(status.textContent).toBe("");
	const restoreButton = screen.getByTestId("settings-restore");
	restoreButton.focus();
	fireEvent.change(input, {
		target: { files: [new File([JSON.stringify(imported)], "library.json")] },
	});

	const dialog = await screen.findByRole("alertdialog", {
		name: "Gesamte Bibliothek ersetzen?",
	});
	expect(within(dialog).getByText(/Importierte storageVersion:/)).toBeDefined();
	expect(
		within(dialog)
			.getByRole("button", { name: "Abbrechen" })
			.classList.contains("menu-button--primary"),
	).toBe(false);
	fireEvent.click(within(dialog).getByTestId("settings-restore-confirm"));
	await waitFor(() => expect(status.textContent).toMatch(/wiederhergestellt/i));
	expect(document.activeElement).toBe(restoreButton);
});

function libraryDocument(storageVersion: number): Record<string, unknown> {
	return {
		storageType: "social-deduction-app-library",
		storageVersion,
		ruleSetsById: {},
	};
}
