---
title: dnd kit
summary: Drag and drop for React with keyboard support, touch sensors and custom collision rules.
category: frontend-development
subcategory: drag-and-drop
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.3.1
released: 2024-12-05
verified: 2026-12-31
supportedVersions: react >=16.8.0, react-dom >=16.8.0
repositoryUrl: https://github.com/clauderic/dnd-kit
documentationUrl: https://dndkit.com
purpose: dnd kit provides hooks for things that can be dragged and places they can be dropped. Sorting lists and grids comes from its companion package.
solves:
  - Drag and drop that keyboard users can't operate
  - Dragging on touch screens
  - Deciding which target is under a dragged item
useCases:
  - Task boards
  - Reordering a list
  - Builders where blocks are placed on a page
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - drag-and-drop
  - accessibility
  - sorting
packages:
  - manager: npm
    name: "@dnd-kit/core"
installation:
  - label: npm
    command: npm install @dnd-kit/core
  - label: pnpm
    command: pnpm add @dnd-kit/core
  - label: Yarn
    command: yarn add @dnd-kit/core
  - label: Bun
    command: bun add @dnd-kit/core
dependencies:
  - tslib
  - "@dnd-kit/accessibility"
  - "@dnd-kit/utilities"
alternatives:
  - libraries/sortablejs
---

## How it works

`DndContext` watches pointers and keys through sensors, and finds the target with a collision function. `useDraggable` and `useDroppable` connect elements to it. For ordered lists, `@dnd-kit/sortable` adds `useSortable`, which also returns the transform that shifts the other items. Nothing changes your data: you reorder it when the drag ends.

## Example

```tsx
import { DndContext, closestCenter, type DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

function Row({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
    >
      {id}
    </li>
  );
}

export function Priorities() {
  const [items, setItems] = useState(["Fix login", "Update docs", "Ship release"]);

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    setItems((list) =>
      arrayMove(list, list.indexOf(String(active.id)), list.indexOf(String(over.id))),
    );
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <ul>
          {items.map((id) => (
            <Row key={id} id={id} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
```
