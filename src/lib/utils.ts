/** Tiny className joiner (no external dep). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Date relative bilingue, ex. « il y a 3 jours » / "3 days ago". */
export function timeAgo(iso: string, locale: "fr" | "en" = "fr"): string {
  const then = new Date(iso).getTime();
  const seconds = Math.floor((Date.now() - then) / 1000);
  const units: { secs: number; fr: [string, string]; en: [string, string] }[] = [
    { secs: 31536000, fr: ["an", "ans"], en: ["year", "years"] },
    { secs: 2592000, fr: ["mois", "mois"], en: ["month", "months"] },
    { secs: 604800, fr: ["semaine", "semaines"], en: ["week", "weeks"] },
    { secs: 86400, fr: ["jour", "jours"], en: ["day", "days"] },
    { secs: 3600, fr: ["heure", "heures"], en: ["hour", "hours"] },
    { secs: 60, fr: ["minute", "minutes"], en: ["minute", "minutes"] },
  ];
  for (const u of units) {
    const value = Math.floor(seconds / u.secs);
    if (value >= 1) {
      const [singular, plural] = u[locale];
      const word = value > 1 ? plural : singular;
      return locale === "fr" ? `il y a ${value} ${word}` : `${value} ${word} ago`;
    }
  }
  return locale === "fr" ? "à l'instant" : "just now";
}
