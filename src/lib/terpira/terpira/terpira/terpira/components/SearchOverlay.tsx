"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [open, onClose]);

  if (!open) return null;

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const form = ev.currentTarget as HTMLFormElement;
    const q = (form.querySelector("input[name=search]") as HTMLInputElement).value.trim();
    if (!q) return;
    onClose();
    router.push(`/suche?q=${encodeURIComponent(q)}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl glass p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={onSubmit} className="flex items-center gap-3">
          <Search className="h-5 w-5 text-terpira-text/70" />
          <input
            name="search"
            ref={inputRef}
            placeholder="Search the knowledge base... (⌘/Ctrl+K)"
            className="w-full bg-transparent text-lg placeholder:opacity-60 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="ml-2 text-sm text-terpira-text/60">
            Esc
          </button>
        </form>
        <p className="mt-3 text-sm text-terpira-text/70">Quick tips: try ‘terpenes’, ‘VPD’, or ‘nutrients’.</p>
      </div>
    </div>
  );
}
