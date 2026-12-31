---
title: CodeMirror
summary: A code editor for web pages with highlighting, completion and search, made of small packages.
category: frontend-development
subcategory: rich-text-editors
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.0.2
released: 2025-06-19
verified: 2026-12-31
repositoryUrl: https://code.haverbeke.berlin/codemirror/basic-setup
documentationUrl: https://codemirror.net/docs/
purpose: CodeMirror puts an editor for code or other structured text in a page. It handles large files, works on touch screens and with screen readers, and loads only the languages you add.
solves:
  - A plain text area for editing code
  - A full desktop editor that is too heavy for a page
useCases:
  - Online playgrounds
  - Editing JSON, SQL or Markdown in an admin page
  - Showing differences between two versions
languages:
  - typescript
  - javascript
tags:
  - editor
  - code-editor
  - syntax-highlighting
packages:
  - manager: npm
    name: codemirror
installation:
  - label: npm
    command: npm install codemirror
  - label: pnpm
    command: pnpm add codemirror
  - label: Yarn
    command: yarn add codemirror
  - label: Bun
    command: bun add codemirror
dependencies:
  - "@codemirror/lint"
  - "@codemirror/view"
  - "@codemirror/state"
  - "@codemirror/search"
  - "@codemirror/commands"
  - "@codemirror/language"
  - "@codemirror/autocomplete"
platforms:
  - Browser
---

## How it works

The state is immutable, and every change is a transaction. Extensions add languages, key bindings, themes or behaviour, and are combined in a list. `basicSetup` is a list with line numbers, history, folding, search and completion. A `Compartment` marks a part of the setup that can be replaced later, such as the language.

## Example

```ts
import { json, jsonParseLinter } from "@codemirror/lang-json";
import { lintGutter, linter } from "@codemirror/lint";
import { EditorView, basicSetup } from "codemirror";

export function createJsonEditor(parent: HTMLElement, onValid: (value: unknown) => void) {
  return new EditorView({
    parent,
    doc: JSON.stringify({ name: "demo", retries: 3 }, null, 2),
    extensions: [
      basicSetup,
      json(),
      linter(jsonParseLinter()),
      lintGutter(),
      EditorView.updateListener.of((update) => {
        if (!update.docChanged) return;
        try {
          onValid(JSON.parse(update.state.doc.toString()));
        } catch {
          // The linter already marks the mistake.
        }
      }),
    ],
  });
}
```
