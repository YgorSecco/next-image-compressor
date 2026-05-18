import type { Locale } from "./types";

export const SUPPORTED_LOCALES = [
  "en",
  "zh",
  "hi",
  "es",
  "fr",
  "ar",
  "bn",
  "pt",
  "ru",
  "ur",
  "id",
  "de",
  "ja",
  "sw",
  "tr",
  "vi",
] as const satisfies readonly Locale[];

export const DEFAULT_LOCALE: Locale = "en";

export const RTL_LOCALES: ReadonlySet<Locale> = new Set(["ar", "ur"]);

export const STORAGE_KEY = "preferred-language";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  zh: "中文",
  hi: "हिन्दी",
  es: "Español",
  fr: "Français",
  ar: "العربية",
  bn: "বাংলা",
  pt: "Português",
  ru: "Русский",
  ur: "اردو",
  id: "Bahasa Indonesia",
  de: "Deutsch",
  ja: "日本語",
  sw: "Kiswahili",
  tr: "Türkçe",
  vi: "Tiếng Việt",
};

// IETF/Facebook-style locale tags for Open Graph (`og:locale`).
// Map each Locale to a region the OG ecosystem recognizes.
export const LOCALE_TO_OG: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
  hi: "hi_IN",
  es: "es_ES",
  fr: "fr_FR",
  ar: "ar_SA",
  bn: "bn_BD",
  pt: "pt_BR",
  ru: "ru_RU",
  ur: "ur_PK",
  id: "id_ID",
  de: "de_DE",
  ja: "ja_JP",
  sw: "sw_KE",
  tr: "tr_TR",
  vi: "vi_VN",
};

export function isSupportedLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}

/**
 * Resolve a locale from a navigator language tag.
 * Matches base subtag only: `pt-BR` -> `pt`, `zh-Hans-CN` -> `zh`.
 * Falls back to DEFAULT_LOCALE for unknown or undefined input.
 */
export function detectLocale(navigatorLanguage: string | undefined | null): Locale {
  if (!navigatorLanguage) return DEFAULT_LOCALE;
  const base = navigatorLanguage.toLowerCase().split(/[-_]/)[0];
  return isSupportedLocale(base) ? base : DEFAULT_LOCALE;
}

export function isRtl(locale: Locale): boolean {
  return RTL_LOCALES.has(locale);
}
