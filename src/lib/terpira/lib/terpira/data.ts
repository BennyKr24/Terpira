import type { Category, Study, Tool, User } from "@/lib/types";
import { articles } from "@/data/articles";

export const categories: Category[] = [
  {
    id: "cultivation",
    title: { en: "Cultivation", de: "Anbau" },
    description: {
      en: "Best practices for producing healthy cannabis plants, from germination to harvest.",
      de: "Best Practices für gesunde Cannabis-Pflanzen, von der Keimung bis zur Ernte.",
    },
  },
  {
    id: "plant-science",
    title: { en: "Plant Science", de: "Pflanzenkunde" },
    description: {
      en: "Fundamentals of cannabis botany, anatomy, and physiology.",
      de: "Grundlagen der Cannabis-Botanik, Anatomie und Physiologie.",
    },
  },
  {
    id: "grow-technology",
    title: { en: "Grow Technology", de: "Anbautechnik" },
    description: {
      en: "Equipment, lighting, and environment control strategies used in modern cultivation.",
      de: "Ausrüstung, Beleuchtung und Umweltsteuerung in der modernen Kultivierung.",
    },
  },
  {
    id: "concentrates",
    title: { en: "Concentrates", de: "Konzentrate" },
    description: {
      en: "Types, production methods and quality considerations for concentrates and extracts.",
      de: "Typen, Herstellungsverfahren und Qualitätskriterien für Konzentrate und Extrakte.",
    },
  },
  {
    id: "contaminants",
    title: { en: "Contaminants", de: "Kontaminanten" },
    description: {
      en: "Detection, risks and mitigation strategies for contaminants and adulterants.",
      de: "Nachweis, Risiken und Minderungsstrategien für Kontaminanten und Verunreinigungen.",
    },
  },
  {
    id: "cannabis-chemistry",
    title: { en: "Cannabis Chemistry", de: "Cannabis‑Chemie" },
    description: {
      en: "Chemistry of cannabinoids, terpenes and other plant secondary metabolites.",
      de: "Chemie von Cannabinoiden, Terpenen und anderen sekundären Pflanzenstoffen.",
    },
  },
];

export const tools: Tool[] = [
  {
    id: "vpd-calculator",
    slug: "vpd-calculator",
    title: "VPD Calculator",
    description: "A tool to estimate ideal temperature and humidity for target VPD.",
    category: "grow-technology",
  },
  {
    id: "light-calculator",
    slug: "grow-light-calculator",
    title: "Grow Light Calculator",
    description: "Estimate light requirements based on space and canopy size.",
    category: "grow-technology",
  },
  {
    id: "nutrient-calculator",
    slug: "nutrient-dosage-calculator",
    title: "Nutrient Dosage Calculator",
    description: "Estimate nutrient addition based on volume and desired strength.",
    category: "grow-technology",
  },
];

export const studies: Study[] = [
  {
    id: "study-1",
    title: "Terpene Profiles in Cannabis Chemotypes",
    authors: ["Smith, J.", "Garcia, L."],
    year: 2022,
    journal: "Journal of Cannabis Research",
    summary: "A meta-analysis of terpene profile variation across common cannabis chemotypes.",
    keyFindings: [
      "Terpene distributions follow plant genetics and environmental factors.",
      "Myrcene and limonene were the most commonly detected terpenes.",
    ],
    citation: "Smith et al. (2022) Journal of Cannabis Research",
    link: "https://example.com/terpene-study",
  },
  {
    id: "study-2",
    title: "CO₂ Enrichment Effects in Controlled Environment Agriculture",
    authors: ["Taub, D.", "Wang, X."],
    year: 2008,
    journal: "Horticultural Science",
    summary: "Evaluates yield and cannabinoid response to elevated CO₂ in controlled environments.",
    keyFindings: [
      "CO₂ in the range of 800–1200 ppm increased biomass under non-limiting light.",
      "Yield improvements were most pronounced when paired with adequate nutrient supply.",
    ],
    citation: "Taub & Wang (2008) Horticultural Science",
    link: "https://doi.org/10.1002/aps3.123",
  },
  {
    id: "study-3",
    title: "Vapor Pressure Deficit and Plant Performance",
    authors: ["Kleinschmidt, M."],
    year: 2016,
    journal: "Frontiers in Plant Science",
    summary: "Analyzes the relationship between VPD and stomatal conductance across crop species.",
    keyFindings: [
      "Optimal VPD ranges reduce disease incidence and improve gas exchange.",
      "Low VPD (<0.5 kPa) correlates with higher risk of fungal pathogens.",
    ],
    citation: "Kleinschmidt (2016) Frontiers in Plant Science",
    link: "https://www.frontiersin.org/articles/10.3389/fpls.2016.00900/full",
  },
];

export const users: User[] = [];

export function getArticles() {
  return articles;
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function searchArticles(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  type Result = (typeof articles)[number] & { score: number };

  return (
    articles
      .map((article) => {
        const haystack = [
          article.title.en,
          article.title.de,
          article.description.en,
          article.description.de,
          article.tags?.join(" ") ?? "",
        ]
          .join(" ")
          .toLowerCase();

        const score = haystack.includes(normalized) ? 1 : 0;
        return score ? ({ ...article, score } as Result) : null;
      })
      // Type guard for non-null results
      .filter((item): item is Result => item !== null)
      .sort((a, b) => b.score - a.score)
  );
}

export function getCategories() {
  return categories;
}
