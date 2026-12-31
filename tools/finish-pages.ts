/** Last step of `bun run build:pages`: adapts the built files to how GitHub Pages serves them. */
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = join(import.meta.dirname, "..", "dist", "client");
const page = join(output, "404", "index.html");

// GitHub Pages sends 404.html for any missing address. The app's scripts would try to open that
// address as a page, so the error page keeps its links and styles and drops the scripts.
const html = readFileSync(page, "utf8")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, "");
writeFileSync(join(output, "404.html"), html);
rmSync(join(output, "404"), { recursive: true });

// Without this file GitHub Pages runs Jekyll, which skips some files.
writeFileSync(join(output, ".nojekyll"), "");
console.log(`Ready to publish: ${output}`);
