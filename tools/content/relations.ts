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
    (a.type === b.type && a.category === b.category ? 2 : 0) +
    (a.type === b.type && a.subcategory !== null && a.subcategory === b.subcategory ? 3 : 0)
  );
}

export interface Relations {
  pick(ids: string[]): ResourceSummary[];
  relatedTo(id: string): ResourceSummary[];
}

/**
 * Links written by hand come first, then resources that link back, then the
 * closest matches by tags, technologies, category and language.
 */
export function relationsOf(
  all: ResourceSummary[],
  manual: ReadonlyMap<string, string[]>,
): Relations {
  const byId = new Map(all.map((item) => [item.id, item]));
  const linkedFrom = new Map<string, string[]>();
  for (const [from, targets] of manual) {
    for (const target of targets) {
      linkedFrom.set(target, [...(linkedFrom.get(target) ?? []), from]);
    }
  }
  const known = new Map<string, ResourceSummary[]>();
  const pick = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);

  return {
    pick,
    relatedTo(id) {
      const resource = byId.get(id);
      if (!resource) return [];
      const before = known.get(id);
      if (before) return before;
      const ids = new Set([...(manual.get(id) ?? []), ...(linkedFrom.get(id) ?? [])]);
      // A single shared language is too weak to call two resources related.
      const similar = all
        .map((item) => ({ item, score: similarity(resource, item) }))
        .filter(({ item, score }) => item.id !== id && score >= 3)
        .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
      for (const { item } of similar) ids.add(item.id);
      ids.delete(id);
      const related = pick([...ids]).slice(0, MAX_RELATED);
      known.set(id, related);
      return related;
    },
  };
}
