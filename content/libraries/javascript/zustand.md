---
title: Zustand
summary: Shared state for React in a small store that components read through a hook, with no provider around the app.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.1.1
released: 2026-12-22
verified: 2026-12-31
supportedVersions: Node.js >=12.20.0
repositoryUrl: https://github.com/pmndrs/zustand
documentationUrl: https://zustand.docs.pmnd.rs
purpose: Zustand keeps state outside the component tree in a plain store. A component subscribes to the slice it needs, and re-renders only when that slice changes.
solves:
  - Passing the same props through many layers of components
  - Context providers that re-render every consumer when one value changes
  - Boilerplate of actions, reducers and dispatch calls for small apps
useCases:
  - Shopping carts, filters and other state shared between distant components
  - Keeping preferences between visits with the persist middleware
  - Reading or changing state from code outside React, such as a WebSocket handler
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - state
  - hooks
  - store
packages:
  - manager: npm
    name: zustand
installation:
  - label: npm
    command: npm install zustand
  - label: pnpm
    command: pnpm add zustand
  - label: Yarn
    command: yarn add zustand
  - label: Bun
    command: bun add zustand
alternatives:
  - libraries/redux-toolkit
  - libraries/jotai
  - libraries/valtio
  - libraries/mobx
related:
  - libraries/immer
---

## How it works

`create` takes a function that receives `set` and `get` and returns the initial state together with the functions that change it. It gives back a hook. Internally the hook uses React's `useSyncExternalStore`, so it is safe with concurrent rendering. `set` merges the object you return into the state one level deep; nested objects need to be copied by hand or updated with the Immer middleware.

## Example

A cart that any component can read or change. Each component picks only what it shows.

```tsx
import { create } from "zustand";

interface CartState {
  items: Record<string, number>;
  add: (sku: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()((set) => ({
  items: {},
  add: (sku) =>
    set((state) => ({
      items: { ...state.items, [sku]: (state.items[sku] ?? 0) + 1 },
    })),
  clear: () => set({ items: {} }),
}));

export function CartBadge() {
  const count = useCart((state) => Object.values(state.items).reduce((sum, n) => sum + n, 0));
  return <span>{count} in cart</span>;
}
```

## Going further

The `persist` middleware saves the store to `localStorage`. `partialize` chooses which fields are kept.

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Settings {
  theme: "light" | "dark";
  panelOpen: boolean;
  setTheme: (theme: Settings["theme"]) => void;
}

export const useSettings = create<Settings>()(
  persist(
    (set) => ({ theme: "light", panelOpen: false, setTheme: (theme) => set({ theme }) }),
    { name: "settings", partialize: ({ theme }) => ({ theme }) },
  ),
);
```
