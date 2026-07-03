"use client";

import { createContext, useContext } from "react";

import type { Locale } from "@/lib/i18n";

export type TFunction = (key: string, values?: Record<string, string | number>) => string;

export interface TranslationContextValue {
  t: TFunction;
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const defaultT: TFunction = (key) => key;

export const TranslationContext = createContext<TranslationContextValue>({
  t: defaultT,
  locale: "es",
  setLocale: () => {},
});

export function useTranslations() {
  return useContext(TranslationContext);
}
