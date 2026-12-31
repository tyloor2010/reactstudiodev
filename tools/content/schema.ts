import { z } from "zod";

import { DIFFICULTIES, type ResourceType } from "../../src/content/types";

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https?$/, error: "must be a full http(s) address" });
const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, numbers and single hyphens");
const date = z.iso.date("use the form YYYY-MM-DD");
/** YAML reads `4.2` as a number, so versions accept both. */
const version = z.union([text, z.number().transform(String)]);
const sitePath = z.string().regex(/^[^/\\][^\\]*$/, "write the path without a leading slash");

const base = {
  title: text,
  summary: text.max(240, "keep the summary under 240 characters"),
  category: slug,
  subcategory: slug.optional(),
  publication: z.enum(["draft", "published", "archived"]),
  created: date,
  updated: date,
  featured: z.boolean().default(false),
  tags: z.array(slug).default([]),
  languages: z.array(slug).default([]),
  technologies: z.array(slug).default([]),
  related: z.array(text).default([]),
  references: z.array(z.strictObject({ label: text, url })).default([]),
  downloads: z.array(z.strictObject({ label: text, file: sitePath })).default([]),
  useCases: z.array(text).default([]),
  alternatives: z.array(text).default([]),
  media: z.array(z.strictObject({ src: sitePath, alt: text })).default([]),
};

/** What the official source said on the day the entry was checked. */
const release = {
  version: version.optional(),
  released: date.optional(),
  verified: date.optional(),
};

const installation = z.array(z.strictObject({ label: text, command: text })).default([]);

export const schemas = {
  projects: z.strictObject({
    ...base,
    status: z.enum(["active", "maintenance", "archived"]),
    license: text,
    repositoryUrl: url,
    websiteUrl: url.optional(),
    documentationUrl: url.optional(),
    ...release,
    purpose: text.optional(),
    features: z.array(text).default([]),
    architecture: text.optional(),
    requirements: z.array(text).default([]),
    databases: z.array(text).default([]),
    dockerImage: text.optional(),
    installation,
    dependencies: z.array(text).default([]),
    platforms: z.array(text).default([]),
  }),
  libraries: z.strictObject({
    ...base,
    status: z.enum(["active", "maintenance", "archived"]).optional(),
    purpose: text.optional(),
    solves: z.array(text).default([]),
    license: text,
    repositoryUrl: url,
    websiteUrl: url.optional(),
    documentationUrl: url,
    ...release,
    supportedVersions: text.optional(),
    packages: z.array(z.strictObject({ manager: text, name: text })).min(1),
    installation: installation.refine((list) => list.length > 0, "add at least one command"),
    dependencies: z.array(text).default([]),
    platforms: z.array(text).default([]),
  }),
  tools: z.strictObject({
    ...base,
    websiteUrl: url,
    documentationUrl: url.optional(),
    repositoryUrl: url.optional(),
    license: text.optional(),
    version: version.optional(),
    installation,
    platforms: z.array(text).min(1),
    features: z.array(text).min(1),
    pricing: z.enum(["free", "freemium", "paid"]),
    pricingNote: text.optional(),
  }),
  knowledge: z.strictObject({
    ...base,
    difficulty: z.enum(DIFFICULTIES),
  }),
  snippets: z.strictObject({
    ...base,
    difficulty: z.enum(DIFFICULTIES),
    filename: z.string().regex(/^[\w.-]+$/, "use letters, numbers, dots, hyphens or underscores"),
    license: text.optional(),
    sourceUrl: url.optional(),
    dependencies: z.array(text).default([]),
  }),
} satisfies Record<ResourceType, z.ZodType>;

const term = { id: text, name: text };
const terms = z.array(z.strictObject(term));
const categories = z.array(z.strictObject({ ...term, subcategories: terms.optional() }));

export const taxonomySchemas = {
  categories: z.strictObject({
    projects: categories,
    libraries: categories,
    tools: categories,
    knowledge: categories,
    snippets: categories,
  }),
  languages: terms,
  technologies: terms,
  licenses: terms,
};

export const siteSchema = z.strictObject({
  name: text,
  description: text,
  /** Leave empty to use the repository the site is deployed from. */
  repositoryUrl: z.union([url, z.literal("")]).default(""),
});
