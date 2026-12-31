export const RESOURCE_TYPES = ["projects", "libraries", "tools", "knowledge", "snippets"] as const;
export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export interface Term {
  id: string;
  name: string;
}

/** The light record used by lists, search and related resources. */
export interface ResourceSummary {
  /** Unique across the library: "<type>/<slug>". */
  id: string;
  type: ResourceType;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  languages: string[];
  technologies: string[];
  license: string | null;
  difficulty: Difficulty | null;
  featured: boolean;
  created: string;
  updated: string;
}

export interface LabelledCommand {
  label: string;
  command: string;
}

export interface LabelledUrl {
  label: string;
  url: string;
}

export interface Download {
  label: string;
  /** Path inside the site, without a leading slash. */
  file: string;
}

/** Everything known about one resource, without its written documentation. */
export interface ResourceRecord extends ResourceSummary {
  status: "active" | "maintenance" | "archived" | null;
  version: string | null;
  supportedVersions: string | null;
  pricing: "free" | "freemium" | "paid" | null;
  pricingNote: string | null;
  repositoryUrl: string | null;
  websiteUrl: string | null;
  documentationUrl: string | null;
  sourceUrl: string | null;
  packages: { manager: string; name: string }[];
  installation: LabelledCommand[];
  dependencies: string[];
  platforms: string[];
  features: string[];
  references: LabelledUrl[];
  downloads: Download[];
  media: { src: string; alt: string }[];
  code: { filename: string; language: string; text: string } | null;
}

export interface ResourceDetail extends ResourceRecord {
  html: string;
  codeHtml: string | null;
  headings: { id: string; text: string }[];
  related: ResourceSummary[];
}

export interface SiteInfo {
  name: string;
  description: string;
  repositoryUrl: string | null;
}

export interface LibraryIndex {
  site: SiteInfo;
  categories: Record<ResourceType, Term[]>;
  languages: Term[];
  technologies: Term[];
  licenses: Term[];
  resources: ResourceSummary[];
}
