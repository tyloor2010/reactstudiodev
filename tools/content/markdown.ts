import { Marked, type Tokens } from "marked";
import { createHighlighter, type Highlighter } from "shiki";

const LANGUAGES = [
  "bash",
  "c",
  "cpp",
  "css",
  "dart",
  "docker",
  "go",
  "html",
  "java",
  "javascript",
  "json",
  "jsx",
  "kotlin",
  "php",
  "python",
  "ruby",
  "rust",
  "sql",
  "swift",
  "tsx",
  "typescript",
  "yaml",
];

let highlighter: Promise<Highlighter> | undefined;

export async function highlight(code: string, language: string): Promise<string> {
  highlighter ??= createHighlighter({ themes: ["github-light"], langs: LANGUAGES });
  const shiki = await highlighter;
  const known = shiki.getLoadedLanguages().includes(language);
  return shiki.codeToHtml(code, { lang: known ? language : "text", theme: "github-light" });
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}

function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

export async function renderMarkdown(source: string) {
  const headings: { id: string; text: string }[] = [];
  const highlighted = new Map<Tokens.Code, string>();
  const marked = new Marked({
    async: true,
    walkTokens: async (token) => {
      if (token.type !== "code") return;
      const code = token as Tokens.Code;
      highlighted.set(code, await highlight(code.text, code.lang ?? "text"));
    },
    renderer: {
      code(token) {
        return `<div class="code-block"><button type="button" data-copy>Copy</button>${highlighted.get(token) ?? ""}</div>`;
      },
      heading(token) {
        const inner = this.parser.parseInline(token.tokens);
        const text = inner.replace(/<[^>]+>/g, "");
        const id = headingId(text);
        if (token.depth === 2) headings.push({ id, text });
        return `<h${token.depth} id="${id}">${inner}</h${token.depth}>`;
      },
      link(token) {
        const external = /^https?:/.test(token.href);
        const attributes = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapeHtml(token.href)}"${attributes}>${this.parser.parseInline(token.tokens)}</a>`;
      },
    },
  });
  return { html: await marked.parse(source), headings };
}
