// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { getGuiDirection } from "../src/gui/i18n/translate";
import SoftwareLicenseText from "../src/gui/SoftwareLicenseText";

afterEach(() => {
	cleanup();
	document.documentElement.removeAttribute("dir");
});

it.each([
	["ar", "rtl"],
	["he", "rtl"],
	["fa", "rtl"],
	["ur", "rtl"],
	["dv", "rtl"],
	["yi", "rtl"],
	["ps", "rtl"],
	["ug", "rtl"],
	["de", "ltr"],
	["en", "ltr"],
	["ar-Latn", "ltr"],
	["ff-Adlm", "rtl"],
	["ff-Latn", "ltr"],
	["sd-Deva", "ltr"],
])("resolves %s direction as %s", (language, direction) => {
	expect(getGuiDirection(language)).toBe(direction);
});

it("keeps the software license in English LTR inside an RTL interface", () => {
	document.documentElement.dir = "rtl";
	const { container } = render(<SoftwareLicenseText />);
	const license = container.querySelector("pre");
	expect(license?.dir).toBe("ltr");
	expect(license?.lang).toBe("en");
});
