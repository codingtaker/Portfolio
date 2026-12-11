// Domain types for the projects feature.

export type TechCategory =
  | "React"
  | "Next.js"
  | "Node.js"
  | "TypeScript"
  | "Python"
  | "Java"
  | "AI / ML"
  | "Database"
  | "Mobile"
  | "Cloud / DevOps"
  | "Web";

export type DomainCategory =
  | "Artificial Intelligence"
  | "Education"
  | "FinTech"
  | "Business"
  | "Productivity"
  | "SaaS"
  | "Healthcare"
  | "Data Engineering"
  | "Web / General";

export type ProjectType =
  | "Personal"
  | "Freelance"
  | "Open Source"
  | "Academic"
  | "Startup"
  | "Professional";

/** Raw shape returned by the GitHub REST API (subset we use). */
export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  pushed_at: string;
  created_at: string;
}

/** Textes anglais facultatifs ; sans eux, le site affiche le français. */
export interface ProjectEnText {
  title?: string;
  description?: string;
}

/** Normalized project used across the UI. */
export interface Project {
  id: number;
  name: string;
  title: string;
  description: string;
  repoUrl: string | null;
  liveUrl: string | null;
  /** Image d'aperçu 2:1 (capture fournie, sinon Open Graph GitHub). */
  previewUrl: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  createdAt: string;
  featured: boolean;
  /** Manual display order among featured projects (lower = shown first). */
  order: number;
  /** Jamais dans les vedettes (ex. le dépôt de ce site). */
  excludeFromFeatured?: boolean;
  /** Version anglaise du titre et de la description. */
  en?: ProjectEnText;
  tech: TechCategory[];
  domain: DomainCategory;
  type: ProjectType;
}

/** Valeurs proposées par les filtres de la grille. */
export interface ProjectFacets {
  tech: string[];
  domain: string[];
  type: string[];
}

/** Manual overrides keyed by repo name (see src/data/projects-overrides.ts). */
export interface ProjectOverride {
  title?: string;
  description?: string;
  featured?: boolean;
  /** Lower number = shown earlier. Set to 1 to pin a project first. */
  order?: number;
  domain?: DomainCategory;
  type?: ProjectType;
  liveUrl?: string;
  /** Capture d'écran dans public/, ex. "/assets/projects/ia-ideas.png". */
  previewUrl?: string;
  extraTech?: TechCategory[];
  hidden?: boolean;
  /** Garde le dépôt dans la liste des projets, mais jamais dans les vedettes. */
  excludeFromFeatured?: boolean;
  /** Version anglaise du titre et de la description. */
  en?: ProjectEnText;
}
