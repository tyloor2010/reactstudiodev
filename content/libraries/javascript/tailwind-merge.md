---
title: Tailwind Merge
summary: Merges Tailwind CSS classes so the last of two conflicting utilities wins.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.7.3
released: 2026-12-01
verified: 2026-12-31
repositoryUrl: https://github.com/dcastil/tailwind-merge
documentationUrl: https://github.com/dcastil/tailwind-merge/tree/main/docs
purpose: Tailwind Merge understands which utilities set the same CSS property. It removes the earlier one, so classes passed to a component reliably override its defaults.
solves:
  - A className override that has no effect
  - Class order in the stylesheet deciding the result
useCases:
  - Reusable components that accept className
  - Design systems built with Tailwind CSS
languages:
  - typescript
  - javascript
technologies:
  - tailwindcss
tags:
  - css
  - class-names
packages:
  - manager: npm
    name: tailwind-merge
installation:
  - label: npm
    command: npm install tailwind-merge
  - label: pnpm
    command: pnpm add tailwind-merge
  - label: Yarn
    command: yarn add tailwind-merge
  - label: Bun
    command: bun add tailwind-merge
related:
  - libraries/tailwind-css
  - libraries/clsx
  - libraries/class-variance-authority
---

## How it works

In CSS, the order of rules in the stylesheet decides which one wins, not the order in the class attribute. `twMerge` solves this before the browser sees it, by dropping utilities that a later one replaces. Variants such as `hover:` are compared separately. Results are cached. A project with its own utilities can describe them through `extendTailwindMerge`.

## Example

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** The helper many Tailwind projects call `cn`. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

console.log(cn("px-4 py-2 bg-gray-100", "px-8")); // "py-2 bg-gray-100 px-8"
console.log(cn("text-sm", { "text-lg": true })); // "text-lg"
console.log(cn("p-2 hover:p-4", "p-6")); // "hover:p-4 p-6"
```
