"use client";

import { useMemo } from "react";
import Image from "next/image";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import { getArticleBySlug } from "@/lib/data";
import { useLocale } from "@/components/LocaleProvider";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function generateHtmlAndToc(html: string) {
  const toc: Array<{ id: string; text: string; level: number }> = [];

  const transformed = html.replace(/<h([2-3])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, attrs, inner) => {
    const text = inner.replace(/<[^>]*>/g, "").trim();
    const levelNum = Number(level);
    let id = "";

    const existingIdMatch = attrs.match(/\bid="([^"]+)"/);
    if (existingIdMatch) {
      id = existingIdMatch[1];
    } else {
      id = slugify(text);
    }

    toc.push({ id, text, level: levelNum });

    if (existingIdMatch) {
      return match;
    }

    const insert = ` id=\"${id}\"`;
    return `<h${level}${insert}${attrs}>${inner}</h${level}>`;
  });

  // Insert visual separators before H2 sections (except the first one)
  let firstH2 = true;
  const withSeparators = transformed.replace(/<h2/gi, () => {
    if (firstH2) {
      firstH2 = false;
      return '<h2';
    }
    return '<hr class=\"my-8 border-terpira-border/50 dark:border-terpira-border/30\"/>\n<h2';
  });

  return { html: withSeparators, toc };
}

export function ArticlePage({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const article = useMemo(() => getArticleBySlug(slug), [slug]);

  // Header images removed to avoid inappropriate external photos.
  // Prefer inline, neutral SVGs embedded in article content instead.
  const headerImages: Record<string, { src: string; alt: string; caption?: string }> = {};

  const { html } = useMemo(() => {
    if (!article) return { html: "", toc: [] };
    return generateHtmlAndToc(article.content[locale]);
  }, [article, locale]);

  if (!article) {
    return (
      <div className="rounded-2xl border border-terpira-border bg-white/60 p-8 text-center shadow-sm dark:border-terpira-border/50 dark:bg-slate-950/60">
        <h2 className="text-2xl font-semibold text-terpira-dark dark:text-white">Article not found</h2>
        <p className="mt-2 text-sm text-terpira-text/70 dark:text-white/70">
          The requested article could not be found. Try searching for another topic.
        </p>
      </div>
    );
  }

  return (
    <ArticleLayout title={article.title} description={article.description} locale={locale}>
      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-10">
          {headerImages[slug] && (
            <figure className="rounded-xl overflow-hidden border border-terpira-border bg-white/70 p-0 shadow-sm dark:bg-slate-950/60">
              <div className="relative w-full h-64">
                <Image
                  src={headerImages[slug].src}
                  alt={headerImages[slug].alt}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(min-width: 1024px) 1200px, 100vw"
                  unoptimized
                />
              </div>
              {headerImages[slug].caption && (
                <figcaption className="p-3 text-xs text-terpira-text/70 dark:text-white/70">{headerImages[slug].caption}</figcaption>
              )}
            </figure>
          )}

          <div className="prose max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: html }} />

          {article.references && article.references.length > 0 && (
            <section>
              <h2 className="mt-12 text-xl font-semibold text-terpira-dark dark:text-white">References</h2>
              <ul className="mt-4 list-disc pl-5 text-sm text-terpira-text dark:text-white">
                {article.references.map((ref) => (
                  <li key={ref.label}>
                    {ref.url ? (
                      <a href={ref.url} className="text-terpira-accent hover:underline">
                        {ref.label}
                      </a>
                    ) : (
                      ref.label
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <TableOfContents html={html} />
      </div>
    </ArticleLayout>
  );
}
