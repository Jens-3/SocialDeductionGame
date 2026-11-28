import { describe, expect, it } from "vitest";
import {
	createGuiTranslator,
	loadGuiLanguage,
	normalizeGuiLanguage,
} from "../src/gui/i18n/translate";

// Explicit language expectations, independent of the development review reports.
const cases: [string, number, string, string][] = [
	["kn", 0, "ತಂಡ", "ಪಾತ್ರ"],
	["kn", 1, "ತಂಡ", "ಪಾತ್ರ"],
	["kn", 2, "ತಂಡಗಳು", "ಪಾತ್ರಗಳು"],
	["lv", 0, "komandu", "lomu"],
	["lv", 1, "komanda", "loma"],
	["lv", 2, "komandas", "lomas"],
	["lv", 10, "komandu", "lomu"],
	["lv", 11, "komandu", "lomu"],
	["lv", 19, "komandu", "lomu"],
	["lv", 20, "komandu", "lomu"],
	["lv", 21, "komanda", "loma"],
	["lv", 22, "komandas", "lomas"],
	["lv", 101, "komanda", "loma"],
	["lv", 111, "komandu", "lomu"],
	["lt", 0, "komandų", "vaidmenų"],
	["lt", 1, "komanda", "vaidmuo"],
	["lt", 2, "komandos", "vaidmenys"],
	["lt", 10, "komandų", "vaidmenų"],
	["lt", 11, "komandų", "vaidmenų"],
	["lt", 19, "komandų", "vaidmenų"],
	["lt", 20, "komandų", "vaidmenų"],
	["lt", 21, "komanda", "vaidmuo"],
	["lt", 22, "komandos", "vaidmenys"],
	["lt", 101, "komanda", "vaidmuo"],
	["lt", 111, "komandų", "vaidmenų"],
	["lt", 0.1, "komandos", "vaidmens"],
	["lt", 1.5, "komandos", "vaidmens"],
	["am", 1, "ቡድን", "ሚና"],
	["am", 2, "ቡድኖች", "ሚናዎች"],
	["az", 1, "komanda", "rol"],
	["az", 2, "komanda", "rol"],
	["be", 1, "каманда", "роля"],
	["be", 2, "каманды", "ролі"],
	["be", 5, "каманд", "роляў"],
	["be", 1.5, "каманды", "ролі"],
	["eu", 1, "talde", "rol"],
	["eu", 2, "talde", "rol"],
	["gl", 0, "equipos", "roles"],
	["gl", 1, "equipo", "rol"],
	["gl", 2, "equipos", "roles"],
	["ka", 1, "გუნდი", "როლი"],
	["ka", 2, "გუნდი", "როლი"],
	["la", 1, "factio", "persona"],
	["la", 2, "factiones", "personae"],
	["nn", 1, "lag", "rolle"],
	["nn", 2, "lag", "roller"],
	["sl", 1, "ekipa", "vloga"],
	["sl", 2, "ekipi", "vlogi"],
	["sl", 3, "ekipe", "vloge"],
	["sl", 5, "ekip", "vlog"],
	["sl", 101, "ekipa", "vloga"],
	["sl", 102, "ekipi", "vlogi"],
	["sl", 103, "ekipe", "vloge"],
	["sl", 1.5, "ekipe", "vloge"],
];

for (const locale of ["ar", "ar-EG", "ar-MA"]) {
	for (const [count, team, role] of [
		[0, "فرق", "أدوار"],
		[1, "فريق", "دور"],
		[2, "فريقان", "دوران"],
		[3, "فرق", "أدوار"],
		[11, "فريقًا", "دورًا"],
		[100, "فريق", "دور"],
		[102, "فريق", "دور"],
	] as const) {
		cases.push([locale, count, team, role]);
	}
}

describe("Source-reviewed rule-set count labels", () => {
	it("resolves canonical Akan and regional Twi to the Twi translations", () => {
		for (const tag of ["tw", "ak", "tw-GH", "ak-GH"]) {
			expect(normalizeGuiLanguage(tag)).toBe("tw");
		}
	});
	it("uses Irish counted nouns across category and mutation boundaries", async () => {
		await loadGuiLanguage("ga");
		const translate = createGuiTranslator("ga");
		const numbers = new Intl.NumberFormat("ga");
		const samples = [
			[0, "foireann"],
			[1, "fhoireann"],
			[2, "fhoireann"],
			[6, "fhoireann"],
			[7, "bhfoireann"],
			[10, "bhfoireann"],
			[11, "fhoireann"],
			[16, "fhoireann"],
			[17, "bhfoireann"],
			[19, "bhfoireann"],
			[20, "foireann"],
			[21, "foireann"],
			[101, "foireann"],
			[0.5, "foireann"],
			[7.5, "foireann"],
		] as const;
		for (const [teams, noun] of samples) {
			for (const [roles] of samples) {
				expect(translate("scenarios.ruleSetTeams", { count: teams })).toBe(
					`${numbers.format(teams)} ${noun}`,
				);
				expect(translate("scenarios.ruleSetRoles", { count: roles })).toBe(
					`${numbers.format(roles)} ról`,
				);
			}
		}
	});

	// These assert adopted display candidates, not linguistic approval of all counts.
	it.each([
		["gd", 1, "1 sgioba", "1 phàirt"],
		["gd", 2, "2 sgioba", "2 phàirt"],
		["gd", 3, "3 sgiobaidhean", "3 pàirtean"],
		["gd", 11, "11 sgioba", "11 phàirt"],
		["gd", 12, "12 sgioba", "12 phàirt"],
		["gd", 19, "19 sgiobaidhean", "19 pàirtean"],
		["gd", 20, "20 sgioba", "20 pàirt"],
		["br", 1, "1 skipailh", "1 roll"],
		["br", 2, "2 skipailh", "2 roll"],
		["sm", 1, "1 ʻau", "1 matafaioi"],
		["sm", 2, "2 ʻau", "2 matafaioi"],
		["tw", 0, "kuw 0", "dwumadie 0"],
		["tw", 1, "kuw 1", "dwumadie 1"],
		["tw", 2, "akuw 2", "dwumadie 2"],
		["nso", 1, "sehlopha se 1", "karolo e 1"],
		["nso", 2, "dihlopha tše 2", "dikarolo tše 2"],
		["st", 1, "sehlopha se le 1", "karolo e 1"],
		["st", 2, "lihlopha tse 2", "likarolo tse 2"],
	])("adopts %s count wording at %s", async (locale, count, team, role) => {
		await loadGuiLanguage(locale);
		const translate = createGuiTranslator(locale);
		expect(translate("scenarios.ruleSetTeams", { count })).toBe(team);
		expect(translate("scenarios.ruleSetRoles", { count })).toBe(role);
	});

	it("keeps Marshallese teams invariant across the explicit categories", async () => {
		await loadGuiLanguage("mh");
		const translate = createGuiTranslator("mh");
		for (const count of [0, 1, 2, 3, 4, 5, 20]) {
			expect(translate("scenarios.ruleSetTeams", { count })).toBe(
				`${count} tiim`,
			);
		}
	});

	it.each(cases)("%s at count %s", async (locale, count, team, role) => {
		await loadGuiLanguage(locale);
		const translate = createGuiTranslator(locale);
		const number = new Intl.NumberFormat(locale).format(count);
		expect(translate("scenarios.ruleSetTeams", { count })).toBe(
			`${number} ${team}`,
		);
		expect(translate("scenarios.ruleSetRoles", { count })).toBe(
			`${number} ${role}`,
		);
	});
});
