export type Category =
  | "Infrastructure"
  | "Cloud"
  | "Cybersecurity"
  | "Networking"
  | "IT Automation"
  | "AI Applications"
  | "Business Management Systems"
  | "Web Applications"
  | "DevOps"
  | "Research and Learning"
  | "Other Engineering Projects";

export const CATEGORIES: Category[] = [
  "Infrastructure",
  "Cloud",
  "Cybersecurity",
  "Networking",
  "IT Automation",
  "AI Applications",
  "Business Management Systems",
  "Web Applications",
  "DevOps",
  "Research and Learning",
  "Other Engineering Projects",
];

export type Status = "Production" | "Complete" | "Active" | "In development" | "Planning" | "Archived";

export type Role =
  | "IT Manager"
  | "IT Infrastructure Engineer"
  | "Senior System Administrator"
  | "Cloud Engineer"
  | "Cybersecurity Engineer"
  | "IT Consultant"
  | "IT Operations Manager";

export const ROLES: Role[] = [
  "IT Manager",
  "IT Infrastructure Engineer",
  "Senior System Administrator",
  "Cloud Engineer",
  "Cybersecurity Engineer",
  "IT Consultant",
  "IT Operations Manager",
];

/** Raw repository metadata written by scripts/sync-repos.mjs */
export interface RepoMeta {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  languages: Record<string, number>;
  topics: string[];
  stars: number;
  forks: number;
  fork: boolean;
  archived: boolean;
  empty: boolean;
  hasReadme: boolean;
  license: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

export interface RepoSnapshot {
  user: string;
  generatedAt: string | null;
  source: "github-api" | "snapshot" | "live" | "empty";
  repos: RepoMeta[];
}

export interface ArchLayer {
  name: string;
  nodes: { label: string; note?: string }[];
}

export interface CaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  architecture: ArchLayer[];
  features: string[];
  implementation: string[];
  security: string[];
  challenges: { challenge: string; solution: string }[];
  /** Only outcomes that can be verified. Empty is fine. */
  results: string[];
  future: string[];
  documentation?: string;
}

/** One entry in the catalog. Either backed by a public repo or a write-up only. */
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: Category;
  status: Status;
  featured: boolean;
  /** Higher sorts first under "Relevance". */
  weight: number;
  roles: Role[];
  tech: string[];
  repo?: string;
  demo?: string;
  /** "public" has a public repo; "private" is a write-up of work whose code is not public. */
  visibility: "public" | "private";
  credit?: string;
  createdAt?: string;
  updatedAt?: string;
  stars?: number;
  hasDocs?: boolean;
  caseStudy?: CaseStudy;
}
