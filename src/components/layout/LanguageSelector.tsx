"use client";

import { Languages } from "lucide-react";
import { useDictionary, useLocale, useSetLocale } from "@/components/providers/LanguageProvider";
import { LOCALE_NAMES, SUPPORTED_LOCALES, isSupportedLocale } from "@/i18n/config";

export function LanguageSelector() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const dict = useDictionary();

  return (
    <label className="inline-flex items-center gap-2 text-text-muted">
      <Languages size={14} aria-hidden />
      <span className="sr-only">{dict.footer.languageLabel}</span>
      <select
        aria-label={dict.footer.languageLabel}
        value={locale}
        onChange={(e) => {
          const next = e.target.value;
          if (isSupportedLocale(next)) {
            setLocale(next);
          }
        }}
        className="rounded-md border border-border bg-surface px-2 py-1 text-xs font-mono text-text hover:border-accent/40 transition-colors cursor-pointer"
      >
        {SUPPORTED_LOCALES.map((l) => (
          <option key={l} value={l}>
            {LOCALE_NAMES[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
