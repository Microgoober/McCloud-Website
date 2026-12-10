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

// ---------- Resume domain ----------

export interface ResumeContact {
  location: string;
  phone: string;
  email: string;
}

export interface ResumeProfile {
  /** Opening summary paragraph. */
  summary: string;
}

export interface ResumeExperience {
  role: string;
  company: string;
  location: string;
  /** Human-readable date range, e.g. "April 2025 – July 2026". */
  dates: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  location: string;
  dates: string;
  /** Optional, e.g. "GPA: 3.5". */
  note?: string;
}

export interface ResumeProject {
  name: string;
  subtitle: string;
  description: string;
}

export interface ResumeDownload {
  label: string;
  /** Path under /public, e.g. "/Silas-McCloud-Resume.pdf". */
  href: string;
  /** File type for icon/aria, e.g. "PDF" or "DOCX". */
  format: string;
}

export interface ResumeData {
  name: string;
  contact: ResumeContact;
  profile: ResumeProfile;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  projects: ResumeProject[];
  programming: string[];
  tools: string[];
  coreSkills: string[];
  downloads: ResumeDownload[];
}

// ---------- Projects domain ----------

/** A downloadable artifact belonging to a project. */
export interface ProjectDoc {
  /** Human-readable title shown on the card. */
  title: string;
  /** Short one-line description of what the file contains. */
  description: string;
  /** Path under /public, e.g. "/projects/bvb/BVB-Technical-Document.docx". */
  href: string;
  /** Short format label for the badge, e.g. "PDF", "DOCX", "XLSX", "PNG". */
  format: string;
}

/** A "pillar"/goal of the project, e.g. Budget it / Visualize it. */
export interface ProjectPillar {
  title: string;
  description: string;
}

/** Full detail record for a project page. */
export interface ProjectDetail {
  /** URL slug, must match the folder name under app/projects/[slug]. */
  slug: string;
  name: string;
  /** One-line tagline. */
  tagline: string;
  /** Short status, e.g. "Completed — May 2024". */
  status: string;
  /** Longer overview paragraph(s). */
  overview: string[];
  /** The three pillars shown as a row. */
  pillars: ProjectPillar[];
  /** Path to the poster image under /public. */
  posterSrc: string;
  /** Alt text for the poster image. */
  posterAlt: string;
  /** Link to the source repository. */
  repoUrl: string;
  /** Downloadable documents. */
  docs: ProjectDoc[];
}