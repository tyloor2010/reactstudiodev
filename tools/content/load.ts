import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { parse as parseYaml } from "yaml";
import type { z } from "zod";

import {
  RESOURCE_TYPES,
  type Category,
  type LibraryIndex,
  type ResourceDetail,
  type ResourceRecord,
  type ResourceSummary,
  type ResourceType,
} from "../../src/content/types";
import { contentReport } from "./completeness";
import { highlight, renderMarkdown } from "./markdown";
import { relationsOf, type Relations } from "./relations";
import { schemas, siteSchema, taxonomySchemas } from "./schema";

export interface Entry {
  /** The Markdown file, from the root of the repository. */
  file: string;
  record: ResourceRecord;
  body: string;
}

export interface Library {
  index: LibraryIndex;
  /** Every published resource, newest first. */
  resources: ResourceSummary[];
  entries: Map<string, Entry>;
  relations: Relations;
}

export class ContentError extends Error {
  constructor(readonly problems: string[]) {
    super(
      `The content folder has ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`,
    );
    this.name = "ContentError";
  }
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const FIRST_CODE_BLOCK = /```(\w*)[^\n]*\r?\n([\s\S]*?)\r?\n```\r?\n?/;

function describe(file: string, error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const field = issue.path.join(".");
    return `${file}: ${field ? `"${field}" ` : ""}${issue.message}`;
  });
}

function readJson<T>(root: string, file: string, schema: z.ZodType<T>, problems: string[]) {
  try {
    const result = schema.safeParse(JSON.parse(readFileSync(join(root, file), "utf8")));
    if (result.success) return result.data;
    problems.push(...describe(file, result.error));
  } catch (error) {
    problems.push(`${file}: ${error instanceof Error ? error.message : String(error)}`);
  }
  return null;
}

/** The repository GitHub Actions is deploying from, when there is one. */
function deployedRepository(): string | null {
  const server = process.env["GITHUB_SERVER_URL"];
  const repository = process.env["GITHUB_REPOSITORY"];
  return server && repository ? `${server}/${repository}` : null;
}

function toSummary(record: ResourceRecord): ResourceSummary {
  const { id, type, slug, title, summary, category, tags, languages, technologies } = record;
  const { subcategory, license, difficulty, featured, created, updated } = record;
  return {
    id,
    type,
    slug,
    title,
    summary,
    category,
    subcategory,
    tags,
    languages,
    technologies,
    license,
    difficulty,
    featured,
    created,
    updated,
  };
}

const HIGHLIGHTS = 18;

function summarize(
  resources: ResourceSummary[],
): Pick<LibraryIndex, "counts" | "used" | "highlights"> {
  const bySection = <T>(pick: (section: ResourceSummary[]) => T) =>
    Object.fromEntries(
      RESOURCE_TYPES.map((type) => [type, pick(resources.filter((r) => r.type === type))]),
    ) as Record<ResourceType, T>;
  const unique = (values: string[]) => [...new Set(values)];
  return {
    counts: bySection((section) => section.length),
    used: {
      categories: bySection((section) => unique(section.map((r) => r.category))),
      languages: unique(resources.flatMap((r) => r.languages)),
      technologies: unique(resources.flatMap((r) => r.technologies)),
    },
    highlights: bySection((section) =>
      [...section.filter((r) => r.featured), ...section.filter((r) => !r.featured)].slice(
        0,
        HIGHLIGHTS,
      ),
    ),
  };
}

/** Reads and checks the whole content folder. Throws one error that lists every problem. */
export function loadLibrary(root: string): Library {
  const problems: string[] = [];
  const site = readJson(root, "content/site.json", siteSchema, problems);
  const file = (name: keyof typeof taxonomySchemas) => `content/taxonomy/${name}.json`;
  const categories = readJson(root, file("categories"), taxonomySchemas.categories, problems);
  const languages = readJson(root, file("languages"), taxonomySchemas.languages, problems);
  const technologies = readJson(root, file("technologies"), taxonomySchemas.technologies, problems);
  const licenses = readJson(root, file("licenses"), taxonomySchemas.licenses, problems);
  if (!site || !categories || !languages || !technologies || !licenses) {
    throw new ContentError(problems);
  }

  const entries = new Map<string, Entry>();
  const manual = new Map<string, string[]>();
  const files = new Map<string, string>();
  const alternatives = new Map<string, string[]>();
  const taken = new Map<string, string>();

  const claim = (key: string, file: string, what: string) => {
    const other = taken.get(key);
    if (other) problems.push(`${file}: has the same ${what} as ${other}`);
    else taken.set(key, file);
  };

  const readEntry = (type: ResourceType, name: string) => {
    const file = `content/${type}/${name}`;
    const slug = basename(name, ".md");
    if (!SLUG.test(slug)) {
      problems.push(`${file}: name the file with lowercase letters, numbers and hyphens`);
      return;
    }
    const match = FRONTMATTER.exec(readFileSync(join(root, file), "utf8"));
    if (!match) {
      problems.push(`${file}: start the file with a block of fields between two --- lines`);
      return;
    }
    let raw: unknown;
    try {
      raw = parseYaml(match[1] ?? "");
    } catch (error) {
      problems.push(`${file}: ${error instanceof Error ? error.message : String(error)}`);
      return;
    }
    const result = schemas[type].safeParse(raw);
    if (!result.success) {
      problems.push(...describe(file, result.error));
      return;
    }

    const id = `${type}/${slug}`;
    const twin = files.get(id);
    if (twin) {
      problems.push(`${file}: has the same file name as ${twin}, so both want the same address`);
      return;
    }
    files.set(id, file);
    const { publication, related, filename, ...fields } = {
      filename: null as string | null,
      ...result.data,
    };

    const check = (kind: string, known: { id: string }[], values: string[], listFile: string) => {
      for (const value of values) {
        if (!known.some((term) => term.id === value)) {
          problems.push(
            `${file}: unknown ${kind} "${value}". Add it to content/taxonomy/${listFile}.json or fix the spelling`,
          );
        }
      }
    };
    check("category", categories[type], [fields.category], "categories");
    if (fields.subcategory) {
      const parent: Category | undefined = categories[type].find((c) => c.id === fields.category);
      check("subcategory", parent?.subcategories ?? [], [fields.subcategory], "categories");
    }
    check("language", languages, fields.languages, "languages");
    check("technology", technologies, fields.technologies, "technologies");
    if ("license" in fields && fields.license) {
      check("license", licenses, [fields.license], "licenses");
    }
    if (fields.updated < fields.created) {
      problems.push(`${file}: "updated" is earlier than "created"`);
    }
    for (const path of [
      ...fields.downloads.map((d) => d.file),
      ...fields.media.map((m) => m.src),
    ]) {
      if (!existsSync(join(root, "public", path))) {
        problems.push(`${file}: public/${path} does not exist`);
      }
    }
    claim(`${type} title ${fields.title.toLowerCase()}`, file, "title");
    if ("repositoryUrl" in fields && fields.repositoryUrl) {
      const repository = fields.repositoryUrl.toLowerCase().replace(/(\.git)?\/*$/, "");
      // Several packages can come from one repository, but a project is the repository itself.
      if (type !== "libraries") claim(`${type} repository ${repository}`, file, "repository");
    }
    if ("packages" in fields) {
      for (const { manager, name } of fields.packages) {
        claim(`package ${manager} ${name.toLowerCase()}`, file, "package");
      }
    }

    let body = (match[2] ?? "").trim();
    let code: ResourceRecord["code"] = null;
    if (filename) {
      claim(`filename ${filename.toLowerCase()}`, file, "filename");
      const block = FIRST_CODE_BLOCK.exec(body);
      if (block) {
        code = { filename, language: block[1] || "text", text: block[2] ?? "" };
        body = body.replace(block[0], "").trim();
      } else {
        problems.push(`${file}: put the snippet in a \`\`\` code block`);
      }
    }

    manual.set(id, related);
    alternatives.set(id, fields.alternatives);
    if (publication !== "published") return;
    entries.set(id, {
      file,
      body,
      record: {
        status: null,
        subcategory: null,
        version: null,
        released: null,
        verified: null,
        purpose: null,
        solves: [],
        architecture: null,
        requirements: [],
        databases: [],
        dockerImage: null,
        supportedVersions: null,
        pricing: null,
        pricingNote: null,
        repositoryUrl: null,
        websiteUrl: null,
        documentationUrl: null,
        sourceUrl: null,
        license: null,
        difficulty: null,
        packages: [],
        installation: [],
        dependencies: [],
        platforms: [],
        features: [],
        ...(Object.fromEntries(
          Object.entries(fields).filter(([, value]) => value !== undefined),
        ) as typeof fields as Partial<ResourceRecord> & typeof fields),
        id,
        type,
        slug,
        code,
      } as ResourceRecord,
    });
  };

  for (const type of RESOURCE_TYPES) {
    const folder = join(root, "content", type);
    if (!existsSync(folder)) continue;
    // Subfolders only keep the files tidy. They don't change a page's address.
    for (const name of readdirSync(folder, { recursive: true, encoding: "utf8" }).sort()) {
      if (name.endsWith(".md")) readEntry(type, name);
    }
  }

  for (const [links, what] of [
    [manual, "related"],
    [alternatives, "alternative"],
  ] as const) {
    for (const [id, targets] of links) {
      for (const target of targets) {
        if (!files.has(target)) {
          problems.push(`${files.get(id)}: ${what} resource "${target}" does not exist`);
        }
      }
    }
  }
  if (problems.length > 0) throw new ContentError(problems);

  // Drafts and archived files stay out of the site, and so do links from them.
  for (const id of manual.keys()) if (!entries.has(id)) manual.delete(id);

  const resources = [...entries.values()]
    .map((entry) => toSummary(entry.record))
    .sort((a, b) => b.created.localeCompare(a.created) || a.title.localeCompare(b.title));

  return {
    entries,
    resources,
    relations: relationsOf(resources, manual),
    index: {
      site: {
        name: site.name,
        description: site.description,
        repositoryUrl: site.repositoryUrl || deployedRepository(),
      },
      categories,
      languages,
      technologies,
      licenses,
      ...summarize(resources),
    },
  };
}

export async function renderResource(library: Library, id: string): Promise<ResourceDetail> {
  const entry = library.entries.get(id);
  if (!entry) throw new Error(`No published resource "${id}"`);
  const { record, body } = entry;
  return {
    ...record,
    ...(await renderMarkdown(body)),
    codeHtml: record.code ? await highlight(record.code.text, record.code.language) : null,
    alternatives: library.relations.pick(record.alternatives),
    related: library.relations.relatedTo(id),
  };
}

/** Every address the static site has a page for. */
export function listPages(library: Library): string[] {
  return [
    "/",
    "/search",
    "/404",
    ...RESOURCE_TYPES.map((type) => `/${type}`),
    ...[...library.entries.keys()].map((id) => `/${id}`),
  ];
}

/** Plain files published beside the pages, for other apps to read. */
export function publicFiles(library: Library): Map<string, string> {
  const files = new Map<string, string>();
  const { site, categories, languages, technologies, licenses } = library.index;
  files.set(
    "data/v1/index.json",
    JSON.stringify({
      site,
      categories,
      languages,
      technologies,
      licenses,
      resources: library.resources,
    }),
  );
  files.set("data/v1/manifest.json", JSON.stringify(contentReport(library)));
  for (const [id, { record, body }] of library.entries) {
    const related = library.relations.relatedTo(id);
    files.set(
      `data/v1/${id}.json`,
      JSON.stringify({ ...record, body, related: related.map((item) => item.id) }),
    );
    if (record.code)
      files.set(`downloads/snippets/${record.code.filename}`, `${record.code.text}\n`);
  }
  return files;
}
