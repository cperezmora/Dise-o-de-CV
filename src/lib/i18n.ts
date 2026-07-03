export type Locale = "es" | "en" | "fr";

export const LOCALES: Locale[] = ["es", "en", "fr"];
export const DEFAULT_LOCALE: Locale = "es";

const messages = {
  es: () => import("@/messages/es.json").then((m) => m.default),
  en: () => import("@/messages/en.json").then((m) => m.default),
  fr: () => import("@/messages/fr.json").then((m) => m.default),
};

export const hasLocale = (locale: string): locale is Locale =>
  LOCALES.includes(locale as Locale);

export const getDictionary = async (locale: Locale) => messages[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;

export function getLocaleFromPath(pathname: string): Locale | null {
  const match = pathname.match(/^\/([a-z]{2})(?:\/|$)/);
  if (match && hasLocale(match[1])) return match[1];
  return null;
}
