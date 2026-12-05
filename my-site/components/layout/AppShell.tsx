// components/layout/AppShell.tsx
"use client";

import type { ReactNode } from "react";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";

/**
 * Four-region page shell:
 *
 *   ┌─────────────────────────────────────┐
 *   │ Header (full width)                 │
 *   ├──────┬──────────────────────────────┤
 *   │ Side │                              │
 *   │ bar  │  Main content                │
 *   │(over)│                              │
 *   ├──────┴──────────────────────────────┤
 *   │ Footer (full width)                 │
 *   └─────────────────────────────────────┘
 *
 * The sidebar is OVERLAY-positioned: it reserves only its collapsed
 * width in the layout and floats over main content when expanded.
 */
interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900">
      {/* ---------- Region 1: Header ---------- */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white">
        <Header />
      </header>

      {/* ---------- Region 2 + 3: Sidebar + Main ---------- */}
      <div className="relative flex flex-1">
        {/* Sidebar — fixed/overlay. Reserves collapsed width only. */}
        <Sidebar />

        {/* Spacer that reserves the collapsed sidebar width in flow. */}
        <div className="w-14 shrink-0" aria-hidden="true" />

        {/* Main content pane */}
        <main className="min-w-0 flex-1 px-6 py-8">{children}</main>
      </div>

      {/* ---------- Region 4: Footer ---------- */}
      <footer className="w-full border-t border-neutral-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
}