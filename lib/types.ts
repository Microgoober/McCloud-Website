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
  title: string;
  description: string;
  /** Path under /public, e.g. "/projects/bvb/BVB-Technical-Document.docx". */
  href: string;
  /** Short format label for the badge, e.g. "PDF", "DOCX". */
  format: string;
}

/** A source repository link for a project. */
export interface ProjectRepo {
  /** Display label, e.g. "GitLab", "GitHub". */
  label: string;
  url: string;
}

/** An external reference link (competition, docs, dataset, etc.) — not a repo. */
export interface ProjectLink {
  /** Display label, e.g. "Kaggle Competition", "scikit-learn Docs". */
  label: string;
  url: string;
}

/** A "pillar"/goal of the project, e.g. Budget it / Visualize it. */
export interface ProjectPillar {
  title: string;
  description: string;
}

/** Full detail record for a project page. */
export interface ProjectDetail {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  overview: string[];
  pillars: ProjectPillar[];
  /**
   * Optional poster image under /public. If omitted, no poster section
   * is rendered (e.g. projects whose centerpiece is a playable link
   * rather than a slide).
   */
  posterSrc?: string;
  posterAlt?: string;
  /**
   * Optional external "play / playable release" link shown as the
   * primary hero action (e.g. an itch.io page).
   */
  playUrl?: string;
  /** One or more source repositories. */
  repos: ProjectRepo[];
  /** Optional external references shown as a secondary links row. */
  links?: ProjectLink[];
  /** Downloadable documents. */
  docs: ProjectDoc[];
}

// lib/types.ts  (add the Games domain)

// ---------- Games domain ----------
/** Index/metadata record for a game — enough for a list and nav link. */
export interface GameSummary {
  /** URL slug; must match the route folder under app/games/[slug]. */
  slug: string;
  /** Display name shown in the sidebar and games index. */
  name: string;
  /** One-line description for the games index. */
  description: string;
}