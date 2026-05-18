import { LOCALE_TO_OG, SUPPORTED_LOCALES, DEFAULT_LOCALE } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { SITE_URL } from "@/lib/constants";

/**
 * Build a hreflang map for a given route path (without leading locale).
 * Returns one entry per supported locale plus an `x-default` pointing at the
 * default locale's URL. Suitable for Next.js metadata `alternates.languages`
 * and for sitemap entries.
 *
 * Example: hreflangAlternates("/how-it-works") returns
 *   { en: "https://secco.tech/en/how-it-works",
 *     zh: "https://secco.tech/zh/how-it-works",
 *     ...,
 *     "x-default": "https://secco.tech/en/how-it-works" }
 */
export function hreflangAlternates(
  path: string,
): Record<string, string> {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const alternates: Record<string, string> = {};
  for (const locale of SUPPORTED_LOCALES) {
    alternates[locale] = `${SITE_URL}/${locale}${cleanPath}`;
  }
  alternates["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${cleanPath}`;
  return alternates;
}

/** Convert internal locale code to Open Graph regional tag. */
export function localeToOg(locale: Locale): string {
  return LOCALE_TO_OG[locale];
}

/** All non-self OG locale tags for `og:locale:alternate`. */
export function otherOgLocales(currentLocale: Locale): string[] {
  return SUPPORTED_LOCALES.filter((l) => l !== currentLocale).map(localeToOg);
}
