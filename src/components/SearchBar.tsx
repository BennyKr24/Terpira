"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";

export function SearchBar() {
  const router = useRouter();
  const { t } = useLocale();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const q = String(formData.get("q") ?? "").trim();
    if (!q) return;
    router.push(`/suche?q=${encodeURIComponent(q)}`);
  };

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-lg">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-terpira-text/70" />
      <input
        name="q"
        type="search"
        placeholder={t("search.placeholder")}
        className="w-full rounded-full border border-terpira-border bg-white/80 px-10 py-2 text-sm text-terpira-text shadow-sm backdrop-blur-sm focus:border-terpira-accent focus:outline-none focus:ring-2 focus:ring-terpira-accent/30 dark:border-terpira-border/50 dark:bg-slate-950/70 dark:text-white"
      />
      <Link
        href="/suche"
        className="sr-only"
        aria-label="Search"
      />
    </form>
  );
}
