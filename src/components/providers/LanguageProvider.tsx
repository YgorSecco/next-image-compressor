"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_LOCALE,
  STORAGE_KEY,
  detectLocale,
  isRtl,
  isSupportedLocale,
} from "@/i18n/config";
import { DICTIONARIES } from "@/i18n/dictionaries";
import type { Dictionary, Locale } from "@/i18n/types";

interface LanguageContextValue {
  locale: Locale;
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  dictionary: DICTIONARIES[DEFAULT_LOCALE],
  setLocale: () => {},
});

function applyDomLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = isRtl(locale) ? "rtl" : "ltr";
}

// Subscribe to cross-tab storage changes so picking a language in one tab updates others.
function subscribe(callback: () => void): () => void {
  const handler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isSupportedLocale(stored)) return stored;
  } catch {}
  if (typeof navigator !== "undefined") {
    return detectLocale(navigator.language);
  }
  return DEFAULT_LOCALE;
}

function getServerLocale(): Locale {
  return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerLocale);

  // Reflect the resolved locale on <html lang> and <html dir>. This runs after
  // hydration when the snapshot might differ from the server's default.
  useEffect(() => {
    applyDomLocale(locale);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, nextLocale);
      window.dispatchEvent(
        new StorageEvent("storage", { key: STORAGE_KEY, newValue: nextLocale }),
      );
    } catch {}
    applyDomLocale(nextLocale);
  }, []);

  return (
    <LanguageContext.Provider
      value={{ locale, dictionary: DICTIONARIES[locale], setLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  return useContext(LanguageContext).locale;
}

export function useDictionary() {
  return useContext(LanguageContext).dictionary;
}

export function useSetLocale() {
  return useContext(LanguageContext).setLocale;
}
