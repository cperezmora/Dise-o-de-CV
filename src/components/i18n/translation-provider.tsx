"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import type { Locale, Dictionary } from "@/lib/i18n";
import { TranslationContext } from "@/hooks/use-translations";
import type { TFunction } from "@/hooks/use-translations";
import esDict from "@/messages/es.json";
import enDict from "@/messages/en.json";
import frDict from "@/messages/fr.json";

const DICTIONARIES: Record<Locale, Dictionary> = {
  es: esDict as Dictionary,
  en: enDict as Dictionary,
  fr: frDict as Dictionary,
};

function interpolate(template: string, values?: Record<string, string | number>): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    values[key] !== undefined ? String(values[key]) : `{${key}}`
  );
}

function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && value !== null) {
      Object.assign(result, flatten(value as Record<string, unknown>, path));
    } else {
      result[path] = String(value);
    }
  }
  return result;
}

const FLAT_DICTIONARIES: Record<Locale, Record<string, string>> = {
  es: flatten(DICTIONARIES.es as unknown as Record<string, unknown>),
  en: flatten(DICTIONARIES.en as unknown as Record<string, unknown>),
  fr: flatten(DICTIONARIES.fr as unknown as Record<string, unknown>),
};

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("NEXT_LOCALE="))
      ?.split("=")[1] as Locale | undefined;
    const initial = cookie || "es";
    setLocaleState(initial);
    setMounted(true);
  }, []);

  const changeLocale = useCallback((newLocale: Locale) => {
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=${60 * 60 * 24 * 365}`;
    setLocaleState(newLocale);
  }, []);

  const flat = FLAT_DICTIONARIES[locale];

  const t: TFunction = useCallback(
    (key: string, values?: Record<string, string | number>): string => {
      const template = flat[key];
      if (!template) return key;
      return interpolate(template, values);
    },
    [flat]
  );

  const value = useMemo(() => ({ t, locale, setLocale: changeLocale }), [t, locale, changeLocale]);

  if (!mounted) {
    const esFlat = FLAT_DICTIONARIES.es;
    const fallbackT: TFunction = (key, values) => {
      const template = esFlat[key];
      if (!template) return key;
      return interpolate(template, values);
    };
    return (
      <TranslationContext.Provider value={{ t: fallbackT, locale: "es", setLocale: changeLocale }}>
        {children}
      </TranslationContext.Provider>
    );
  }

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}
