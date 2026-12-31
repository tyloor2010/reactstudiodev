import index from "virtual:library-index";

import type { SearchText } from "@/lib/search";

import { RESOURCE_TYPES, type ResourceSummary, type ResourceType } from "./types";

export const library = index;

export const TYPE_INFO: Record<
  ResourceType,
  { plural: string; singular: string; title: string; description: string }
> = {
  projects: {
    plural: "Projects",
    singular: "Project",
    title: "Open-source projects",
    description:
      "Complete open-source software, with its license, setup steps and a guide to getting started.",
  },
  libraries: {
    plural: "Libraries",
    singular: "Library",
    title: "Libraries & packages",
    description:
      "Packages to build with, each with its install command, supported versions and a working example.",
  },
  tools: {
    plural: "Tools",
    singular: "Tool",
    title: "Developer tools",
    description:
      "Editors, testing, databases, deployment and more, with platforms and pricing side by side.",
  },
  knowledge: {
    plural: "Knowledge",
    singular: "Concept",
    title: "Knowledge base",
    description: "Programming and engineering concepts, defined in a sentence and then explained.",
  },
  snippets: {
    plural: "Snippets",
    singular: "Snippet",
    title: "Code snippets",
    description: "Short, complete pieces of code to copy or download, with notes on how they work.",
  },
};

export function isResourceType(value: string): value is ResourceType {
  return (RESOURCE_TYPES as readonly string[]).includes(value);
}

export function categoryName(type: ResourceType, id: string): string {
  return library.categories[type].find((category) => category.id === id)?.name ?? id;
}

export function termName(kind: "languages" | "technologies" | "licenses", id: string): string {
  return library[kind].find((term) => term.id === id)?.name ?? id;
}

/** Categories that already hold at least one published resource. */
export function usedCategories(type: ResourceType) {
  const used = new Set(library.resources.filter((r) => r.type === type).map((r) => r.category));
  return library.categories[type].filter((category) => used.has(category.id));
}

/** Prefixes a file in public/ with the address the site is served from. */
export function publicFile(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

/** The words search looks through, with IDs turned into the names visitors see. */
export function searchText(resource: ResourceSummary): SearchText {
  return {
    title: resource.title,
    summary: resource.summary,
    labels: [
      TYPE_INFO[resource.type].singular,
      TYPE_INFO[resource.type].plural,
      categoryName(resource.type, resource.category),
      ...resource.languages.map((id) => termName("languages", id)),
      ...resource.technologies.map((id) => termName("technologies", id)),
      ...resource.tags.flatMap((tag) => [tag, tag.replace(/-/g, " ")]),
      resource.license ?? "",
    ].join(" "),
  };
}
