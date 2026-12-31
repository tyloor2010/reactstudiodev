import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { contentReport } from "../../tools/content/completeness";
import { loadLibrary, publicFiles, renderResource } from "../../tools/content/load";

const project = join(import.meta.dirname, "..", "..");
let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "library-"));
  mkdirSync(join(root, "content", "knowledge"), { recursive: true });
  mkdirSync(join(root, "content", "libraries"), { recursive: true });
  cpSync(join(project, "content", "taxonomy"), join(root, "content", "taxonomy"), {
    recursive: true,
  });
  cpSync(join(project, "content", "site.json"), join(root, "content", "site.json"));
});

afterEach(() => rmSync(root, { recursive: true }));

function concept(slug: string, changes: Record<string, unknown> = {}) {
  const fields = {
    title: slug,
    summary: "A concept.",
    category: "networking",
    publication: "published",
    created: "2026-01-01",
    updated: "2026-01-01",
    difficulty: "beginner",
    ...changes,
  };
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  writeFileSync(
    join(root, "content", "knowledge", `${slug}.md`),
    `---\n${lines.join("\n")}\n---\nText.\n`,
  );
}

describe("the content in this repository", () => {
  it("has no mistakes", () => {
    expect(loadLibrary(project).resources.length).toBeGreaterThan(0);
  });
});

describe("content rules", () => {
  it("keeps drafts and archived entries off the site and out of the public data", () => {
    concept("shown", { related: ["knowledge/unfinished"] });
    concept("unfinished", { publication: "draft" });
    concept("removed", { publication: "archived" });
    const library = loadLibrary(root);
    expect(library.resources.map((item) => item.slug)).toEqual(["shown"]);
    expect([...publicFiles(library).keys()]).toEqual([
      "data/v1/index.json",
      "data/v1/manifest.json",
      "data/v1/knowledge/shown.json",
    ]);
  });

  it("rejects two entries with the same title", () => {
    concept("first", { title: "Cache" });
    concept("second", { title: "cache" });
    expect(() => loadLibrary(root)).toThrow("has the same title as content/knowledge/first.md");
  });

  it("rejects an address that isn't a web address", () => {
    concept("links", { references: [{ label: "Bad", url: "javascript:alert(1)" }] });
    expect(() => loadLibrary(root)).toThrow("must be a full http(s) address");
  });

  it("rejects a category that isn't in the list", () => {
    concept("odd", { category: "gardening" });
    expect(() => loadLibrary(root)).toThrow('unknown category "gardening"');
  });

  it("rejects a related resource that doesn't exist", () => {
    concept("lonely", { related: ["libraries/missing"] });
    expect(() => loadLibrary(root)).toThrow('"libraries/missing" does not exist');
  });
});

function packageEntry(file: string, name: string, changes: Record<string, unknown> = {}) {
  const fields = {
    title: name,
    summary: "A package.",
    category: "backend-development",
    publication: "published",
    created: "2026-01-01",
    updated: "2026-01-01",
    license: "MIT",
    repositoryUrl: "https://github.com/example/example",
    documentationUrl: "https://example.com",
    packages: [{ manager: "npm", name }],
    installation: [{ label: "npm", command: `npm install ${name}` }],
    ...changes,
  };
  const path = join(root, "content", "libraries", file);
  mkdirSync(dirname(path), { recursive: true });
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  writeFileSync(
    path,
    `---\n${lines.join("\n")}\n---\n\`\`\`ts\nrun();\n\`\`\`\n${"Words. ".repeat(30)}`,
  );
}

describe("libraries", () => {
  it("ignores subfolders in the address, and refuses two files with one name", () => {
    packageEntry("javascript/alpha.md", "alpha");
    expect([...loadLibrary(root).entries.keys()]).toEqual(["libraries/alpha"]);
    packageEntry("python/alpha.md", "other");
    expect(() => loadLibrary(root)).toThrow("both want the same address");
  });

  it("rejects the same package listed twice under different titles", () => {
    packageEntry("alpha.md", "alpha");
    packageEntry("copy.md", "alpha", { title: "Renamed" });
    expect(() => loadLibrary(root)).toThrow("has the same package as content/libraries/alpha.md");
  });

  it("counts only complete entries toward the target of 1,000", () => {
    packageEntry("card.md", "card");
    packageEntry("full.md", "full", {
      subcategory: "logging",
      purpose: "It logs.",
      solves: ["One", "Two"],
      useCases: ["One", "Two"],
      status: "active",
      verified: "2026-01-01",
    });
    const { sections, incomplete } = contentReport(loadLibrary(root));
    expect(sections.libraries).toMatchObject({ published: 2, complete: 1, target: 1000 });
    expect(incomplete.map(({ id }) => id)).toEqual(["libraries/card"]);
  });
});

describe("related resources", () => {
  it("shows a link from both sides, before similar resources", async () => {
    concept("a", { related: ["knowledge/c"], tags: ["http"] });
    concept("b", { tags: ["http"] });
    concept("c");
    const library = loadLibrary(root);
    const related = async (id: string) =>
      (await renderResource(library, id)).related.map((item) => item.slug);
    expect(await related("knowledge/a")).toEqual(["c", "b"]);
    expect(await related("knowledge/c")).toEqual(["a"]);
  });
});
