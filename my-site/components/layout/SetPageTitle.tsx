// components/layout/SetPageTitle.tsx
"use client";

import { useEffect } from "react";
import { usePageTitle } from "./PageTitleContext";

interface SetPageTitleProps {
  title: string;
}

/**
 * Drop this at the top of any page to register its title with the header.
 * Renders nothing.
 *
 *   export default function Page() {
 *     return (
 *       <>
 *         <SetPageTitle title="All Games" />
 *         ...
 *       </>
 *     );
 *   }
 */
export function SetPageTitle({ title }: SetPageTitleProps) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle(title);
    // Clear on unmount so a stale title never flashes on the next page.
    return () => setTitle(null);
  }, [title, setTitle]);

  return null;
}