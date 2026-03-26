export type Locale = "en" | "de";

export interface LocalizedText {
  en: string;
  de: string;
}

export interface Article {
  id: string;
  slug: string;
  path?: string;
  category: string;
  tags?: string[];
  title: LocalizedText;
  description: LocalizedText;
  content: LocalizedText;
  references?: Array<{ label: string; url?: string }>;
  meta?: {
    authors?: string[];
    year?: number;
    journal?: string;
    citation?: string;
    link?: string;
    lastUpdated?: string;
  };
}

export interface Category {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  slug: string;
}

export interface Study {
  id: string;
  title: string;
  authors: string[];
  year: number;
  journal: string;
  summary: string;
  keyFindings: string[];
  citation: string;
  link?: string;
}

export interface Tool {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  docsUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  bookmarks?: string[];
}
