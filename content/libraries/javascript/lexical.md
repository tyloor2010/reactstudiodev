---
title: Lexical
summary: Meta's text editor framework with an immutable document state and a plugin model.
category: frontend-development
subcategory: rich-text-editors
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.54.0
released: 2026-12-02
verified: 2026-12-31
repositoryUrl: https://github.com/meta/lexical
documentationUrl: https://lexical.dev/docs/intro
purpose: Lexical is a small core for building editors, from a plain input with mentions to a full document editor. It has bindings for React and can be used without a framework.
solves:
  - Editors that lose text during fast typing or composition
  - Adding custom blocks to a document
useCases:
  - Chat inputs with mentions and emoji
  - Document editors
  - Editors with interactive blocks
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - editor
  - rich-text
packages:
  - manager: npm
    name: lexical
installation:
  - label: npm
    command: npm install lexical
  - label: pnpm
    command: pnpm add lexical
  - label: Yarn
    command: yarn add lexical
  - label: Bun
    command: bun add lexical
dependencies:
  - "@lexical/internal"
alternatives:
  - libraries/tiptap
  - libraries/quill
---

## How it works

All changes happen inside `editor.update`, which works on a draft of the state and then updates the page in one step. Functions whose names start with `$` can run only inside such an update or read. Features are nodes, commands and listeners. In React, plugins are components placed inside `LexicalComposer`.

## Example

```tsx
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { PlainTextPlugin } from "@lexical/react/LexicalPlainTextPlugin";
import { $getRoot } from "lexical";

const config = {
  namespace: "message",
  onError: (error: Error) => {
    throw error;
  },
};

export function MessageBox({ onText }: { onText: (text: string) => void }) {
  return (
    <LexicalComposer initialConfig={config}>
      <PlainTextPlugin
        contentEditable={<ContentEditable aria-label="Message" />}
        ErrorBoundary={LexicalErrorBoundary}
      />
      <HistoryPlugin />
      <AutoFocusPlugin />
      <OnChangePlugin
        onChange={(state) => state.read(() => onText($getRoot().getTextContent()))}
      />
    </LexicalComposer>
  );
}
```
