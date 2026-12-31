---
title: TanStack Virtual
summary: Renders only the visible part of a long list, so thousands of rows scroll smoothly.
category: frontend-development
subcategory: frontend-performance
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.15.6
released: 2026-12-30
verified: 2026-12-31
supportedVersions: react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0, react-dom ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/TanStack/virtual
websiteUrl: https://tanstack.com/virtual
documentationUrl: https://tanstack.com/virtual/latest
purpose: TanStack Virtual works out which items are in view and where they belong. The rest are never created, which keeps the page light. It works for rows, columns and grids.
solves:
  - Pages that slow down with thousands of elements
  - Lists whose items have different heights
useCases:
  - Logs and chat histories
  - Large tables
  - Horizontal galleries
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - virtualization
  - performance
  - lists
packages:
  - manager: npm
    name: "@tanstack/react-virtual"
installation:
  - label: npm
    command: npm install @tanstack/react-virtual
  - label: pnpm
    command: pnpm add @tanstack/react-virtual
  - label: Yarn
    command: yarn add @tanstack/react-virtual
  - label: Bun
    command: bun add @tanstack/react-virtual
dependencies:
  - "@tanstack/virtual-core"
related:
  - libraries/tanstack-table
---

## How it works

An outer element scrolls, and an inner one has the full height of the list, so the scrollbar is right. Visible items are placed inside it with a transform. `estimateSize` gives a first guess, and `measureElement` replaces it with the real height. `overscan` renders a few extra items to avoid gaps while scrolling fast.

## Example

```tsx
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

export function LogViewer({ lines }: { lines: string[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const virtualizer = useVirtualizer({
    count: lines.length,
    getScrollElement: () => scroller.current,
    estimateSize: () => 24,
    overscan: 10,
  });

  return (
    <div ref={scroller} style={{ height: 400, overflow: "auto" }}>
      <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
        {virtualizer.getVirtualItems().map((item) => (
          <div
            key={item.key}
            ref={virtualizer.measureElement}
            data-index={item.index}
            style={{
              position: "absolute",
              insetInline: 0,
              transform: `translateY(${item.start}px)`,
            }}
          >
            {lines[item.index]}
          </div>
        ))}
      </div>
    </div>
  );
}
```
