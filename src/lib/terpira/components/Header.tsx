"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { mainNav } from "@/lib/navigation";
import { getIcon } from "@/lib/icons";
import { SearchBar } from "@/components/SearchBar";
import { SearchOverlay } from "@/components/SearchOverlay";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useFirebaseAuth } from "@/components/FirebaseAuthProvider";
import { NavToggle } from "@/components/NavToggle";

type HeaderProps = {
  onOpenSidebar: () => void;
  onToggleSidebarCollapse?: () => void;
};

export function Header({ onOpenSidebar }: HeaderProps) {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-terpira-border/50 bg-transparent backdrop-blur-sm dark:bg-transparent">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <NavToggle onClick={onOpenSidebar} />
          <button
            onClick={() => onToggleSidebarCollapse && onToggleSidebarCollapse()}
            className="hidden rounded-md px-2 py-1 text-sm hover:bg-terpira-accent/8 md:inline"
            aria-label="Toggle sidebar width"
            title="Toggle sidebar width"
          >
            ☰
          </button>
          <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-terpira-text dark:text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-transparent text-terpira-accent">
              <span className="font-semibold">T</span>
            </span>
            <span className="hidden sm:inline tracking-tight text-terpira-text">Terpira</span>
          </Link>
          {/* Minimal top navigation - left sidebar provides detailed navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link href="/forschung" className="hidden rounded-md px-2 py-1 text-sm text-terpira-text hover:bg-terpira-accent/6 hover:text-terpira-dark">
              Forschung
            </Link>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="hidden lg:flex lg:flex-1 lg:justify-center">
            <div onClick={() => setSearchOpen(true)} className="w-full max-w-lg">
              <SearchBar />
            </div>
            <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLocale(locale === 'de' ? 'en' : 'de')}
              className="hidden px-2 py-1 text-sm text-terpira-text md:inline"
              aria-label="Toggle language"
            >
              {locale.toUpperCase()}
            </button>
            <ThemeToggle />
            {/* Auth state */}
            <AuthButtons />
          </div>
        </div>
      </div>
    </header>
  );
}

function AuthButtons() {
  const { user, signOut } = useFirebaseAuth();

  if (user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/account" className="hidden rounded-full px-3 py-1 text-sm md:inline">
          {user.email ?? "Account"}
        </Link>
        <button
          onClick={() => signOut()}
          className="rounded-full bg-red-50 px-3 py-1 text-sm text-red-700 hover:bg-red-100"
        >
          Abmelden
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/auth/login" className="px-2 py-1 text-sm text-terpira-text hover:underline">
        Anmelden
      </Link>
      <Link href="/auth/register" className="px-2 py-1 text-sm rounded-md text-terpira-text hover:bg-terpira-accent/6">
        Registrieren
      </Link>
    </div>
  );
}
