/**
 * `bun run content:examples [libraries/zod ...]` installs the real packages in a temporary folder
 * and type-checks the examples against them, so a function that doesn't exist is caught.
 * TypeScript examples go through tsc and Python examples through Pyright.
 */
import { execFileSync, type ExecFileSyncOptionsWithStringEncoding } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { builtinModules } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { loadLibrary } from "./load";

const names = process.argv.slice(2);
const work = process.env["EXAMPLES_DIR"] ?? join(tmpdir(), "reactstudio-examples");
const library = loadLibrary(join(import.meta.dirname, "..", ".."));
const CODE = /^```(tsx?|javascript|python)\n([\s\S]*?)^```/gm;

rmSync(join(work, "js"), { recursive: true, force: true });
rmSync(join(work, "py"), { recursive: true, force: true });
mkdirSync(join(work, "js"), { recursive: true });
mkdirSync(join(work, "py"), { recursive: true });

const modules = new Set<string>();
const distributions = new Set<string>();
const counts = { js: 0, py: 0 };
for (const { record, body } of library.entries.values()) {
  if (record.type !== "libraries" || (names.length > 0 && !names.includes(record.id))) continue;
  let number = 0;
  for (const [, language = "", code = ""] of body.matchAll(CODE)) {
    number += 1;
    if (language === "python") {
      const name = `${record.slug.replace(/-/g, "_")}_${number}`;
      writeFileSync(join(work, "py", `ex_${name}.py`), code);
      for (const item of record.packages) if (item.manager === "pip") distributions.add(item.name);
      // "# requires: a, b" on the first line names packages the example needs besides its own.
      const extra = /^# requires: (.*)$/m.exec(code)?.[1];
      for (const item of extra?.split(", ") ?? []) distributions.add(item);
      counts.py += 1;
    } else {
      const extension = language === "javascript" ? "js" : "tsx";
      writeFileSync(join(work, "js", `${record.slug}-${number}.${extension}`), code);
      for (const [, from = ""] of code.matchAll(/(?:from|import) "([^".][^"]*)"/g)) {
        const name = from.split("/", from.startsWith("@") ? 2 : 1).join("/");
        if (!from.startsWith("node:") && !builtinModules.includes(name)) modules.add(name);
      }
      counts.js += 1;
    }
  }
}

const options: ExecFileSyncOptionsWithStringEncoding = {
  cwd: work,
  stdio: ["ignore", "pipe", "pipe"],
  encoding: "utf8",
};
function report(command: string, args: string[]) {
  try {
    execFileSync(command, args, { ...options, maxBuffer: 64 * 1024 * 1024 });
  } catch (error) {
    const { stdout, stderr } = error as { stdout?: string; stderr?: string };
    console.log(stdout || stderr);
    process.exitCode = 1;
  }
}

if (counts.js > 0) {
  const file = join(work, "package.json");
  if (!existsSync(file)) writeFileSync(file, '{ "name": "examples", "private": true }');
  const add = (list: string[]) =>
    execFileSync("bun", ["add", "--ignore-scripts", ...list], options);
  add([
    ...["typescript@5", "@types/node", "@types/react", "@types/react-dom", "react", "react-dom"],
    ...modules,
  ]);
  const untyped = [...modules].filter((name) => {
    const data = JSON.parse(
      readFileSync(join(work, "node_modules", name, "package.json"), "utf8"),
    ) as { types?: string; typings?: string; exports?: unknown };
    if (existsSync(join(work, "node_modules", name, "index.d.ts"))) return false;
    return !data.types && !data.typings && !JSON.stringify(data.exports ?? "").includes("types");
  });
  for (const name of untyped) {
    const types = `@types/${name.replace("@", "").replace("/", "__")}`;
    try {
      add([types]);
    } catch {
      console.log(`${name} has no published types, so its examples are checked loosely`);
    }
  }
  writeFileSync(
    join(work, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: "ESNext",
        module: "ESNext",
        moduleResolution: "Bundler",
        moduleDetection: "force",
        jsx: "react-jsx",
        allowJs: true,
        experimentalDecorators: true,
        emitDecoratorMetadata: true,
        esModuleInterop: true,
        lib: ["ESNext", "DOM", "DOM.Iterable"],
        types: ["node"],
      },
      include: ["js"],
    }),
  );
  report("node_modules/.bin/tsc", ["-p", "."]);
}

if (counts.py > 0) {
  const python = join(work, "venv", "bin", "python");
  if (!existsSync(python)) execFileSync("python3", ["-m", "venv", "venv"], options);
  execFileSync(python, ["-m", "pip", "install", "--quiet", "pyright", ...distributions], {
    ...options,
    maxBuffer: 64 * 1024 * 1024,
  });
  report(python, ["-m", "pyright", "--pythonpath", python, "--level", "error", "py"]);
}
console.log(`Checked ${counts.js} TypeScript and ${counts.py} Python examples.`);
