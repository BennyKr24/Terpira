"use client";

import React from "react";

export function ResearchHero({ title, subtitle, intro }: { title: string; subtitle?: string; intro?: string }) {
  return (
    <header className="site-hero-outer relative mb-8">
      <div className="hero-bg" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="relative z-20 grid grid-cols-1 gap-6">
          <h1 className="hero-title text-white">{title}</h1>
          {subtitle && <p className="text-terpira-accent/80 text-lg max-w-3xl">{subtitle}</p>}
          {intro && <p className="mt-3 text-terpira-text/80 max-w-3xl">{intro}</p>}
        </div>
      </div>
    </header>
  );
}

export default ResearchHero;
