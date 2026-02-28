import { describe, expect, it } from "vitest";
import { defaultLocale, getDictionary, isLocale, locales } from "@/lib/i18n";

describe("i18n helpers", () => {
  it("exposes supported locales", () => {
    expect(locales).toEqual(["en", "de"]);
    expect(defaultLocale).toBe("en");
  });

  it("validates locale values", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("returns expected dictionary fields", () => {
    const en = getDictionary("en");
    const de = getDictionary("de");

    expect(en.nav.login).toBe("Login");
    expect(de.nav.login).toBe("Anmelden");
    expect(en.impressum.company).toBeTruthy();
  });
});
