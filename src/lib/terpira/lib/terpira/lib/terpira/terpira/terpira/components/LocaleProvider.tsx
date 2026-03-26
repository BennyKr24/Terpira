"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { defaultLocale, locales, translate } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return defaultLocale;
    const stored = window.localStorage.getItem("terpira:locale") as Locale | null;
    if (stored && locales.includes(stored)) return stored;
    return defaultLocale;
  });

  const setLocale = (value: Locale) => {
    setLocaleState(value);
    window.localStorage.setItem("terpira:locale", value);
  };

  const t = useMemo(
    () => (key: string, vars?: Record<string, string | number>) => {
      return translate(locale, key, vars);
    },
    [locale],
  );

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
