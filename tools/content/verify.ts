/**
 * `bun run content:verify` compares every library and project with its registry and repository,
 * and opens every link. Add `--write` to save new versions, and names such as `libraries/zod`
 * to check only those.
 */
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { loadLibrary, type Entry } from "./load";
import {
  canCheck,
  eachOf,
  latestRelease,
  linkProblem,
  packageFacts,
  repositoryFacts,
  statusOf,
} from "./registry";

const root = join(import.meta.dirname, "..", "..");
const options = process.argv.slice(2);
const write = options.includes("--write");
const names = options.filter((option) => !option.startsWith("--"));
const today = new Date().toISOString().slice(0, 10);

/** Changes one-line fields and leaves the rest of the file as its author wrote it. */
function save(file: string, fields: Record<string, string>) {
  const path = join(root, file);
  let text = readFileSync(path, "utf8");
  for (const [name, value] of Object.entries(fields)) {
    const line = `${name}: ${value}`;
    const existing = new RegExp(`^${name}: .*$`, "m");
    text = existing.test(text)
      ? text.replace(existing, () => line)
      : text.replace(/^updated: .*$/m, (updated) => `${updated}\n${line}`);
  }
  writeFileSync(path, text);
}

async function check(entry: Entry): Promise<{ errors: string[]; news: string[] }> {
  const { record, file } = entry;
  const errors: string[] = [];
  const news: string[] = [];
  const repository = record.repositoryUrl?.includes("github.com")
    ? await repositoryFacts(record.repositoryUrl)
    : undefined;
  if (repository === null) errors.push("the repository does not exist");
  if (repository && repository.url.toLowerCase() !== record.repositoryUrl?.toLowerCase()) {
    errors.push(`the repository moved to ${repository.url}`);
  }

  let version: string | null = null;
  let released: string | null = null;
  let license = repository?.license ?? null;
  let deprecated: string | null = null;
  let checked = Boolean(repository);
  const [main] = record.packages;
  if (main && canCheck(main.manager)) {
    const facts = await packageFacts(main.manager, main.name);
    if (!facts) errors.push(`${main.manager} has no package called ${main.name}`);
    checked &&= facts !== null;
    version = facts?.version ?? null;
    released = facts?.released ?? null;
    deprecated = facts?.deprecated ?? null;
    license = facts?.license ?? license;
  } else if (repository) {
    const release = await latestRelease(repository.url);
    version = release?.version ?? null;
    released = release?.released ?? null;
  }
  if (deprecated) errors.push(`its authors marked it deprecated: ${deprecated}`);
  // Registries spell licenses in many ways, so only a clear difference is worth reading.
  const plain = (value: string) => value.toLowerCase().replace(/[^a-z0-9]|only|orlater/g, "");
  if (license && record.license && !plain(license).includes(plain(record.license))) {
    news.push(`license: we say ${record.license}, the source says ${license}`);
  }
  if (version && version !== record.version) news.push(`version: ${record.version} → ${version}`);
  const status = statusOf({
    archived: repository?.archived ?? false,
    deprecated,
    dates: [released, repository?.lastCommit ?? null],
  });
  if (checked && record.status && status !== record.status) {
    news.push(`status: ${record.status} → ${status}`);
  }

  if (write && checked && errors.length === 0) {
    save(file, {
      status,
      ...(version && { version: JSON.stringify(version) }),
      ...(released && { released }),
      verified: today,
    });
  }
  return { errors, news };
}

const library = loadLibrary(root);
const entries = [...library.entries.values()].filter(
  ({ record }) => names.length === 0 || names.includes(record.id),
);
const errors: string[] = [];
const news: string[] = [];

await eachOf(
  entries.filter(({ record }) => record.type === "libraries" || record.type === "projects"),
  6,
  async (entry) => {
    const found = await check(entry).catch((error: unknown) => ({
      errors: [],
      news: [`could not be checked: ${error instanceof Error ? error.message : String(error)}`],
    }));
    errors.push(...found.errors.map((text) => `${entry.record.id}: ${text}`));
    news.push(...found.news.map((text) => `${entry.record.id}: ${text}`));
  },
);

const links = new Map<string, string>();
for (const { record } of entries) {
  const { websiteUrl, documentationUrl, sourceUrl, references } = record;
  for (const url of [websiteUrl, documentationUrl, sourceUrl, ...references.map((r) => r.url)]) {
    if (url) links.set(url, record.id);
  }
}
await eachOf([...links], 12, async ([url, id]) => {
  const problem = await linkProblem(url);
  if (problem) errors.push(`${id}: ${url} ${problem}`);
});

const report = [
  "# Check against official sources",
  "",
  `Checked ${entries.length} entries and ${links.size} links on ${today}.`,
  "",
  `## Problems (${errors.length})`,
  "",
  ...errors.sort().map((line) => `- ${line}`),
  "",
  `## Changes since the last check (${news.length})`,
  "",
  ...news.sort().map((line) => `- ${line}`),
  "",
].join("\n");
console.log(report);
const summary = process.env["GITHUB_STEP_SUMMARY"];
if (summary) appendFileSync(summary, report);
if (errors.length > 0) process.exitCode = 1;
