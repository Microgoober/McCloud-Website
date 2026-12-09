// lib/navigation.ts
import type { NavGroup, NavLink } from "@/lib/types";

/**
 * Sidebar navigation — rendered as labeled clusters.
 * The sidebar is the site's primary wayfinding element.
 */
export const sidebarGroups: NavGroup[] = [
  {
    label: "Games",
    links: [
      { label: "All Games", href: "/games" },
      { label: "Tic-Tac-Toe", href: "/games/tic-tac-toe" },
      { label: "Recent", href: "/games/recent" },
      { label: "Favorites", href: "/games/favorites" },
    ],
  },
  {
    label: "Projects",
    links: [
      { label: "All Projects", href: "/projects" },
      { label: "Active", href: "/projects/active" },
      { label: "Archive", href: "/projects/archive" },
    ],
  },
];

/**
 * Header right-aligned buttons.
 * Kept separate from footer links — these are primary actions,
 * not documentation/legal.
 */
export const headerLinks: NavLink[] = [
  { label: "Home", href: "/" },
];

/**
 * Footer links — professional tone: docs, resume, and legal.
 * Grouped in one flat array for now; if the footer grows
 * multiple columns, promote this to NavGroup[].
 */
export const footerLinks: NavLink[] = [
  { label: "Documentation", href: "/docs" },
  { label: "Resume", href: "/resume" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
];

/**
 * Global site constants.
 * Single source of truth for the site name shown in the header.
 */
export const siteConfig = {
  name: "My Site",
} as const;