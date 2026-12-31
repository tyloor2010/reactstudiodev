// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { listPages, loadLibrary } from "./tools/content/load";
import { contentPlugin } from "./tools/content/plugin";

const root = import.meta.dirname;

// `bun run build:pages` sets this: plain files for GitHub Pages, with no server bundle.
const forGitHubPages = process.env["GITHUB_PAGES_BUILD"] === "1";
// "/" on a custom domain, "/<repository>/" on <owner>.github.io.
const base = `${(process.env["BASE_PATH"] ?? "").replace(/\/+$/, "")}/`;

export default defineConfig({
  plugins: [contentPlugin(root)],
  vite: { base },
  ...(forGitHubPages ? { nitro: false as const } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    pages: listPages(loadLibrary(root)).map((path) => ({ path })),
    prerender: { enabled: true, autoStaticPathsDiscovery: false, failOnError: true },
  },
});
