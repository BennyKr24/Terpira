"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { getIcon } from "@/lib/icons";
import { X } from "lucide-react";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
};

export function Sidebar({ open, onClose, collapsed = true, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();
  const { locale } = useLocale();

  return (
    <aside
      aria-hidden={!open}
      className={`fixed inset-y-0 left-0 z-50 transform bg-transparent p-3 transition-transform duration-200 md:static md:translate-x-0 md:shadow-none md:backdrop-blur-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className={`${collapsed ? "sidebar-thin" : "w-56"} sticky top-20 flex flex-col items-center gap-3 rounded-xl py-4`}>
        <div className="flex w-full items-center justify-between px-1">
          {!collapsed && <span className="text-sm font-semibold text-terpira-dark dark:text-white">Navigation</span>}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCollapse && onToggleCollapse()}
              className="rounded-full p-1 text-sm text-terpira-text hover:bg-terpira-accent/8"
              title={collapsed ? "Expand" : "Collapse"}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? "›" : "‹"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-terpira-border bg-white/70 p-2 text-terpira-text shadow-sm backdrop-blur dark:bg-slate-900/60 dark:text-white md:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav className={`mt-2 flex ${collapsed ? "flex-col items-center" : "flex-col items-start pl-3"} gap-3 w-full`}>
          {mainNav.map((item) => {
            const active = pathname === item.href;
            const Icon = getIcon(item.icon);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                title={item.title[locale]}
                data-tooltip={item.title[locale]}
                className={`flex items-center ${collapsed ? "justify-center w-full" : "justify-start w-full"} gap-3 transition-default hover:bg-terpira-accent/15 rounded-md px-2 py-2 ${
                  active ? "bg-terpira-accent/20 text-terpira-dark dark:bg-terpira-accent/30" : "text-terpira-text/70 dark:text-white/80"
                }`}
              >
                <div className="sidebar-icon flex-shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                {!collapsed && <span className="text-sm">{item.title[locale]}</span>}
              </Link>
            );
          })}
        </nav>

        <div className={`mt-6 w-full px-2 ${collapsed ? "hidden" : ""}`}>
          <div className="prod-panel text-center">
            <p className="text-xs text-terpira-text/70 dark:text-white/70">Explore</p>
              <div className="mt-2 flex flex-col gap-2">
              <Link href="/anleitungen" className="text-sm text-terpira-accent hover:underline">Leitfäden</Link>
              <Link href="/werkzeuge" className="text-sm text-terpira-accent hover:underline">Werkzeuge</Link>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
