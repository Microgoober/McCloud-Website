// lib/navigation.ts
import type { NavGroup, NavLink } from "@/lib/types";
import { projects } from "@/data/projects";

/**
 * Sidebar navigation — rendered as labeled clusters.
 * The sidebar is the site's primary wayfinding element.
 *
 * The "Projects" group's links are derived from data/projects.ts so that
 * adding a project automatically adds a sidebar entry (and vice versa —
 * no risk of a project existing but being invisible in the nav).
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
      // One sidebar link per project, derived from the data layer.
      ...projects.map(
        (p): NavLink => ({ label: p.name, href: `/projects/${p.slug}` }),
      ),
    ],
  },
];

/**
 * Header right-aligned buttons.
 */
export const headerLinks: NavLink[] = [{ label: "Home", href: "/" }];

/**
 * Footer links — docs, resume, and legal.
 */
export const footerLinks: NavLink[] = [
  { label: "Documentation", href: "/docs" },
  { label: "Resume", href: "/resume" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
];

/**
 * Global site constants.
 */
export const siteConfig = {
  name: "My Site",
} as const;