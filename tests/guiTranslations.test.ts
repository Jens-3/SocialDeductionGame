import { describe, expect, it } from "vitest";
import { supportedGuiLanguageTags } from "../src/gui/i18n/registry";
import {
	createGuiTranslator,
	loadGuiLanguage,
	normalizeGuiLanguage,
	resolveGuiLocale,
} from "../src/gui/i18n/translate";

describe("GUI-Übersetzungen", () => {
	it("behält کردار für eine und mehrere Urdu-Charakterrollen bei", async () => {
		await loadGuiLanguage("ur");
		const t = createGuiTranslator("ur");
		const numbers = new Intl.NumberFormat("ur");
		const counts = [0, 0.5, 1, 1.5, 2, 3, 11, 21, 101, 1000000];
		for (const teams of counts) {
			for (const roles of counts) {
				expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
					`${numbers.format(teams)} ${teams === 1 ? "ٹیم" : "ٹیمیں"}`,
				);
				expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
					`${numbers.format(roles)} کردار`,
				);
			}
		}
	});

	it.each([
		["ta", "அணி", "அணிகள்", "பாத்திரம்", "பாத்திரங்கள்"],
		["te", "జట్టు", "జట్లు", "పాత్ర", "పాత్రలు"],
	])(
		"unterscheidet eine Charakterrolle von mehreren Rollen für %s",
		async (language, teamOne, teamOther, roleOne, roleOther) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			const numbers = new Intl.NumberFormat(language);
			const counts = [0, 0.5, 1, 1.5, 2, 3, 11, 21, 101, 1000000];
			for (const teams of counts) {
				for (const roles of counts) {
					expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
						`${numbers.format(teams)} ${teams === 1 ? teamOne : teamOther}`,
					);
					expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
						`${numbers.format(roles)} ${roles === 1 ? roleOne : roleOther}`,
					);
				}
			}
		},
	);

	it("behält bengalische Zählzusätze und unveränderte Substantive bei", async () => {
		await loadGuiLanguage("bn");
		const t = createGuiTranslator("bn");
		const numbers = new Intl.NumberFormat("bn");
		const counts = [0, 0.5, 1, 1.5, 2, 3, 11, 21, 101, 1000000];
		for (const teams of counts) {
			for (const roles of counts) {
				expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
					`${numbers.format(teams)}টি দল`,
				);
				expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
					`${numbers.format(roles)}টি ভূমিকা`,
				);
			}
		}
	});

	it.each([
		[
			"he",
			[
				[0, "קבוצות", "תפקידים"],
				[0.5, "קבוצה", "תפקיד"],
				[1, "קבוצה", "תפקיד"],
				[1.5, "קבוצות", "תפקידים"],
				[2, "קבוצות", "תפקידים"],
				[3, "קבוצות", "תפקידים"],
				[21, "קבוצות", "תפקידים"],
				[1000000, "קבוצות", "תפקידים"],
			],
		],
		[
			"hi",
			[
				[0, "टीम", "भूमिका"],
				[0.5, "टीम", "भूमिका"],
				[1, "टीम", "भूमिका"],
				[1.5, "टीमें", "भूमिकाएँ"],
				[2, "टीमें", "भूमिकाएँ"],
				[3, "टीमें", "भूमिकाएँ"],
				[21, "टीमें", "भूमिकाएँ"],
				[1000000, "टीमें", "भूमिकाएँ"],
			],
		],
	] as const)(
		"verwendet die quellengeprüften Mengenangaben und Nullregel für %s",
		async (language, examples) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			const numbers = new Intl.NumberFormat(language);
			for (const [teams, teamLabel] of examples) {
				for (const [roles, , roleLabel] of examples) {
					expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
						`${numbers.format(teams)} ${teamLabel}`,
					);
					expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
						`${numbers.format(roles)} ${roleLabel}`,
					);
				}
			}
		},
	);

	it.each([
		["el", "ομάδα", "ομάδες", "ρόλος", "ρόλοι", "ομάδες", "ρόλοι"],
		["ca", "equip", "equips", "rol", "rols", "d’equips", "de rols"],
		["sv", "lag", "lag", "roll", "roller", "lag", "roller"],
	])(
		"verwendet die quellengeprüften Mengenangaben für %s",
		async (language, teamOne, teamOther, roleOne, roleOther, teamMillion, roleMillion) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			const counts = [0, 1, 2, 11, 21, 101, 1.5, 1000000, 1000001];
			for (const teams of counts) {
				for (const roles of counts) {
					const teamLabel =
						teams === 1 ? teamOne : teams === 1000000 ? teamMillion : teamOther;
					const roleLabel =
						roles === 1 ? roleOne : roles === 1000000 ? roleMillion : roleOther;
					const numbers = new Intl.NumberFormat(language);
					expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
						`${numbers.format(teams)} ${teamLabel}`,
					);
					expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
						`${numbers.format(roles)} ${roleLabel}`,
					);
				}
			}
		},
	);

	it.each(["pt", "pt-BR"])(
		"verwendet papel und papéis für Charakterrollen in %s",
		async (language) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			for (const [count, label] of [
				[0, "papel"],
				[1, "papel"],
				[2, "papéis"],
				[21, "papéis"],
				[1000000, "de papéis"],
			] as const) {
				const formattedCount = new Intl.NumberFormat(language).format(count);
				expect(t("scenarios.ruleSetRoles", { count })).toBe(
					`${formattedCount} ${label}`,
				);
			}
			expect(t("scenarios.ruleSetTeams", { count: 1000000 })).toBe(
				"1.000.000 de equipes",
			);
		},
	);

	it.each([
		["ru", "команды"],
		["uk", "команди"],
	])(
		"verwendet die Zählformen mit Teenager-Ausnahme und Dezimalzahlen für %s",
		async (language, teamFew) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			for (const [count, team, role] of [
				[0, "команд", "ролей"],
				[1, "команда", "роль"],
				[2, teamFew, "ролі"],
				[4, teamFew, "ролі"],
				[5, "команд", "ролей"],
				[11, "команд", "ролей"],
				[12, "команд", "ролей"],
				[14, "команд", "ролей"],
				[21, "команда", "роль"],
				[22, teamFew, "ролі"],
				[25, "команд", "ролей"],
				[101, "команда", "роль"],
				[111, "команд", "ролей"],
				[1.5, teamFew, "ролі"],
			] as const) {
				const formattedCount = new Intl.NumberFormat(language).format(count);
				expect(t("scenarios.ruleSetTeams", { count })).toBe(
					`${formattedCount} ${team}`,
				);
				const roleLabel = language === "ru" ? role.replaceAll("і", "и") : role;
				expect(t("scenarios.ruleSetRoles", { count })).toBe(
					`${formattedCount} ${roleLabel}`,
				);
			}
		},
	);

	it.each([
		["fr", "équipe", "équipes", "rôle", "rôles"],
		["it", "squadra", "squadre", "ruolo", "ruoli"],
	])(
		"verwendet die geprüften Team- und Rollenformen für %s unabhängig",
		(language, teamOne, teamOther, roleOne, roleOther) => {
			const t = createGuiTranslator(language);
			for (const teams of [0, 1, 2]) {
				for (const roles of [0, 1, 2]) {
					const teamIsOne = teams === 1 || (language === "fr" && teams === 0);
					const roleIsOne = roles === 1 || (language === "fr" && roles === 0);
					expect(t("scenarios.ruleSetTeams", { count: teams })).toBe(
						`${teams} ${teamIsOne ? teamOne : teamOther}`,
					);
					expect(t("scenarios.ruleSetRoles", { count: roles })).toBe(
						`${roles} ${roleIsOne ? roleOne : roleOther}`,
					);
				}
			}
		},
	);

	it.each(["de", "de-AT", "de-CH", "en", "en-GB", "en-US", "en-IN"])(
		"pluralisiert Team- und Rollenanzahl unabhängig für %s",
		async (language) => {
			await loadGuiLanguage(language);
			const t = createGuiTranslator(language);
			const german = language.startsWith("de");
			for (const teams of [0, 1, 2]) {
				for (const roles of [0, 1, 2]) {
					const teamWord = german
						? teams === 1
							? "Team"
							: "Teams"
						: teams === 1
							? "team"
							: "teams";
					const roleWord = german
						? roles === 1
							? "Rolle"
							: "Rollen"
						: roles === 1
							? "role"
							: "roles";
					expect(
						[
							t("scenarios.ruleSetVersion", { version: 1 }),
							t("scenarios.ruleSetTeams", { count: teams }),
							t("scenarios.ruleSetRoles", { count: roles }),
						].join(" · "),
					).toBe(`Version 1 · ${teams} ${teamWord} · ${roles} ${roleWord}`);
				}
			}
		},
	);

	it("registriert weder Übersetzungsgerüste noch ungeprüfte Entwürfe", () => {
		for (const languageTag of [
			"ems",
			"esu",
			"ia",
			"ie",
			"io",
			"jbo",
			"qya",
			"rm",
			"sjn",
			"tlh",
			"vo",
			"ynk",
		]) {
			expect(supportedGuiLanguageTags).not.toContain(languageTag);
		}
	});

	it("liefert deutsche und englische Texte", () => {
		expect(createGuiTranslator("de")("home.newGame")).toBe("Neues Spiel");
		expect(createGuiTranslator("en")("home.newGame")).toBe("New game");
		expect(createGuiTranslator("de")("game.sourceAndTarget")).toBe(
			"Quelle/Ziel",
		);
		expect(createGuiTranslator("en")("game.sourceAndTarget")).toBe(
			"Source/target",
		);
		expect(createGuiTranslator("de")("game.source")).toBe("Quelle");
		expect(createGuiTranslator("en")("game.source")).toBe("Source");
		expect(createGuiTranslator("de")("game.target")).toBe("Ziel");
		expect(createGuiTranslator("en")("game.target")).toBe("Target");
		expect(createGuiTranslator("de")("scenarioEditor.saveAndContinue")).toBe(
			"Speichern & Fortfahren",
		);
		expect(
			createGuiTranslator("de")("scenarioEditor.continueWithoutSaving"),
		).toBe("Fortfahren ohne Speichern");
		expect(createGuiTranslator("en")("scenarioEditor.saveAndContinue")).toBe(
			"Save & continue",
		);
		expect(
			createGuiTranslator("en")("scenarioEditor.continueWithoutSaving"),
		).toBe("Continue without saving");
		expect(createGuiTranslator("fr")("scenarioEditor.saveAndContinue")).toBe(
			"Enregistrer et continuer",
		);
		expect(
			createGuiTranslator("fr")("scenarioEditor.continueWithoutSaving"),
		).toBe("Continuer sans enregistrer");
	});

	it("verwendet zunächst den vollständigen Tag und dann die Basissprache", () => {
		expect(normalizeGuiLanguage("en-GB")).toBe("en-GB");
		expect(normalizeGuiLanguage("es-419")).toBe("es-419");
		expect(normalizeGuiLanguage("pt-BR")).toBe("pt-BR");
		expect(normalizeGuiLanguage("fr-FR")).toBe("fr");
		expect(createGuiTranslator("fr-FR")("settings.title")).toBe("Paramètres");
		expect(createGuiTranslator("en-GB")("scenarioEditor.useColor")).toBe(
			"Use colour",
		);
		expect(createGuiTranslator("pt")("common.share")).toBe("Partilhar");
		expect(createGuiTranslator("pt-BR")("common.share")).toBe("Compartilhar");
		expect(createGuiTranslator("es")("settings.title")).toBe("Ajustes");
		expect(createGuiTranslator("es-419")("settings.title")).toBe(
			"Configuración",
		);
	});

	it("verwendet kanonische und explizite ISO-Sprachaliase", () => {
		expect(resolveGuiLocale("tl-PH")).toEqual({
			languageCode: "fil",
			languageTag: "fil-PH",
			translationTag: "fil",
		});
		expect(resolveGuiLocale("no-NO")).toEqual({
			languageCode: "no",
			languageTag: "no-NO",
			translationTag: "no",
		});
		expect(createGuiTranslator("no")("home.newGame")).toBe("Nytt spill");
	});

	it("fällt über Schriftvarianten und schließlich auf Englisch zurück", () => {
		expect(resolveGuiLocale("iu-Cans-CA")).toEqual({
			languageCode: "iu",
			languageTag: "iu-Cans-CA",
			translationTag: "iu-Cans",
		});
		expect(resolveGuiLocale("zz-ZZ")).toEqual({
			languageCode: "zz",
			languageTag: "zz-ZZ",
			translationTag: "en",
		});
		expect(createGuiTranslator("zz-ZZ")("settings.title")).toBe("Settings");
	});

	it("bewahrt angeforderten und verwendeten Sprach-Tag getrennt", () => {
		expect(resolveGuiLocale("de_DE")).toEqual({
			languageCode: "de",
			languageTag: "de-DE",
			translationTag: "de",
		});
		expect(resolveGuiLocale("en-IN")).toEqual({
			languageCode: "en",
			languageTag: "en-IN",
			translationTag: "en-IN",
		});
		expect(resolveGuiLocale("en-AU")).toEqual({
			languageCode: "en",
			languageTag: "en-AU",
			translationTag: "en",
		});
	});

	it("setzt dynamische Parameter ein", () => {
		expect(
			createGuiTranslator("en")("settings.restoreDiscarded", { count: 3 }),
		).toBe("Library restored. 3 invalid rule sets were discarded.");
	});

	it("lokalisiert den Exit-Hinweis samt Pluralform und erzwungenem Beenden", () => {
		const de = createGuiTranslator("de");
		const en = createGuiTranslator("en");
		expect(de("home.activeWrites", { count: 1 })).toBe(
			"Noch 1 Speichervorgang aktiv.",
		);
		expect(de("home.activeWrites", { count: 2 })).toBe(
			"Noch 2 Speichervorgänge aktiv.",
		);
		expect(de("home.exitAnyway")).toBe("Trotzdem beenden");
		expect(en("home.activeWrites", { count: 2 })).toBe(
			"2 save operations are still active.",
		);
		expect(en("home.exitAnyway")).toBe("Exit anyway");
	});

	it.each([
		["ar", "0 لاعبين"],
		["ar-EG", "٠ لاعبين"],
		["ar-MA", "0 لاعبين"],
		["lv", "0 spēlētāju"],
	])("verwendet für %s die Pluralform zero", (language, expected) => {
		expect(
			createGuiTranslator(language)("loadGame.players", { count: 0 }),
		).toBe(expected);
	});
});
