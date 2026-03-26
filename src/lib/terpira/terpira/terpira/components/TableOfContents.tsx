"use client";

import { useMemo } from "react";

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

type TableOfContentsProps = {
  html: string;
  maxDepth?: number;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function TableOfContents({ html, maxDepth = 3 }: TableOfContentsProps) {
  const items = useMemo(() => {
    if (!html) return [];

    const pattern = /<h([2-4])(\s+[^>]*)?>([\s\S]*?)<\/h\1>/gi;
    const results: TocItem[] = [];

    let match;
    while ((match = pattern.exec(html)) !== null) {
      const level = Number(match[1]);
      if (level > maxDepth) continue;

      const attrs = match[2] ?? "";
      const innerHtml = match[3];
      const text = innerHtml.replace(/<[^>]+>/g, "").trim();

      const idMatch = attrs.match(/\bid="([^"]+)"/);
      const id = idMatch ? idMatch[1] : slugify(text);

      results.push({ id, text, level });
    }

    return results;
  }, [html, maxDepth]);

  if (items.length === 0) return null;

  return (
    <nav className="sticky top-24 hidden h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-terpira-border bg-white/60 p-4 shadow-sm backdrop-blur dark:border-terpira-border/50 dark:bg-slate-950/60 lg:block">
      <p className="text-sm font-semibold text-terpira-dark dark:text-white">Inhaltsverzeichnis</p>
      <ul className="mt-3 space-y-2 text-sm text-terpira-text dark:text-white">
        {items.map((item) => (
          <li
            key={item.id}
            className={`transition hover:text-terpira-accent ${
              item.level === 3 ? "ml-4" : ""
            }`}
          >
            <a href={`#${item.id}`} className="hover:underline">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
