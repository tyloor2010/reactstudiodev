---
title: SolidJS
summary: A UI library with JSX and signals, where components run once and only the changed parts of the page update.
category: frontend-development
subcategory: solidjs
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.0.6
released: 2026-12-20
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/solidjs/solid
websiteUrl: https://solidjs.com
documentationUrl: https://docs.solidjs.com
purpose: Solid compiles JSX to direct DOM operations. Signals track where a value is used, so a change updates that exact text or attribute without re-running the component.
solves:
  - Re-rendering whole components for one value
  - Memoizing by hand to keep an interface fast
useCases:
  - Highly interactive interfaces
  - Embedded widgets that must stay small
languages:
  - typescript
  - javascript
technologies:
  - solidjs
tags:
  - ui
  - reactive
  - signals
packages:
  - manager: npm
    name: solid-js
installation:
  - label: npm
    command: npm install solid-js
  - label: pnpm
    command: pnpm add solid-js
  - label: Yarn
    command: yarn add solid-js
  - label: Bun
    command: bun add solid-js
dependencies:
  - seroval
  - seroval-plugins
  - "@solidjs/signals"
---

## How it works

`createSignal` returns a getter and a setter. Reading the getter in JSX or in a memo subscribes that place to the value. A component's body runs once, so conditions and lists use components such as `Show` and `For`, and props should not be destructured. Version 2 changed several parts: effects take two functions, writes are applied in batches, and the browser renderer moved to `@solidjs/web`. Examples written for version 1 may need changes.

## Example

The reactive core works in plain TypeScript too. The first function of an effect is tracked, and the second receives the result. `flush` applies pending writes immediately.

```ts
import { createEffect, createMemo, createRoot, createSignal, flush } from "solid-js";

createRoot((dispose) => {
  const [celsius, setCelsius] = createSignal(20);
  const fahrenheit = createMemo(() => (celsius() * 9) / 5 + 32);

  createEffect(
    () => `${celsius()} °C is ${fahrenheit()} °F`,
    (text) => console.log(text),
  );

  flush();
  setCelsius(30);
  flush();
  dispose();
});
```
