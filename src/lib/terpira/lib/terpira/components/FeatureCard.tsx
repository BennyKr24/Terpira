import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

export function FeatureCard({
  href,
  title,
  description,
  icon: Icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}) {
  return (
    <Link
      href={href}
      className="group grid gap-4 rounded-3xl border border-terpira-border bg-gradient-to-b from-white/30 to-white/5 p-6 shadow-lg transition-transform will-change-transform hover:-translate-y-2 hover:shadow-2xl dark:border-terpira-border/40 dark:from-slate-900/60 dark:to-slate-900/40"
      role="article"
      aria-label={title}
    >
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-terpira-accent/20 text-terpira-accent dark:bg-terpira-accent/25 shadow-sm">
          <Icon className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-terpira-dark dark:text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-terpira-text/80 dark:text-white/70">{description}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-terpira-accent">Learn more →</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-terpira-accent/10 px-3 py-1 text-xs font-medium text-terpira-dark dark:bg-terpira-accent/20">Open</span>
      </div>
    </Link>
  );
}
