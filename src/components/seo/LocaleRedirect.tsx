"use client";

import { useEffect } from "react";
import {
  DEFAULT_LOCALE,
  STORAGE_KEY,
  detectLocale,
  isSupportedLocale,
} from "@/i18n/config";

/**
 * Sits at `/` (root) and bounces the visitor to a localized URL:
 *   1. localStorage["preferred-language"] if previously set
 *   2. navigator.language base-tag match
 *   3. DEFAULT_LOCALE fallback
 *
 * For no-JS crawlers the static HTML also emits a <meta http-equiv="refresh">
 * targeting the default locale so the crawler still discovers the canonical
 * `/${DEFAULT_LOCALE}` URL.
 */
export function LocaleRedirect() {
  useEffect(() => {
    let target = DEFAULT_LOCALE;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isSupportedLocale(stored)) {
        target = stored;
      } else if (typeof navigator !== "undefined") {
        target = detectLocale(navigator.language);
      }
    } catch {}
    window.location.replace(`/${target}`);
  }, []);

  return (
    <>
      {/*
        For crawlers that don't execute JS: a meta refresh sends them to the
        English version. JS-capable user agents redirect via the effect above
        based on stored preference / navigator.language.
        IMPORTANT: no trailing slash — Next.js static export emits flat
        `.html` files (e.g. out/en.html), so `/en/` would 404 and a SPA-style
        Amplify rewrite would loop back to `/`.
      */}
      <meta httpEquiv="refresh" content={`0; url=/${DEFAULT_LOCALE}`} />
      <noscript>
        <p style={{ padding: "2rem", textAlign: "center" }}>
          Redirecting to{" "}
          <a href={`/${DEFAULT_LOCALE}`}>{`/${DEFAULT_LOCALE}`}</a>...
        </p>
      </noscript>
    </>
  );
}
