// components/layout/PageTitleContext.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface PageTitleContextValue {
  /** The title currently registered by the active page, or null. */
  title: string | null;
  /** Called by pages (via <SetPageTitle>) to register their title. */
  setTitle: (title: string | null) => void;
}

const PageTitleContext = createContext<PageTitleContextValue | null>(null);

export function PageTitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitleState] = useState<string | null>(null);

  // Stable setter so consumers don't re-render on every provider render.
  const setTitle = useCallback((next: string | null) => {
    setTitleState(next);
  }, []);

  const value = useMemo(() => ({ title, setTitle }), [title, setTitle]);

  return (
    <PageTitleContext.Provider value={value}>
      {children}
    </PageTitleContext.Provider>
  );
}

/** Read the current page title. Must be inside <PageTitleProvider>. */
export function usePageTitle(): PageTitleContextValue {
  const ctx = useContext(PageTitleContext);
  if (!ctx) {
    throw new Error("usePageTitle must be used within a <PageTitleProvider>");
  }
  return ctx;
}