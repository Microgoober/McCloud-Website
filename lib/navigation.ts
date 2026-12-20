// lib/navigation.ts
import type { NavGroup, NavLink } from "@/lib/types";
import { games } from "@/data/games";
import { projects } from "@/data/projects";

/**
 * Sidebar navigation — rendered as labeled clusters.
 * The sidebar is the site's primary wayfinding element.
 *
 * Games and Projects links are derived from their data files so that
 * adding an entry there automatically adds a sidebar link.
 * The "Other" group is hardcoded — those pages aren't data-driven.
 */
export const sidebarGroups: NavGroup[] = [
  {
    label: "Games",
    links: [
      { label: "All Games", href: "/games" },
      ...games.map(
        (g): NavLink => ({ label: g.name, href: `/games/${g.slug}` }),
      ),
    ],
  },
  {
    label: "Projects",
    links: [
      { label: "All Projects", href: "/projects" },
      ...projects.map(
        (p): NavLink => ({ label: p.name, href: `/projects/${p.slug}` }),
      ),
    ],
  },
  {
    label: "Other",
    links: [
      { label: "All Other", href: "/other" },
      { label: "Resume", href: "/resume" },
    ],
  },
];

/** Header right-aligned buttons. */
export const headerLinks: NavLink[] = [{ label: "Home", href: "/" }];

/** Footer links — docs, resume, and legal. */
export const footerLinks: NavLink[] = [
  { label: "Documentation", href: "/docs" },
  { label: "Resume", href: "/resume" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
];

/** Global site constants. */
export const siteConfig = {
  name: "My Site",
} as const;