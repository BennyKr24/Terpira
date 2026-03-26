"use client";

import React from "react";
import { CheckCircle } from "lucide-react";

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <aside className="glass p-4 rounded-xl border border-terpira-border/30 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-terpira-accent/10 text-terpira-accent">
          <CheckCircle className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-terpira-dark dark:text-white">Key takeaways</h4>
          <ul className="mt-3 space-y-2 text-sm text-terpira-text/80">
            {items.map((it, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 inline-block h-2 w-2 rounded-full bg-terpira-accent/80" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export default KeyTakeaways;
