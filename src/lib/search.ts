import type { ResourceSummary, ResourceType, Term } from "@/content/types";

export interface SearchFilters {
  q: string;
  type: string;
  category: string;
  language: string;
  technology: string;
  license: string;
  difficulty: string;
  tag: string;
  sort: string;
}

export const NO_FILTERS: SearchFilters = {
  q: "",
  type: "",
  category: "",
  language: "",
  technology: "",
  license: "",
  difficulty: "",
  tag: "",
  sort: "",
};

/** Every word a visitor could type for a resource, by how much a match should count. */
export interface SearchText {
  title: string;
  labels: string;
  summary: string;
}

function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function scoreWord(word: string, text: SearchText): number {
  const title = normalize(text.title);
  if (title === word) return 100;
  if (title.startsWith(word)) return 60;
  if (title.split(/[^\p{L}\p{N}+#.]+/u).some((part) => part.startsWith(word))) return 45;
  if (title.includes(word)) return 25;
  if (normalize(text.labels).includes(word)) return 15;
  if (normalize(text.summary).includes(word)) return 6;
  return 0;
}

/** Zero unless every word is found somewhere in the resource. */
function scoreQuery(query: string, text: SearchText): number {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  let total = 0;
  for (const word of words) {
    const score = scoreWord(word, text);
    if (score === 0) return 0;
    total += score;
  }
  return total;
}

function matchesFilters(resource: ResourceSummary, filters: SearchFilters): boolean {
  return (
    (!filters.type || resource.type === filters.type) &&
    (!filters.category || resource.category === filters.category) &&
    (!filters.language || resource.languages.includes(filters.language)) &&
    (!filters.technology || resource.technologies.includes(filters.technology)) &&
    (!filters.license || resource.license === filters.license) &&
    (!filters.difficulty || resource.difficulty === filters.difficulty) &&
    (!filters.tag || resource.tags.includes(filters.tag))
  );
}

const byTitle = (a: ResourceSummary, b: ResourceSummary) => a.title.localeCompare(b.title, "en");

/**
 * Filters and orders resources. Without a chosen order, a search is ordered by
 * how well each resource matches, and a plain list by the date it was added.
 */
export function searchResources(
  resources: ResourceSummary[],
  filters: SearchFilters,
  textOf: (resource: ResourceSummary) => SearchText,
): ResourceSummary[] {
  const query = filters.q.trim();
  const found = resources
    .filter((resource) => matchesFilters(resource, filters))
    .map((resource) => ({ resource, score: query ? scoreQuery(query, textOf(resource)) : 0 }))
    .filter(({ score }) => !query || score > 0);

  const byRecent = (a: ResourceSummary, b: ResourceSummary) =>
    b.created.localeCompare(a.created) || byTitle(a, b);

  return found
    .sort((a, b) => {
      if (filters.sort === "az") return byTitle(a.resource, b.resource);
      if (filters.sort === "recent" || !query) return byRecent(a.resource, b.resource);
      return b.score - a.score || byTitle(a.resource, b.resource);
    })
    .map(({ resource }) => resource);
}

/** The terms at least one of these resources uses, in alphabetical order. */
export function termsInUse(
  resources: ResourceSummary[],
  valuesOf: (resource: ResourceSummary) => (string | null)[],
  terms: Term[],
): Term[] {
  const used = new Set(resources.flatMap(valuesOf));
  return terms
    .filter((term) => used.has(term.id))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export function countByType(resources: ResourceSummary[], type: ResourceType): number {
  return resources.filter((resource) => resource.type === type).length;
}
