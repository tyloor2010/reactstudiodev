import { RESOURCE_TYPES, type ResourceType } from "../../src/content/types";
import type { Entry, Library } from "./load";

/** The owner's minimum number of complete entries in each section. */
export const TARGETS: Record<ResourceType, number> = {
  projects: 200,
  libraries: 1000,
  tools: 150,
  knowledge: 300,
  snippets: 200,
};

const CODE_BLOCK = /```[\s\S]*?```/g;

/** What an entry still needs before it counts toward its target. Empty when it is complete. */
export function missingParts({ record, body }: Entry): string[] {
  const written = body.replace(CODE_BLOCK, "").trim().length;
  const hasCode = body.search(CODE_BLOCK) >= 0;
  const sources = Boolean(record.repositoryUrl && record.documentationUrl);

  const checks: Record<ResourceType, [boolean, string][]> = {
    libraries: [
      [record.subcategory !== null, "subcategory"],
      [record.purpose !== null, "purpose"],
      [record.solves.length >= 2, "two problems it solves"],
      [record.useCases.length >= 2, "two use cases"],
      [record.packages.length > 0 && record.installation.length > 0, "install command"],
      [sources, "repository and documentation"],
      [record.status !== null, "maintenance status"],
      [record.verified !== null, "check against the registry"],
      [hasCode, "code example"],
      [written >= 150, "explanation"],
    ],
    projects: [
      [record.subcategory !== null, "subcategory"],
      [record.purpose !== null, "description"],
      [record.useCases.length >= 2, "two use cases"],
      [record.features.length >= 3, "three features"],
      [record.requirements.length > 0, "requirements"],
      [record.languages.length > 0, "technology"],
      [sources, "repository and documentation"],
      [record.verified !== null, "check against the repository"],
      [hasCode || record.installation.length > 0, "steps to run it"],
    ],
    tools: [
      [record.features.length >= 3, "three features"],
      [record.useCases.length >= 2, "two use cases"],
      [record.documentationUrl !== null, "documentation"],
      [written >= 150, "explanation"],
    ],
    knowledge: [
      [record.useCases.length >= 2, "two use cases"],
      [record.references.length > 0, "reference"],
      [written >= 500, "explanation"],
    ],
    snippets: [
      [record.code !== null, "code"],
      [record.useCases.length > 0, "problem it solves"],
      [record.references.length > 0, "reference"],
      [written >= 150, "explanation"],
    ],
  };
  return checks[record.type].filter(([ok]) => !ok).map(([, name]) => name);
}

export interface SectionReport {
  published: number;
  /** Entries with every required part. Only these count toward the target. */
  complete: number;
  target: number;
  byCategory: Record<string, number>;
}

export interface ContentReport {
  sections: Record<ResourceType, SectionReport>;
  incomplete: { id: string; missing: string[] }[];
}

export function contentReport(library: Library): ContentReport {
  const incomplete: ContentReport["incomplete"] = [];
  const sections = Object.fromEntries(
    RESOURCE_TYPES.map((type) => [
      type,
      {
        published: 0,
        complete: 0,
        target: TARGETS[type],
        byCategory: {} as Record<string, number>,
      },
    ]),
  ) as Record<ResourceType, SectionReport>;

  for (const [id, entry] of library.entries) {
    const { type, category, subcategory } = entry.record;
    const section = sections[type];
    const place = subcategory ? `${category}/${subcategory}` : category;
    const missing = missingParts(entry);
    section.published += 1;
    section.byCategory[place] = (section.byCategory[place] ?? 0) + 1;
    if (missing.length === 0) section.complete += 1;
    else incomplete.push({ id, missing });
  }
  return { sections, incomplete };
}
