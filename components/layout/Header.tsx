// components/layout/Header.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { headerLinks, siteConfig, sidebarGroups, footerLinks } from "@/lib/navigation";
import type { NavLink } from "@/lib/types";
import { usePageTitle } from "./PageTitleContext";

/** Flatten every NavLink in the app into one list for pathname lookup. */
const allLinks: NavLink[] = [
  ...headerLinks,
  ...sidebarGroups.flatMap((g) => g.links),
  ...footerLinks,
];

/** Resolve a page title from the pathname, if one matches a nav link. */
function titleFromPathname(pathname: string): string | null {
  // Exact match first.
  const exact = allLinks.find((l) => l.href === pathname);
  if (exact) return exact.label;

  // Then prefix match for nested/dynamic routes (e.g. /projects/foo).
  const prefix = allLinks
    .filter((l) => l.href !== "/" && pathname.startsWith(l.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return prefix?.label ?? null;
}

export function Header() {
  const pathname = usePathname();
  const { title } = usePageTitle();

  // Fallback chain: registered title → nav lookup → site name.
  const displayTitle = title ?? titleFromPathname(pathname) ?? siteConfig.name;

  return (
    <div className="flex h-14 items-center gap-4 px-4">
      {/* Left: site name + current page title */}
      <Link
        href="/"
        className="text-sm font-semibold tracking-tight text-neutral-900 hover:text-neutral-700"
      >
        {siteConfig.name}
      </Link>

      <span className="text-neutral-300" aria-hidden="true">
        /
      </span>

      <span className="truncate text-sm text-neutral-600" aria-live="polite">
        {displayTitle}
      </span>

      {/* Right: header nav buttons */}
      <nav className="ml-auto flex items-center gap-1" aria-label="Utility">
        {headerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}