import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

import { listPages, loadLibrary } from "./tools/content/load";
import { contentPlugin } from "./tools/content/plugin";

const root = import.meta.dirname;

// GitHub Pages supplies "/<repository>" for project sites and an empty value for custom domains.
const base = `${(process.env["BASE_PATH"] ?? "/reactstudiodev").replace(/\/+$/, "")}/`;
const basepath = base.replace(/\/$/, "") || "/";

export default defineConfig({
  base,
  plugins: [
    tanstackStart({
      router: { basepath },
      server: { entry: "server" },
      pages: listPages(loadLibrary(root)).map((path) => ({ path })),
      prerender: { enabled: true, autoStaticPathsDiscovery: false, failOnError: true },
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
    contentPlugin(root),
  ],
});
