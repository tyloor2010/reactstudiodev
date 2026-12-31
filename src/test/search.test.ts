import { describe, expect, it } from "vitest";

import type { ResourceSummary } from "@/content/types";
import { NO_FILTERS, searchResources } from "@/lib/search";

function resource(title: string, changes: Partial<ResourceSummary> = {}): ResourceSummary {
  const type = changes.type ?? "libraries";
  const slug = title.toLowerCase().replace(/\W+/g, "-");
  return {
    id: `${type}/${slug}`,
    type,
    slug,
    title,
    summary: "",
    category: "backend",
    subcategory: null,
    tags: [],
    languages: [],
    technologies: [],
    license: null,
    difficulty: null,
    featured: false,
    created: "2026-01-01",
    updated: "2026-01-01",
    ...changes,
  };
}

const textOf = (item: ResourceSummary) => ({
  title: item.title,
  labels: [...item.tags, ...item.languages].join(" "),
  summary: item.summary,
});

const search = (items: ResourceSummary[], filters: Partial<typeof NO_FILTERS>) =>
  searchResources(items, { ...NO_FILTERS, ...filters }, textOf).map((item) => item.title);

describe("search", () => {
  it("puts a match in the name before a match in the description", () => {
    const items = [
      resource("Atlas", { summary: "Works with React" }),
      resource("React Native"),
      resource("Unrelated"),
    ];
    expect(search(items, { q: "react" })).toEqual(["React Native", "Atlas"]);
  });

  it("needs every word to match", () => {
    const items = [resource("React Native", { tags: ["mobile"] }), resource("React Router")];
    expect(search(items, { q: "react mobile" })).toEqual(["React Native"]);
  });

  it.each([
    ["type", "tools"],
    ["category", "security"],
    ["topic", "scanning"],
    ["language", "python"],
    ["technology", "docker"],
    ["license", "MIT"],
    ["difficulty", "beginner"],
    ["tag", "http"],
  ])("filters by %s", (name, value) => {
    const wanted = resource("Wanted", {
      type: "tools",
      category: "security",
      subcategory: "scanning",
      languages: ["python"],
      technologies: ["docker"],
      license: "MIT",
      difficulty: "beginner",
      tags: ["http"],
    });
    expect(search([resource("Other"), wanted], { [name]: value })).toEqual(["Wanted"]);
  });

  it("sorts by recently added, and alphabetically on request", () => {
    const items = [
      resource("Beta", { created: "2026-03-01" }),
      resource("Alpha", { created: "2026-01-01" }),
      resource("Gamma", { created: "2026-06-01" }),
    ];
    expect(search(items, {})).toEqual(["Gamma", "Beta", "Alpha"]);
    expect(search(items, { sort: "az" })).toEqual(["Alpha", "Beta", "Gamma"]);
  });
});
