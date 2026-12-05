// lib/types.ts

/**
 * A single navigable link.
 * Used by the sidebar, footer, and header's right-aligned buttons.
 */
export interface NavLink {
  /** Visible text for the link. */
  label: string;
  /** Next.js route path, e.g. "/games" or "/projects/foo". */
  href: string;
  /**
   * Optional short description — useful for tooltips when the
   * sidebar is collapsed, or for footer/legal links later.
   */
  description?: string;
}

/**
 * A labeled cluster of links in the sidebar.
 * e.g. { label: "Games", links: [...] }
 */
export interface NavGroup {
  /** Cluster heading, e.g. "Games", "Projects". */
  label: string;
  /** Links belonging to this cluster. */
  links: NavLink[];
}