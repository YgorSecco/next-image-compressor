"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  STORAGE_KEY,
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

interface LanguageProviderProps {
  initialLocale: Locale;
  children: React.ReactNode;
}

export function LanguageProvider({ initialLocale, children }: LanguageProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  // The URL is the source of truth for the current locale. Sync the DOM
  // attributes and persist the preference for the root redirect.
  useEffect(() => {
    applyDomLocale(initialLocale);
    try {
      localStorage.setItem(STORAGE_KEY, initialLocale);
    } catch {}
  }, [initialLocale]);

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      // Replace the leading /<locale>/ segment in the current pathname.
      const segments = (pathname ?? "/").split("/").filter(Boolean);
      if (segments.length > 0 && isSupportedLocale(segments[0])) {
        segments[0] = nextLocale;
      } else {
        segments.unshift(nextLocale);
      }
      const nextPath = "/" + segments.join("/");
      try {
        localStorage.setItem(STORAGE_KEY, nextLocale);
      } catch {}
      router.push(nextPath);
    },
    [pathname, router],
  );

  return (
    <LanguageContext.Provider
      value={{
        locale: initialLocale,
        dictionary: DICTIONARIES[initialLocale],
        setLocale,
      }}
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
