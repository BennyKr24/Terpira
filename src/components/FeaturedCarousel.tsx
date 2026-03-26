"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { articles } from "@/data/articles";
import { getIcon } from "@/lib/icons";

export function FeaturedCarousel({ slugs = ["cultivation", "terpenes", "vpd", "pgr-contamination"] }: { slugs?: string[] }) {
  const items = slugs.map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;
  const [index, setIndex] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 4500);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">Entdecken — interaktiv</h2>
        <div className="text-sm text-terpira-text/70">Nutze Pfeile, Punkte oder warte — wir zeigen Highlights.</div>
      </div>

      <div className="mt-6 relative">
        <div className="overflow-hidden rounded-xl">
          <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
            {items.map((it) => (
              <article key={it.id} className="min-w-full p-6 bg-gradient-to-br from-slate-900/60 to-slate-900/40 border border-terpira-border/30">
                  <div className="flex flex-col lg:flex-row gap-6 items-center">
                    <div className="flex-shrink-0 w-28 h-28 rounded-xl bg-white/3 flex items-center justify-center text-2xl">
                      {(() => {
                        const Icon = getIcon(it.category?.toLowerCase());
                        return <Icon className="h-10 w-10 text-terpira-accent" />;
                      })()}
                    </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{it.title.de}</h3>
                    <p className="text-terpira-text/80 mb-4">{it.description.de}</p>
                    <div className="flex gap-3">
                      <Link href={it.path} className="rounded-full bg-terpira-accent px-4 py-2 text-sm text-white">Lesen</Link>
                      <Link href="/werkzeuge" className="rounded-full border border-terpira-border px-4 py-2 text-sm text-white/90">Werkzeuge</Link>
                    </div>
                  </div>
                  <div className="w-40 text-right hidden lg:block">
                    <div className="text-sm text-terpira-text/70">Updated</div>
                    <div className="text-white font-semibold">{it.meta?.lastUpdated ?? "—"}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          {items.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 w-8 rounded-full ${i === index ? "bg-terpira-accent" : "bg-white/10"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCarousel;
