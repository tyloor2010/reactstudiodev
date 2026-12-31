/**
 * `bun tools/content/import-batch.ts <file>` turns a batch of written entries into content files.
 * The version, release date, license, repository, dependencies and status come from the package
 * registry and GitHub, never from the batch, and an entry that can't be confirmed is not written.
 *
 * Each entry looks like this, with " | " between the items of a list:
 *
 *   @@ libraries/zustand
 *   title: Zustand
 *   npm: zustand
 *   in: frontend-development/state-management
 *   summary: One sentence.
 *   purpose: What it does and why it exists.
 *   solves: First problem | Second problem
 *   uses: First use | Second use
 *   alt: jotai, valtio
 *   ---
 *   Explanation and examples in Markdown. Leave it empty to keep the text a page already has.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";

import { parse, stringify } from "yaml";

import type { Term } from "../../src/content/types";
import { eachOf, latestRelease, packageFacts, repositoryFacts, statusOf } from "./registry";

const root = join(import.meta.dirname, "..", "..");
const today = new Date().toISOString().slice(0, 10);
const MANAGERS = {
  npm: {
    folder: "javascript",
    languages: ["typescript", "javascript"],
    commands: { npm: "npm install", pnpm: "pnpm add", Yarn: "yarn add", Bun: "bun add" },
  },
  pip: {
    folder: "python",
    languages: ["python"],
    commands: { pip: "python -m pip install", uv: "uv add" },
  },
  cargo: { folder: "rust", languages: ["rust"], commands: { Cargo: "cargo add" } },
} as const;
const MAX_DEPENDENCIES = 12;

const LICENSE_NAMES: Record<string, string> = {
  "mit license": "MIT",
  "the mit license": "MIT",
  "apache 2.0": "Apache-2.0",
  "apache license 2.0": "Apache-2.0",
  "apache license, version 2.0": "Apache-2.0",
  "apache software license": "Apache-2.0",
  "apache 2.0 license": "Apache-2.0",
  apache: "Apache-2.0",
  "bsd license": "BSD-3-Clause",
  "bsd 3-clause license": "BSD-3-Clause",
  "bsd 3-clause": "BSD-3-Clause",
  "3-clause bsd license": "BSD-3-Clause",
  "gpl-3.0-only": "GPL-3.0",
  "gpl-3.0-or-later": "GPL-3.0",
  "gpl-2.0-only": "GPL-2.0",
  "gpl-2.0-or-later": "GPL-2.0",
  "agpl-3.0-only": "AGPL-3.0",
  "agpl-3.0-or-later": "AGPL-3.0",
};

type Fields = Record<string, string>;

const words = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
const items = (value: string | undefined) =>
  (value ?? "")
    .split(" | ")
    .map((item) => item.trim())
    .filter(Boolean);

function parseBatch(text: string) {
  return text
    .split(/^@@ /m)
    .slice(1)
    .map((block) => {
      const [head = "", ...rest] = block.split(/^---$/m);
      const [id = "", ...lines] = head.trim().split("\n");
      const fields: Fields = {};
      for (const line of lines) {
        const at = line.indexOf(": ");
        if (at < 0) throw new Error(`${id}: can't read the line "${line}"`);
        fields[line.slice(0, at)] = line.slice(at + 2).trim();
      }
      return { id: id.trim(), fields, body: rest.join("---").trim() };
    });
}

const licenses = JSON.parse(
  readFileSync(join(root, "content/taxonomy/licenses.json"), "utf8"),
) as Term[];
const existing = new Map(
  readdirSync(join(root, "content"), { recursive: true, encoding: "utf8" })
    .filter((name) => /^\w+\/.*\.md$/.test(name))
    .map((name) => [`${name.split("/")[0]}/${basename(name, ".md")}`, join("content", name)]),
);
const batch = parseBatch(readFileSync(process.argv[2] ?? "", "utf8"));
const known = new Set([...existing.keys(), ...batch.map(({ id }) => id)]);
const warnings: string[] = [];

function knownLicense(...candidates: (string | null | undefined)[]): string | null {
  for (const candidate of candidates) {
    if (!candidate) continue;
    const id = LICENSE_NAMES[candidate.toLowerCase()] ?? candidate;
    if (licenses.some((license) => license.id === id)) return id;
  }
  return null;
}

async function build({ id, fields, body }: ReturnType<typeof parseBatch>[number]): Promise<void> {
  const warn = (text: string): void => {
    warnings.push(`${id}: ${text}`);
  };
  const [type = "", slug = ""] = id.split("/");
  const [category = "", subcategory = ""] = (fields["in"] ?? "").split("/");
  const manager = (Object.keys(MANAGERS) as (keyof typeof MANAGERS)[]).find((key) => fields[key]);
  const name = manager ? (fields[manager] ?? "") : "";
  const facts = manager ? await packageFacts(manager, name.replace(/\[.*\]$/, "")) : null;
  if (manager && !facts) return warn(`not written, ${manager} has no package "${name}"`);

  const source = fields["repo"] ?? facts?.repositoryUrl;
  const repository = source ? await repositoryFacts(source) : null;
  if (!repository) return warn(`not written, no repository found at ${source ?? "the registry"}`);
  const release = facts ?? (await latestRelease(repository.url));
  const license = knownLicense(fields["license"], facts?.license, repository.license);
  if (!license) {
    return warn(`not written, unknown license "${facts?.license}" / "${repository.license}"`);
  }
  const status = statusOf({
    archived: repository.archived,
    deprecated: facts?.deprecated ?? null,
    dates: [release?.released ?? null, repository.lastCommit],
  });
  if (status !== "active") warn(`status is ${status}`);

  const link = (target: string) => (target.includes("/") ? target : `${type}/${target}`);
  const linked = (field: string) =>
    words(fields[field])
      .map(link)
      .filter((target) => known.has(target) || void warn(`left out ${field} ${target}`));
  const documentation =
    fields["docs"] ?? facts?.documentation ?? facts?.homepage ?? `${repository.url}#readme`;
  const website = fields["site"] ?? facts?.homepage;
  const defaults = manager ? MANAGERS[manager] : null;

  const before = existing.get(id);
  const [, oldFront = "", oldBody = ""] =
    /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(
      before ? readFileSync(join(root, before), "utf8") : "",
    ) ?? [];
  const old = (parse(oldFront) ?? {}) as { created?: string; related?: string[] };
  const front = {
    title: fields["title"],
    summary: fields["summary"],
    category,
    subcategory: subcategory || undefined,
    publication: "published",
    created: old.created ?? today,
    updated: today,
    featured: fields["featured"] === "true" || undefined,
    status,
    license,
    version: release?.version,
    released: release?.released ?? undefined,
    verified: today,
    supportedVersions: facts?.supports ?? undefined,
    repositoryUrl: repository.url,
    websiteUrl: website && !website.includes("github.com") ? website : undefined,
    documentationUrl: documentation.replace("http://", "https://"),
    purpose: fields["purpose"],
    solves: items(fields["solves"]),
    useCases: items(fields["uses"]),
    features: items(fields["features"]),
    architecture: fields["arch"],
    requirements: items(fields["needs"]),
    databases: words(fields["db"]),
    dockerImage: fields["image"],
    languages: fields["lang"] ? words(fields["lang"]) : defaults?.languages,
    technologies: words(fields["tech"]),
    tags: words(fields["tags"]),
    packages: manager ? [{ manager, name: name.replace(/\[.*\]$/, "") }] : undefined,
    installation: defaults
      ? Object.entries(defaults.commands).map(([label, command]) => ({
          label,
          command: `${command} ${name.includes("[") ? `"${name}"` : name}`,
        }))
      : items(fields["install"]).map((step) => {
          const [label = "", command = ""] = step.split(" :: ");
          return { label, command };
        }),
    dependencies: (facts?.dependencies ?? []).slice(0, MAX_DEPENDENCIES),
    platforms: words(fields["platforms"]),
    alternatives: linked("alt"),
    related: [...new Set([...(old.related ?? []), ...linked("rel")])],
  };
  const filled = Object.fromEntries(
    Object.entries(front).filter(
      ([, value]) => value !== undefined && !(Array.isArray(value) && value.length === 0),
    ),
  );

  const folder = type === "projects" ? category : (defaults?.folder ?? category);
  const file = before ?? join("content", type, folder, `${slug}.md`);
  // An entry without text of its own only updates the facts of an existing page.
  const text = body || oldBody.trim();
  const opening = text.startsWith("##") ? "" : "## How it works\n\n";
  mkdirSync(dirname(join(root, file)), { recursive: true });
  const yaml = stringify(filled, { lineWidth: 0, defaultStringType: "PLAIN" });
  writeFileSync(join(root, file), `---\n${yaml}---\n\n${opening}${text}\n`);
}

if (!existsSync(process.argv[2] ?? "")) throw new Error("Name the batch file to import");
await eachOf(batch, 6, build);
console.log(`Read ${batch.length} entries.\n${warnings.sort().join("\n")}`);
