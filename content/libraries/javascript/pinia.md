---
title: Pinia
summary: The official store library for Vue, with typed stores that read like components.
category: frontend-development
subcategory: vue
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.1.1
released: 2026-12-16
verified: 2026-12-31
supportedVersions: vue ^3.5.11, @vue/devtools-api ^8.2.1
repositoryUrl: https://github.com/vuejs/pinia
websiteUrl: https://pinia.vuejs.org
documentationUrl: https://pinia.vuejs.org
purpose: Pinia holds state shared between Vue components. A store is written with the same refs, computed values and functions as a component, and shows up in the Vue developer tools.
solves:
  - Sharing state between components that aren't related
  - Mutations and other ceremony from older Vuex stores
useCases:
  - Signed-in user and permissions
  - Carts, filters and drafts
  - State that server rendering passes to the browser
languages:
  - typescript
  - javascript
technologies:
  - vue
tags:
  - state
  - store
packages:
  - manager: npm
    name: pinia
installation:
  - label: npm
    command: npm install pinia
  - label: pnpm
    command: pnpm add pinia
  - label: Yarn
    command: yarn add pinia
  - label: Bun
    command: bun add pinia
dependencies:
  - nostics
related:
  - libraries/vueuse
---

## How it works

In a setup store, refs are the state, computed values are the getters, and functions are the actions. The first component that calls the store creates it. Destructuring a store loses reactivity, so use `storeToRefs` for state and getters. Actions can be asynchronous.

## Example

```ts
import { defineStore, storeToRefs } from "pinia";
import { computed, ref } from "vue";

export const useCart = defineStore("cart", () => {
  const prices = ref<number[]>([]);
  const total = computed(() => prices.value.reduce((sum, price) => sum + price, 0));

  function add(price: number) {
    prices.value.push(price);
  }

  async function checkout() {
    await fetch("/api/orders", { method: "POST", body: JSON.stringify(prices.value) });
    prices.value = [];
  }

  return { prices, total, add, checkout };
});

/** Call this inside a component's setup. */
export function useCartTotal() {
  const cart = useCart();
  const { total } = storeToRefs(cart);
  return { total, add: cart.add };
}
```
