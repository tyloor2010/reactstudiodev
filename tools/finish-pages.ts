/** Last step of `bun run build:pages`: adapts the built files to how GitHub Pages serves them. */
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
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

// GitHub Pages refuses sites over 1 GB, so stop well before that with a clear message.
const MB = 1024 * 1024;
const MAX_SITE = 800 * MB;
const MAX_FILE = 25 * MB;
const files = readdirSync(output, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name))
  .map((path) => ({ path, size: statSync(path).size }));
const total = files.reduce((sum, { size }) => sum + size, 0);
const large = files.filter(({ size }) => size > MAX_FILE);
if (large.length > 0 || total > MAX_SITE) {
  for (const { path, size } of large) console.error(`${path} is ${Math.round(size / MB)} MB`);
  throw new Error(
    "The site is too large for GitHub Pages. Link to the official download instead of storing the file here.",
  );
}

console.log(
  `${files.length} files, ${(total / MB).toFixed(1)} MB of the ${MAX_SITE / MB} MB allowed`,
);
console.log(`Ready to publish: ${output}`);
