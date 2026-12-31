/** `bun run content:report`: counts what is finished and lists what is missing. */
import { appendFileSync } from "node:fs";
import { join } from "node:path";

import { RESOURCE_TYPES } from "../../src/content/types";
import { contentReport } from "./completeness";
import { loadLibrary } from "./load";

// loadLibrary stops here when an entry is invalid, duplicated or points at something missing.
const { sections, incomplete } = contentReport(loadLibrary(join(import.meta.dirname, "..", "..")));

const lines = [
  "# Content report",
  "",
  "| Section | Published | Complete | Target | Remaining |",
  "| --- | --- | --- | --- | --- |",
  ...RESOURCE_TYPES.map((type) => {
    const { published, complete, target } = sections[type];
    return `| ${type} | ${published} | ${complete} | ${target} | ${Math.max(0, target - complete)} |`;
  }),
  "",
  "Only complete entries count toward a target. The content check found no duplicates, unknown categories or broken links between entries.",
  "",
  "## Entries by category",
  "",
  ...RESOURCE_TYPES.flatMap((type) =>
    Object.entries(sections[type].byCategory)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([category, count]) => `- ${type}/${category}: ${count}`),
  ),
  "",
  `## Entries missing something (${incomplete.length})`,
  "",
  ...incomplete.map(({ id, missing }) => `- ${id}: ${missing.join(", ")}`),
];

const report = `${lines.join("\n")}\n`;
console.log(report);
const summary = process.env["GITHUB_STEP_SUMMARY"];
if (summary) appendFileSync(summary, report);
