"use client";

import { Moon, Sun, Languages } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

export function ThemeToggle() {
  const { theme, locale, toggleTheme } = useApp();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggleTheme}
      aria-label={pick(isDark ? ui.common.lightMode : ui.common.darkMode, locale)}
      className="rounded-full border border-border p-2 text-muted transition-colors hover:border-ember hover:text-fg"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function LanguageToggle() {
  const { locale, toggleLocale } = useApp();
  return (
    <button
      onClick={toggleLocale}
      aria-label={pick(ui.common.switchLanguage, locale)}
      className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-ember hover:text-fg"
    >
      <Languages size={16} />
      {locale === "fr" ? "EN" : "FR"}
    </button>
  );
}
