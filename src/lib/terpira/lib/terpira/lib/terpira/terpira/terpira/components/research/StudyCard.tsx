"use client";

import React from "react";
import { BookOpen, Activity, AlertTriangle } from "lucide-react";

export function StudyCard({
  title,
  description,
  findings = [],
  methods = [],
  risks = [],
  href,
}: {
  title: string;
  description: string;
  findings?: string[];
  methods?: string[];
  risks?: string[];
  href?: string;
}) {
  return (
    <article className="card group block hover:shadow-lg transition-default">
      <div className="flex items-start gap-4">
        <div className="rounded-lg bg-terpira-accent/10 p-3 text-terpira-accent">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-terpira-dark dark:text-white">{title}</h3>
          <p className="mt-2 text-sm text-terpira-text/80">{description}</p>

          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <div>
              <h5 className="text-xs font-semibold text-terpira-dark">Key findings</h5>
              <ul className="mt-2 text-sm text-terpira-text/70 space-y-1">
                {findings.slice(0,3).map((f, i) => (<li key={i}>• {f}</li>))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-semibold text-terpira-dark">Methods</h5>
              <ul className="mt-2 text-sm text-terpira-text/70 space-y-1">
                {methods.slice(0,3).map((m, i) => (<li key={i}>• {m}</li>))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-semibold text-terpira-dark">Risks</h5>
              <ul className="mt-2 text-sm text-terpira-text/70 space-y-1">
                {risks.slice(0,3).map((r, i) => (<li key={i} className="flex items-center gap-2"><AlertTriangle className="h-3 w-3 text-yellow-400" />{r}</li>))}
              </ul>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <a href={href ?? '#'} className="text-sm text-terpira-accent hover:underline">Open study →</a>
            <div className="text-xs text-terpira-text/60">2024</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default StudyCard;
