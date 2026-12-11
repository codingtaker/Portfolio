import type { Locale } from "@/i18n/config";
import type { Project } from "./types";

/** Titre et description dans la langue du visiteur (le français sert de repli). */
export function projectText(project: Project, locale: Locale) {
  const en = locale === "en" ? project.en : undefined;
  return {
    title: en?.title ?? project.title,
    description: en?.description ?? project.description,
  };
}
