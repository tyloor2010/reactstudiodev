import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import type { Plugin } from "vite";

import { loadLibrary, publicFiles, renderResource, type Library } from "./load";

const INDEX = "virtual:library-index";
const ITEMS = "virtual:library-items";
const ITEM = "virtual:library-item/";

function contentFiles(root: string): string[] {
  return readdirSync(join(root, "content"), { recursive: true, encoding: "utf8" })
    .filter((name) => /\.(md|json)$/.test(name))
    .map((name) => join(root, "content", name));
}

/** Turns the content folder into modules the pages import and JSON files other apps can read. */
export function contentPlugin(root: string): Plugin {
  let cached: { signature: string; library: Library } | undefined;

  const current = (): Library => {
    const signature = contentFiles(root)
      .map((file) => `${file}:${statSync(file).mtimeMs}`)
      .join("|");
    if (cached?.signature !== signature) cached = { signature, library: loadLibrary(root) };
    return cached.library;
  };

  return {
    name: "library-content",
    resolveId(id) {
      return id === INDEX || id === ITEMS || id.startsWith(ITEM) ? `\0${id}` : null;
    },
    async load(id) {
      if (!id.startsWith("\0virtual:library-")) return null;
      const name = id.slice(1);
      for (const file of contentFiles(root)) this.addWatchFile(file);
      if (name === INDEX) return `export default ${JSON.stringify(current().index)};`;
      if (name === ITEMS) {
        const lines = [...current().entries.keys()].map(
          (key) => `${JSON.stringify(key)}: () => import(${JSON.stringify(ITEM + key)})`,
        );
        return `export default {${lines.join(",\n")}};`;
      }
      const detail = await renderResource(current(), name.slice(ITEM.length));
      return `export default ${JSON.stringify(detail)};`;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = (request.url ?? "").split("?")[0]?.slice(1) ?? "";
        if (!path.startsWith("data/v1/") && !path.startsWith("downloads/snippets/")) return next();
        const file = publicFiles(current()).get(path);
        if (file === undefined) return next();
        response.setHeader(
          "content-type",
          path.endsWith(".json") ? "application/json; charset=utf-8" : "text/plain; charset=utf-8",
        );
        response.end(file);
      });
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      for (const [fileName, source] of publicFiles(current())) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };
}
