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

  // Hydrate from localStorage on mount.
  useEffect(() => {
    const savedLocale = localStorage.getItem(LS_LOCALE) as Locale | null;
    const savedTheme = localStorage.getItem(LS_THEME) as Theme | null;
    if (savedLocale === "fr" || savedLocale === "en") setLocaleState(savedLocale);
    if (savedTheme === "dark" || savedTheme === "light") setThemeState(savedTheme);
  }, []);

  // Reflect locale on <html lang> and persist.
  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(LS_LOCALE, locale);
  }, [locale]);

  // Reflect theme on <html class> and persist.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    localStorage.setItem(LS_THEME, theme);
  }, [theme]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleLocale = useCallback(
    () => setLocaleState((l) => (l === "fr" ? "en" : "fr")),
    []
  );
  const toggleTheme = useCallback(
    () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
    []
  );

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
