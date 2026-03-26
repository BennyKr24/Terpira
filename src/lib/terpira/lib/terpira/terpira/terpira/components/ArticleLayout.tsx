import type { ReactNode } from "react";
import type { Locale, LocalizedText } from "@/lib/types";

type ArticleLayoutProps = {
  title: LocalizedText;
  description: LocalizedText;
  locale: Locale;
  children: ReactNode;
};

export function ArticleLayout({ title, description, locale, children }: ArticleLayoutProps) {
  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-terpira-dark dark:text-white sm:text-4xl">
          {title[locale]}
        </h1>
        <p className="max-w-3xl text-base text-terpira-text/80 dark:text-white/80">
          {description[locale]}
        </p>
      </header>

      <section className="prose max-w-none dark:prose-invert">{children}</section>
    </article>
  );
}
