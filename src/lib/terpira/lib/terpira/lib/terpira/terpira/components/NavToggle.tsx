"use client";

import { Menu } from "lucide-react";

export function NavToggle({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-lg border border-terpira-border bg-white/70 p-2 text-terpira-text shadow-sm backdrop-blur dark:bg-slate-900/60 dark:text-white md:hidden"
      aria-label="Toggle navigation"
    >
      <Menu className="h-5 w-5" />
    </button>
  );
}
