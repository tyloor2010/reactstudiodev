---
title: Immer
summary: Write code that looks like it changes an object, and get a new immutable copy back.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 11.2.26
released: 2026-12-22
verified: 2026-12-31
repositoryUrl: https://github.com/immerjs/immer
documentationUrl: https://immerjs.github.io/immer/
purpose: Immer lets you update nested data with ordinary assignments. It records the changes on a temporary draft and produces a new object that shares every untouched part with the old one.
solves:
  - Long chains of object spreads for nested updates
  - Bugs from changing shared data by accident
  - Comparing old and new state cheaply by reference
useCases:
  - Reducers and setState calls with nested data
  - Undo and redo, using recorded patches
  - Updating configuration objects without touching the original
languages:
  - typescript
  - javascript
tags:
  - immutable
  - state
packages:
  - manager: npm
    name: immer
installation:
  - label: npm
    command: npm install immer
  - label: pnpm
    command: pnpm add immer
  - label: Yarn
    command: yarn add immer
  - label: Bun
    command: bun add immer
alternatives:
  - libraries/valtio
related:
  - libraries/redux-toolkit
  - libraries/zustand
---

## How it works

`produce` passes a proxy of your data, called the draft, to a function. When the function ends, Immer copies only the objects on the path to each change and reuses the rest, so unchanged branches keep the same identity. The result is frozen by default, which turns later accidental mutation into an error.

## Example

```ts
import { produce } from "immer";

const board = {
  columns: [
    { name: "To do", cards: [{ id: 1, title: "Write tests" }] },
    { name: "Done", cards: [{ id: 2, title: "Set up CI" }] },
  ],
};

const next = produce(board, (draft) => {
  const [todo, done] = draft.columns;
  const card = todo?.cards.shift();
  if (card) done?.cards.push(card);
});

console.log(board.columns[0]?.cards.length); // 1, the original is untouched
console.log(next.columns[1]?.cards.map((card) => card.title)); // ["Set up CI", "Write tests"]
```

## Going further

Patches describe a change so it can be undone or sent to another device.

```ts
import { applyPatches, enablePatches, produceWithPatches } from "immer";

enablePatches();

const [renamed, , undo] = produceWithPatches({ title: "Draft" }, (draft) => {
  draft.title = "Final";
});

console.log(applyPatches(renamed, undo)); // { title: "Draft" }
```
