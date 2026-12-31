---
title: Floating UI
summary: Positions tooltips, menus and popovers next to an element and keeps them on screen.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.27.20
released: 2026-07-11
verified: 2026-12-31
supportedVersions: react >=17.0.0, react-dom >=17.0.0
repositoryUrl: https://github.com/floating-ui/floating-ui
websiteUrl: https://floating-ui.com/docs/react
documentationUrl: https://floating-ui.com/docs/react
purpose: Floating UI calculates where a floating element should go so it isn't cut off by the window or a scrolling parent. The React package adds hooks for hover, focus, dismissal and list navigation.
solves:
  - Tooltips cut off at the edge of the screen
  - Menus that drift away while the page scrolls
useCases:
  - Tooltips and hover cards
  - Autocomplete lists
  - Custom select menus
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - positioning
  - tooltip
  - popover
packages:
  - manager: npm
    name: "@floating-ui/react"
installation:
  - label: npm
    command: npm install @floating-ui/react
  - label: pnpm
    command: pnpm add @floating-ui/react
  - label: Yarn
    command: yarn add @floating-ui/react
  - label: Bun
    command: bun add @floating-ui/react
dependencies:
  - tabbable
  - "@floating-ui/react-dom"
  - "@floating-ui/utils"
alternatives:
  - libraries/radix-ui
---

## How it works

Middleware runs in order and adjusts the position: `offset` adds a gap, `flip` moves to the other side when there is no room, and `shift` slides along the edge. `autoUpdate` recalculates on scroll and resize while the element is open. Interaction hooks return props that `useInteractions` merges.

## Example

```tsx
import {
  FloatingPortal,
  autoUpdate,
  flip,
  offset,
  shift,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { useState, type ReactNode } from "react";

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: "tooltip" }),
  ]);

  return (
    <>
      <button type="button" ref={refs.setReference} {...getReferenceProps()}>
        {children}
      </button>
      {open && (
        <FloatingPortal>
          <div ref={refs.setFloating} style={floatingStyles} {...getFloatingProps()}>
            {label}
          </div>
        </FloatingPortal>
      )}
    </>
  );
}
```
