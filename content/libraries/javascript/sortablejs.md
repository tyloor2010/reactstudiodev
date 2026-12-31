---
title: SortableJS
summary: Makes the children of any element sortable by dragging, without a framework.
category: frontend-development
subcategory: drag-and-drop
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.15.7
released: 2026-02-11
verified: 2026-12-31
repositoryUrl: https://github.com/SortableJS/Sortable
documentationUrl: https://github.com/SortableJS/Sortable#readme
purpose: SortableJS turns an existing list or grid into one that can be reordered, on desktop and touch screens. Lists in the same group can exchange items.
solves:
  - Reordering server-rendered lists
  - Moving items between two lists
useCases:
  - Admin pages without a front-end framework
  - Playlists and image galleries
  - Boards with several columns
languages:
  - typescript
  - javascript
tags:
  - drag-and-drop
  - sorting
packages:
  - manager: npm
    name: sortablejs
installation:
  - label: npm
    command: npm install sortablejs
  - label: pnpm
    command: pnpm add sortablejs
  - label: Yarn
    command: yarn add sortablejs
  - label: Bun
    command: bun add sortablejs
platforms:
  - Browser
alternatives:
  - libraries/dnd-kit
---

## How it works

`Sortable.create` attaches to a container and moves the elements themselves. `handle` limits dragging to one part of an item. `toArray` returns the order as the `data-id` of each child. Because it changes the page directly, a framework that also controls the list needs a wrapper made for it. Give people another way to move items as well, since dragging needs a pointer.

## Example

```ts
import Sortable from "sortablejs";

export function makeSortable(list: HTMLElement) {
  const sortable = Sortable.create(list, {
    handle: ".handle",
    animation: 150,
    dataIdAttr: "data-id",
    onEnd: async (event) => {
      if (event.oldIndex === event.newIndex) return;
      await fetch("/api/playlist/order", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(sortable.toArray()),
      });
    },
  });
  return () => sortable.destroy();
}
```
