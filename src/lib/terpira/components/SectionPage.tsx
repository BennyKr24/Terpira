import type { ReactNode } from "react";

export function SectionPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-terpira-dark dark:text-white">{title}</h1>
        <p className="text-sm text-terpira-text/80 dark:text-white/70">{description}</p>
      </header>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
