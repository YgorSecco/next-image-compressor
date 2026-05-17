import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALE_NAMES,
  SUPPORTED_LOCALES,
  detectLocale,
  isRtl,
  isSupportedLocale,
} from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";

describe("detectLocale", () => {
  it("matches the base subtag of regional codes", () => {
    expect(detectLocale("pt-BR")).toBe("pt");
    expect(detectLocale("en-US")).toBe("en");
    expect(detectLocale("zh-Hans-CN")).toBe("zh");
  });

  it("falls back to English for unknown locales", () => {
    expect(detectLocale("xx-XX")).toBe("en");
  });

  it("falls back to English when input is falsy", () => {
    expect(detectLocale(undefined)).toBe("en");
    expect(detectLocale(null)).toBe("en");
    expect(detectLocale("")).toBe("en");
  });

  it("handles underscore-separated locales", () => {
    expect(detectLocale("pt_BR")).toBe("pt");
  });
});

describe("isSupportedLocale", () => {
  it("accepts every locale in SUPPORTED_LOCALES", () => {
    for (const l of SUPPORTED_LOCALES) {
      expect(isSupportedLocale(l)).toBe(true);
    }
  });

  it("rejects unknown values", () => {
    expect(isSupportedLocale("xx")).toBe(false);
    expect(isSupportedLocale(null)).toBe(false);
    expect(isSupportedLocale(undefined)).toBe(false);
    expect(isSupportedLocale(42)).toBe(false);
  });
});

describe("isRtl", () => {
  it("marks Arabic and Urdu as RTL", () => {
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("ur")).toBe(true);
  });

  it("marks others as LTR", () => {
    expect(isRtl("en")).toBe(false);
    expect(isRtl("ja")).toBe(false);
    expect(isRtl("vi")).toBe(false);
  });
});

describe("dictionaries", () => {
  it("ships a dictionary for every supported locale", () => {
    for (const l of SUPPORTED_LOCALES) {
      expect(DICTIONARIES[l]).toBeTruthy();
      expect(DICTIONARIES[l].hero.heading.length).toBeGreaterThan(0);
      expect(DICTIONARIES[l].footer.brand).toBe("@secco.tech");
    }
  });

  it("has a self-localized display name for every locale", () => {
    for (const l of SUPPORTED_LOCALES) {
      expect(LOCALE_NAMES[l]).toBeTruthy();
      expect(LOCALE_NAMES[l].length).toBeGreaterThan(0);
    }
  });

  it("defaults to English", () => {
    expect(DEFAULT_LOCALE).toBe("en");
  });
});
