---
title: Jotai
summary: State for React built from small independent atoms that can be combined, derived and loaded asynchronously.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.1.1
released: 2026-12-22
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/pmndrs/jotai
documentationUrl: https://github.com/pmndrs/jotai
purpose: Jotai splits state into atoms. A component subscribes to exactly the atoms it reads, and derived atoms recompute when the atoms they depend on change.
solves:
  - Choosing selectors by hand to avoid extra renders
  - Keeping values in sync when one is calculated from another
  - Sharing useState-like values between components
useCases:
  - Editors and dashboards with many independent pieces of state
  - Totals, filters and other values derived from several inputs
  - Loading data into an atom and showing it with Suspense
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - state
  - hooks
  - atoms
packages:
  - manager: npm
    name: jotai
installation:
  - label: npm
    command: npm install jotai
  - label: pnpm
    command: pnpm add jotai
  - label: Yarn
    command: yarn add jotai
  - label: Bun
    command: bun add jotai
alternatives:
  - libraries/zustand
  - libraries/valtio
  - libraries/redux-toolkit
  - libraries/mobx
---

## How it works

An atom is only a definition; its value lives in a store, which is the default one or the one given by `Provider`. A derived atom receives `get` and records every atom it reads, so the dependency graph is built while the code runs. Writable derived atoms add a second function that receives `set`. If a read function returns a promise, the component using it suspends.

## Example

The total updates when either the price or the quantity changes. Nothing else re-renders.

```tsx
import { atom, useAtom, useAtomValue } from "jotai";

const priceAtom = atom(20);
const quantityAtom = atom(1);
const totalAtom = atom((get) => get(priceAtom) * get(quantityAtom));

export function Quantity() {
  const [quantity, setQuantity] = useAtom(quantityAtom);
  return (
    <button type="button" onClick={() => setQuantity((n) => n + 1)}>
      Quantity: {quantity}
    </button>
  );
}

export function Total() {
  return <output>{useAtomValue(totalAtom)} EUR</output>;
}
```

## Going further

`atomWithStorage` keeps a value in the browser between visits.

```tsx
import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

const languageAtom = atomWithStorage<"en" | "ar">("language", "en");

export function LanguageSwitch() {
  const [language, setLanguage] = useAtom(languageAtom);
  return (
    <button type="button" onClick={() => setLanguage(language === "en" ? "ar" : "en")}>
      {language === "en" ? "العربية" : "English"}
    </button>
  );
}
```
