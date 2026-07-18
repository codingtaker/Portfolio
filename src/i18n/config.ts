// i18n core types & helpers (no external dependency).

export type Locale = "fr" | "en";
export type Theme = "dark" | "light";

export const LOCALES: Locale[] = ["fr", "en"];
export const DEFAULT_LOCALE: Locale = "fr";
export const DEFAULT_THEME: Theme = "dark";

/** A value available in both languages. */
export type L<T> = { fr: T; en: T };

/** Resolve a localized value for the active locale. */
export function pick<T>(value: L<T>, locale: Locale): T {
  return value[locale];
}
