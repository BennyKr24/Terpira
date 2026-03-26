"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { articles } from "@/data/articles";
import { getCategories } from "@/lib/data";
import { useLocale } from "@/components/LocaleProvider";

function stripHtml(s: string) {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function SearchClient({ initialQuery = "" }: { initialQuery?: string }) {
  const { locale } = useLocale();
  const [q, setQ] = useState(initialQuery);
  const [results, setResults] = useState<typeof articles>([]);

  const index = useMemo(() => {
    return articles.map((a) => ({
      ...a,
      hay: (a.title[locale] + " " + a.description[locale] + " " + stripHtml(a.content[locale] || "") + " " + (a.tags || []).join(" ")).toLowerCase(),
    }));
  }, [locale]);

  useEffect(() => {
    const term = q.trim().toLowerCase();
    if (!term) {
      setResults([]);
      return;
    }

    const matched = index
      .map((a) => ({ a, score: term.split(/\s+/).reduce((s, t) => s + (a.hay.includes(t) ? 1 : 0), 0) }))
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, 20)
      .map((x) => x.a);

    setResults(matched);
  }, [q, index]);

  useEffect(() => {
    setQ(initialQuery ?? "");
  }, [initialQuery]);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4">
        <label className="sr-only">Search</label>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={locale === 'de' ? 'Suche...' : 'Search...'}
          className="input"
        />
      </div>

      <div className="space-y-4">
        {q && results.length === 0 && <p className="text-sm text-terpira-text/70">No results</p>}

        {results.map((r) => (
          <Link key={r.id} href={r.path ?? `/${r.slug}`} className="card block hover:shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold">{r.title[locale]}</h4>
                <p className="text-sm text-terpira-text/70 mt-1">{r.description[locale]}</p>
              </div>
              <div className="text-xs text-terpira-accent ml-4">{getCategories().find((c) => c.id === r.category)?.title[locale] ?? r.category}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SearchClient;
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { searchArticles } from "@/lib/data";
import { useLocale } from "@/components/LocaleProvider";

export function SearchClient({ initialQuery }: { initialQuery: string }) {
  const { locale } = useLocale();
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    const normalized = query.trim();
    return normalized ? searchArticles(normalized) : [];
  }, [query]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-terpira-dark dark:text-white">
          {locale === "de" ? "Suche" : "Search"}
        </h1>
        <p className="text-sm text-terpira-text/80 dark:text-white/70">
          {locale === "de"
            ? "Geben Sie einen Begriff wie ‚Terpene‘, ‚VPD‘ oder ‚Nährstoffmangel‘ ein, um verwandte Artikel zu finden."
            : "Enter a term like “terpenes”, “VPD” or “nutrient deficiency” to browse related articles."}
        </p>
      </header>

      <div className="rounded-xl border border-terpira-border bg-white/60 p-6 shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={locale === "de" ? "Themen suchen..." : "Search topics..."}
            className="flex-1 rounded-full border border-terpira-border bg-white/70 px-4 py-2 text-sm text-terpira-text shadow-sm backdrop-blur focus:border-terpira-accent focus:outline-none focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-900/60 dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-terpira-accent px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-terpira-dark"
          >
            {locale === "de" ? "Suchen" : "Search"}
          </button>
        </form>

        {query && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-terpira-dark dark:text-white">
              {locale === "de" ? "Ergebnisse" : "Results"}
            </h2>
            {results.length === 0 ? (
              <p className="mt-3 text-sm text-terpira-text/80 dark:text-white/70">
                {locale === "de"
                  ? "Keine Ergebnisse gefunden. Versuchen Sie andere Begriffe."
                  : "No results found. Try different keywords."}
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {results.map((item) => (
                  <li
                  key={item.id}
                  className="rounded-2xl border border-terpira-border bg-white/60 p-4 shadow-sm transition hover:border-terpira-accent/60 hover:bg-terpira-accent/10 dark:border-terpira-border/50 dark:bg-slate-950/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={item.path ?? `/${item.slug}`}
                        className="text-base font-semibold text-terpira-dark hover:text-terpira-accent dark:text-white"
                      >
                        {locale === "de" ? item.title.de : item.title.en}
                      </Link>
                      <p className="mt-1 text-sm text-terpira-text/80 dark:text-white/70">
                        {locale === "de" ? item.description.de : item.description.en}
                      </p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-terpira-accent/15 px-3 py-1 text-xs font-semibold text-terpira-dark dark:bg-terpira-accent/25">
                      {getCategories().find((c) => c.id === item.category)?.title[locale] ?? item.category}
                    </span>
                  </div>
                </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
