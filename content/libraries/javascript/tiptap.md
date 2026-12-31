---
title: Tiptap
summary: A headless rich text editor built on ProseMirror, where every feature is an extension.
category: frontend-development
subcategory: rich-text-editors
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.35.3
released: 2026-12-18
verified: 2026-12-31
supportedVersions: react ^17.0.0 || ^18.0.0 || ^19.0.0, react-dom ^17.0.0 || ^18.0.0 || ^19.0.0, @tiptap/pm 3.35.3, @tiptap/core 3.35.3
repositoryUrl: https://github.com/ueberdosis/tiptap
websiteUrl: https://tiptap.dev
documentationUrl: https://tiptap.dev/docs
purpose: Tiptap handles the document, selection and commands of a text editor and leaves the toolbar and styles to you. Extensions add formatting, tables, mentions or live collaboration.
solves:
  - Unreliable editing with contentEditable alone
  - Toolbars that can't be restyled
  - Saving documents in a structured form
useCases:
  - Comments and notes
  - Content management systems
  - Shared documents with live editing
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - editor
  - rich-text
  - prosemirror
packages:
  - manager: npm
    name: "@tiptap/react"
installation:
  - label: npm
    command: npm install @tiptap/react
  - label: pnpm
    command: pnpm add @tiptap/react
  - label: Yarn
    command: yarn add @tiptap/react
  - label: Bun
    command: bun add @tiptap/react
dependencies:
  - fast-equals
  - use-sync-external-store
  - "@types/use-sync-external-store"
alternatives:
  - libraries/lexical
  - libraries/quill
---

## How it works

The document follows a schema, so content that doesn't fit is dropped rather than saved. Commands are chained and applied as one step, which keeps undo simple. Save the document as JSON when your own code will read it, or as HTML when a page will show it. Treat saved HTML as untrusted and sanitize it before showing it to others.

## Example

```tsx
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export function NoteEditor({ onChange }: { onChange: (html: string) => void }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Start writing</p>",
    immediatelyRender: false,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return null;
  return (
    <>
      <div role="toolbar" aria-label="Formatting">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()}>
          Bold
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()}>
          List
        </button>
      </div>
      <EditorContent editor={editor} />
    </>
  );
}
```
