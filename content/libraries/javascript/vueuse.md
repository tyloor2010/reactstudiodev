---
title: VueUse
summary: A large collection of Vue functions for browser features, sensors, storage and timing.
category: frontend-development
subcategory: vue
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 15.1.0
released: 2026-11-23
verified: 2026-12-31
supportedVersions: Node.js >=22, vue ^3.5.0
repositoryUrl: https://github.com/vueuse/vueuse
documentationUrl: https://vueuse.org/guide/
purpose: VueUse wraps browser features as Vue composables. Each returns reactive values and removes its listeners when the component goes away.
solves:
  - Listeners that are never removed
  - Rewriting debounce, storage and element-size helpers in each project
useCases:
  - Dark mode and saved preferences
  - Infinite scrolling
  - Reacting to window size, mouse or network state
languages:
  - typescript
  - javascript
technologies:
  - vue
tags:
  - hooks
  - browser
  - utilities
packages:
  - manager: npm
    name: "@vueuse/core"
installation:
  - label: npm
    command: npm install @vueuse/core
  - label: pnpm
    command: pnpm add @vueuse/core
  - label: Yarn
    command: yarn add @vueuse/core
  - label: Bun
    command: bun add @vueuse/core
dependencies:
  - "@vueuse/shared"
  - "@vueuse/metadata"
  - "@types/web-bluetooth"
related:
  - libraries/pinia
---

## How it works

Functions accept plain values, refs or getters, so they react when their input changes. Most take an options object, and many return controls such as `pause` and `resume`. Only the functions you import are bundled. They must be called while a component or effect scope is active, so cleanup can be registered.

## Example

```ts
import { onClickOutside, useIntersectionObserver, useLocalStorage } from "@vueuse/core";
import { ref, useTemplateRef } from "vue";

/** Call this inside a component's setup. */
export function useSidebar(loadMore: () => void) {
  const width = useLocalStorage("sidebar-width", 280);
  const open = ref(false);

  const panel = useTemplateRef<HTMLElement>("panel");
  onClickOutside(panel, () => {
    open.value = false;
  });

  const end = useTemplateRef<HTMLElement>("end");
  useIntersectionObserver(end, ([entry]) => {
    if (entry?.isIntersecting) loadMore();
  });

  return { width, open };
}
```
