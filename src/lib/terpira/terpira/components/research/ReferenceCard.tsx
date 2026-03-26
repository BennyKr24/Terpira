"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

export function ReferenceCard({ title, source, year, url }: { title: string; source?: string; year?: string | number; url?: string }) {
  return (
    <div className="glass p-3 rounded-lg border border-terpira-border/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-terpira-dark dark:text-white">{title}</div>
          <div className="mt-1 text-xs text-terpira-text/70">{source} • {year}</div>
        </div>
        {url && (
          <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-terpira-accent text-xs">
            <span>Open</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}

export default ReferenceCard;
