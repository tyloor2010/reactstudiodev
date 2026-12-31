import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFileSync, readdirSync } from "node:fs";
import type { Plugin } from "vite";

function testPlugin(): Plugin {
  return {
    name: "t",
    resolveId(id) { if (id.startsWith("virtual:t")) return "\0" + id; return null; },
    load(id) {
      if (id === "\0virtual:t") return `export const n = ${readdirSync("src").length}; export const items = { a: () => import("virtual:t/a") };`;
      if (id === "\0virtual:t/a") return `export default ${JSON.stringify({ v: readFileSync("roadmap.md", "utf8").slice(0, 9) })};`;
      return null;
    },
    configureServer(s) { s.middlewares.use("/data/x.json", (_q, r) => { r.setHeader("content-type", "application/json"); r.end('{"ok":1}'); }); },
  };
}
const base = process.env["BASE_PATH"] ?? "/";
export default defineConfig({ plugins: [testPlugin()], nitro: false, vite: { base }, tanstackStart: { server: { entry: "server" }, pages: [{ path: "/" }], prerender: { enabled: true, autoStaticPathsDiscovery: false, failOnError: true } } });
