import type { ResourceSummary } from "../../src/content/types";

export const MAX_RELATED = 6;

function shared(a: string[], b: string[]): number {
  return a.filter((value) => b.includes(value)).length;
}

function similarity(a: ResourceSummary, b: ResourceSummary): number {
  return (
    shared(a.tags, b.tags) * 3 +
    shared(a.technologies, b.technologies) * 2 +
    shared(a.languages, b.languages) +
    (a.type === b.type && a.category === b.category ? 2 : 0)
  );
}

/**
 * Links written by hand come first, then resources that link back, then the
 * closest matches by tags, technologies, category and language.
 */
export function relatedTo(
  resource: ResourceSummary,
  all: ResourceSummary[],
  manual: ReadonlyMap<string, string[]>,
): ResourceSummary[] {
  const byId = new Map(all.map((item) => [item.id, item]));
  const ids = new Set(manual.get(resource.id) ?? []);
  for (const [from, targets] of manual) {
    if (targets.includes(resource.id)) ids.add(from);
  }
  // A single shared language is too weak to call two resources related.
  const similar = all
    .map((item) => ({ item, score: similarity(resource, item) }))
    .filter(({ item, score }) => item.id !== resource.id && score >= 3)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  for (const { item } of similar) ids.add(item.id);
  ids.delete(resource.id);
  return [...ids].flatMap((id) => byId.get(id) ?? []).slice(0, MAX_RELATED);
}
