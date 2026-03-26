import type { Locale } from "@/lib/types";

export const locales: Locale[] = ["en", "de"];
export const defaultLocale: Locale = "en";

export const dictionary: Record<Locale, Record<string, string>> = {
  en: {
    "site.title": "Terpira – The Science of Cannabis",
    "site.description": "Evidence-based cannabis knowledge on botany, cultivation, chemistry and harm reduction.",
    "nav.home": "Home",
    "nav.cultivation": "Cultivation",
    "nav.plantScience": "Plant Science",
    "nav.growTechnology": "Grow Technology",
    "nav.nutrients": "Nutrients",
    "nav.chemistry": "Chemistry",
    "nav.education": "Consumer Education",
    "nav.contaminants": "Contaminants",
    "nav.research": "Research",
    "nav.tools": "Tools",
    "nav.guides": "Guides",
    "search.placeholder": "Search topics (e.g. terpenes, VPD, LST)",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "language.en": "English",
    "language.de": "Deutsch",
    "footer.copyright": "© {year} Terpira. All rights reserved.",
  },
  de: {
    "site.title": "Terpira – Die Wissenschaft des Cannabis",
    "site.description": "Evidenzbasierte Cannabis-Wissen über Botanik, Anbau, Chemie und Schadensminderung.",
    "nav.home": "Start",
    "nav.cultivation": "Anbau",
    "nav.plantScience": "Pflanzenkunde",
    "nav.growTechnology": "Anbautechnik",
    "nav.nutrients": "Nährstoffe",
    "nav.chemistry": "Chemie",
    "nav.education": "Aufklärung",
    "nav.contaminants": "Verunreinigungen",
    "nav.research": "Forschung",
    "nav.tools": "Tools",
    "nav.guides": "Leitfäden",
    "search.placeholder": "Suche Themen (z. B. Terpene, VPD, LST)",
    "theme.light": "Hell",
    "theme.dark": "Dunkel",
    "language.en": "English",
    "language.de": "Deutsch",
    "footer.copyright": "© {year} Terpira. Alle Rechte vorbehalten.",
  },
};

export function translate(locale: Locale, key: string, vars?: Record<string, string | number>) {
  const value = dictionary[locale]?.[key] ?? dictionary[defaultLocale]?.[key] ?? key;
  if (!vars) return value;
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replace(new RegExp(`\\{${k}\\}`, "g"), String(v)),
    value,
  );
}
