"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_LOCALE,
  DEFAULT_THEME,
  type Locale,
  type Theme,
} from "@/i18n/config";

interface AppState {
  locale: Locale;
  theme: Theme;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppState | null>(null);

const LS_LOCALE = "portfolio-locale";
const LS_THEME = "portfolio-theme";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  // Reprend les préférences enregistrées. Le script de layout.tsx a déjà posé la
  // bonne classe et la bonne langue sur <html>, avant le premier affichage.
  useEffect(() => {
    const savedLocale = localStorage.getItem(LS_LOCALE);
    const savedTheme = localStorage.getItem(LS_THEME);
    if (savedLocale === "fr" || savedLocale === "en") setLocaleState(savedLocale);
    if (savedTheme === "dark" || savedTheme === "light") setThemeState(savedTheme);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    localStorage.setItem(LS_LOCALE, next);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    const { classList } = document.documentElement;
    classList.remove("dark", "light");
    classList.add(next);
    localStorage.setItem(LS_THEME, next);
  }, []);

  const toggleLocale = () => setLocale(locale === "fr" ? "en" : "fr");
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <AppContext.Provider
      value={{ locale, theme, setLocale, toggleLocale, setTheme, toggleTheme }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}
