import { describe, expect, it } from "vitest";
import { hreflangAlternates, localeToOg, otherOgLocales } from "@/lib/seo/hreflang";
import { LOCALE_TO_OG, SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/i18n/config";
import { SITE_URL } from "@/lib/constants";

describe("hreflangAlternates", () => {
  it("emits one URL per supported locale plus x-default", () => {
    const result = hreflangAlternates("/how-it-works");
    for (const locale of SUPPORTED_LOCALES) {
      expect(result[locale]).toBe(`${SITE_URL}/${locale}/how-it-works`);
    }
    expect(result["x-default"]).toBe(
      `${SITE_URL}/${DEFAULT_LOCALE}/how-it-works`,
    );
  });

  it("treats '/' as the locale root with no trailing segment", () => {
    const result = hreflangAlternates("/");
    expect(result.en).toBe(`${SITE_URL}/en`);
    expect(result["x-default"]).toBe(`${SITE_URL}/${DEFAULT_LOCALE}`);
  });

  it("prepends a leading slash when missing", () => {
    const result = hreflangAlternates("privacy");
    expect(result.es).toBe(`${SITE_URL}/es/privacy`);
  });
});

describe("localeToOg", () => {
  it("returns an IETF-style tag for every supported locale", () => {
    for (const locale of SUPPORTED_LOCALES) {
      const og = localeToOg(locale);
      expect(og).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
      expect(og).toBe(LOCALE_TO_OG[locale]);
    }
  });

  it("maps English to en_US (default region)", () => {
    expect(localeToOg("en")).toBe("en_US");
  });

  it("maps Portuguese to pt_BR (largest pt-speaking region)", () => {
    expect(localeToOg("pt")).toBe("pt_BR");
  });
});

describe("otherOgLocales", () => {
  it("excludes the current locale from the alternate list", () => {
    const alternates = otherOgLocales("en");
    expect(alternates).toHaveLength(SUPPORTED_LOCALES.length - 1);
    expect(alternates).not.toContain("en_US");
    expect(alternates).toContain("zh_CN");
  });
});
