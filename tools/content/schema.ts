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
  media: z.array(z.strictObject({ src: sitePath, alt: text })).default([]),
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
    version: version.optional(),
    installation,
    dependencies: z.array(text).default([]),
    platforms: z.array(text).default([]),
  }),
  libraries: z.strictObject({
    ...base,
    license: text,
    repositoryUrl: url,
    websiteUrl: url.optional(),
    documentationUrl: url,
    version: version.optional(),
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

const terms = z.array(z.strictObject({ id: text, name: text }));

export const taxonomySchemas = {
  categories: z.strictObject({
    projects: terms,
    libraries: terms,
    tools: terms,
    knowledge: terms,
    snippets: terms,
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
