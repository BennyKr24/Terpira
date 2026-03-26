import type { Locale } from "@/lib/types";

export interface NavItem {
  id: string;
  href: string;
  title: Record<Locale, string>;
  icon?: string;
  category?: string;
}

export const mainNav: NavItem[] = [
  { id: "home", href: "/", title: { en: "Home", de: "Start" }, icon: "leaf" },
  { id: "cultivation", href: "/anbau", title: { en: "Cultivation", de: "Anbau" }, icon: "leaf" },
  { id: "plant-science", href: "/pflanzenkunde", title: { en: "Plant Science", de: "Pflanzenkunde" }, icon: "microscope" },
  { id: "grow-technology", href: "/anbautechnik", title: { en: "Grow Technology", de: "Anbautechnik" }, icon: "hammer" },
  { id: "nutrients", href: "/naehrstoffe", title: { en: "Nutrients", de: "Nährstoffe" }, icon: "droplet" },
  { id: "chemistry", href: "/cannabis-chemie", title: { en: "Chemistry", de: "Chemie" }, icon: "beaker" },
  { id: "concentrates", href: "/konzentrate", title: { en: "Concentrates", de: "Konzentrate" }, icon: "droplet" },
  { id: "education", href: "/verbraucherbildung", title: { en: "Consumer Education", de: "Aufklärung" }, icon: "book" },
  { id: "contaminants", href: "/kontaminanten", title: { en: "Contaminants", de: "Verunreinigungen" }, icon: "thermometer" },
  { id: "research", href: "/forschung", title: { en: "Research", de: "Forschung" }, icon: "microscope" },
  { id: "tools", href: "/werkzeuge", title: { en: "Tools", de: "Tools" }, icon: "search" },
  { id: "guides", href: "/anleitungen", title: { en: "Guides", de: "Leitfäden" }, icon: "book" },
];
