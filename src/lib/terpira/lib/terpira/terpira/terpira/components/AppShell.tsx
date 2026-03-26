"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Footer } from "@/components/Footer";
import { FirebaseAuthProvider } from "@/components/FirebaseAuthProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sidebarCollapsed");
      if (saved !== null) setSidebarCollapsed(saved === "true");
    } catch (e) {
      /* ignore in SSR-safe manner */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("sidebarCollapsed", String(sidebarCollapsed));
    } catch (e) {
      /* ignore */
    }
  }, [sidebarCollapsed]);

  return (
    <div className="min-h-screen bg-terpira-background text-terpira-text dark:bg-[#071C18] dark:text-white site-hero">
      <a href="#main" className="skip-link sr-only focus:not-sr-only fixed left-4 top-4 z-50 rounded-md bg-terpira-accent/90 px-3 py-2 text-sm text-white">Zum Inhalt springen</a>
      <Header onOpenSidebar={() => setSidebarOpen(true)} onToggleSidebarCollapse={() => setSidebarCollapsed((s) => !s)} />
      <FirebaseAuthProvider>
        <div className="flex pt-16">
          <Sidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((s) => !s)}
          />
          <main id="main" className="flex-1 overflow-x-hidden overflow-y-auto p-6 lg:p-12">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
        </div>
        <Footer />
      </FirebaseAuthProvider>
    </div>
  );
}
