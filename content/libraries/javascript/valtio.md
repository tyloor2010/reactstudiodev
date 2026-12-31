---
title: Valtio
summary: State you change like a normal object, tracked by a proxy so React components update when what they read changes.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.0.0-alpha.0
released: 2026-12-24
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/pmndrs/valtio
documentationUrl: https://github.com/pmndrs/valtio
purpose: Valtio wraps an object in a JavaScript proxy. Code anywhere can assign to it, and components read an immutable snapshot that re-renders them only for the properties they used.
solves:
  - Copying nested objects to update one field
  - Writing selectors for each component
  - Sharing state with code that isn't a React component
useCases:
  - Forms and editors with deeply nested data
  - State changed by timers, sockets or game loops
  - Small apps that want no setup
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - state
  - proxy
packages:
  - manager: npm
    name: valtio
installation:
  - label: npm
    command: npm install valtio
  - label: pnpm
    command: pnpm add valtio
  - label: Yarn
    command: yarn add valtio
  - label: Bun
    command: bun add valtio
alternatives:
  - libraries/zustand
  - libraries/mobx
  - libraries/jotai
---

## How it works

`proxy` returns an object that notices every change, including changes in nested objects and arrays. `useSnapshot` gives a frozen copy and tracks which properties the component touched while rendering. The rule to remember: read from the snapshot while rendering, and write to the proxy in handlers.

## Example

```tsx
import { proxy, useSnapshot } from "valtio";

const timer = proxy({ seconds: 0, running: false });

setInterval(() => {
  if (timer.running) timer.seconds += 1;
}, 1000);

export function Timer() {
  const { seconds, running } = useSnapshot(timer);
  return (
    <button type="button" onClick={() => (timer.running = !timer.running)}>
      {running ? "Pause" : "Start"} at {seconds}s
    </button>
  );
}
```
