"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { SITE } from "@/data/site";
import { ArrowRight } from "./icons";

export const TABS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type TabId = (typeof TABS)[number]["id"];

const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);

const TabContext = createContext<(tab: TabId) => void>(() => {});

/** A button that switches the home page to another tab. */
export function TabButton({ tab, className, children }: { tab: TabId; className?: string; children: React.ReactNode }) {
  const switchTab = useContext(TabContext);
  return (
    <button type="button" onClick={() => switchTab(tab)} className={className}>
      {children}
    </button>
  );
}

/**
 * Header, navigation, and tab panels for the home page.
 * The open tab follows the URL hash, so /#projects opens the Projects tab.
 */
export default function TabShell({ panels }: { panels: Record<TabId, React.ReactNode> }) {
  const [active, setActive] = useState<TabId>("home");

  const switchTab = useCallback((tab: TabId) => {
    setActive(tab);
    history.replaceState(null, "", tab === "home" ? window.location.pathname : `#${tab}`);
    if (window.innerWidth < 768) window.scrollTo({ top: 120, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      setActive(isTab(hash) ? hash : "home");
    };
    fromHash();
    // Coming back from a case study via "/#projects" keeps the old scroll position; start at the top instead.
    window.scrollTo(0, 0);
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <TabContext.Provider value={switchTab}>
      {/* 1. HEADER & NAVIGATION */}
      <header className="flex items-center justify-between border border-lightBorder rounded-2xl px-6 py-4 bg-darkCard/30 backdrop-blur-md z-30 mb-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            switchTab("home");
          }}
          className="flex items-center gap-2 group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/logo.svg" alt="Faiz Logo" className="w-8 h-8 group-hover:scale-105 transition-transform duration-300" />
          <span className="font-display font-bold text-lg tracking-wider text-textPrimary group-hover:text-purple-400 transition-colors duration-300">FAIZ</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-textSecondary uppercase tracking-wider">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTab(t.id)}
              className={`hover:text-textPrimary transition-colors normal-case ${active === t.id ? "active-nav-link" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-lightBorder hover:border-textPrimary/40 rounded-full px-5 py-2 text-xs sm:text-sm font-medium uppercase tracking-widest text-textPrimary hover:bg-white/5 transition-all duration-300"
        >
          <span>Let&apos;s Talk</span>
          <ArrowRight />
        </a>
      </header>

      {/* MOBILE TAB BAR */}
      <div className="flex md:hidden justify-center mb-6">
        <div className="flex items-center gap-4 border border-lightBorder rounded-full px-4 py-2 bg-darkCard/50 text-xs uppercase font-medium tracking-wider text-textSecondary overflow-x-auto max-w-full">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTab(t.id)}
              className={`px-2 normal-case ${active === t.id ? "text-textPrimary font-semibold" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB PANELS (all rendered on the server; only the active one is shown) */}
      <main className="flex-grow flex flex-col justify-center">
        {TABS.map((t) => (
          <div key={t.id} id={`tab-${t.id}`} className={`tab-content ${active === t.id ? "active" : ""}`}>
            {panels[t.id]}
          </div>
        ))}
      </main>
    </TabContext.Provider>
  );
}
