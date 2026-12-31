---
title: Quill
summary: A ready-to-use rich text editor with a toolbar, themes and a JSON document format.
category: frontend-development
subcategory: rich-text-editors
publication: published
created: 2026-12-31
updated: 2026-12-31
status: maintenance
license: BSD-3-Clause
version: 2.0.3
released: 2024-11-30
verified: 2026-12-31
repositoryUrl: https://github.com/slab/quill
websiteUrl: https://quilljs.com
documentationUrl: https://quilljs.com/docs/quickstart
purpose: Quill works after one call, with a toolbar included. Its content is a Delta, a compact JSON description of text and formatting that also describes changes.
solves:
  - Needing a complete editor without building a toolbar
  - Comparing or combining edits to a document
useCases:
  - Comment and description fields
  - Email composers
  - Forms in sites without a framework
languages:
  - typescript
  - javascript
tags:
  - editor
  - rich-text
packages:
  - manager: npm
    name: quill
installation:
  - label: npm
    command: npm install quill
  - label: pnpm
    command: pnpm add quill
  - label: Yarn
    command: yarn add quill
  - label: Bun
    command: bun add quill
dependencies:
  - lodash-es
  - parchment
  - quill-delta
  - eventemitter3
platforms:
  - Browser
alternatives:
  - libraries/tiptap
  - libraries/lexical
---

## How it works

A Delta is a list of inserts, each with optional formatting. The same format describes an edit, which makes history and collaboration possible. Modules such as the toolbar and clipboard are configured when the editor is created, and formats that aren't allowed are removed from pasted text.

## Example

```ts
import Quill from "quill";
import "quill/dist/quill.snow.css";

const quill = new Quill("#description", {
  theme: "snow",
  placeholder: "Describe the item",
  formats: ["bold", "italic", "link", "list"],
  modules: { toolbar: [["bold", "italic", "link"], [{ list: "bullet" }]] },
});

document.querySelector("form")?.addEventListener("submit", () => {
  const field = document.querySelector<HTMLInputElement>("input[name=description]");
  if (field) field.value = JSON.stringify(quill.getContents());
});
```
