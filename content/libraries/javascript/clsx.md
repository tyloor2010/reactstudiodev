---
title: clsx
summary: Joins class names from strings, objects and arrays, and skips the ones that are false.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: maintenance
license: MIT
version: 2.1.1
released: 2024-04-23
verified: 2026-12-31
supportedVersions: Node.js >=6
repositoryUrl: https://github.com/lukeed/clsx
documentationUrl: https://github.com/lukeed/clsx#readme
purpose: clsx builds the value of a class attribute from conditions in a very small function without dependencies.
solves:
  - Template strings that leave "undefined" or extra spaces in the markup
  - Nested conditions inside className
useCases:
  - Components whose look depends on props
  - Combining a component's classes with ones passed in
languages:
  - typescript
  - javascript
tags:
  - css
  - class-names
  - lightweight
packages:
  - manager: npm
    name: clsx
installation:
  - label: npm
    command: npm install clsx
  - label: pnpm
    command: pnpm add clsx
  - label: Yarn
    command: yarn add clsx
  - label: Bun
    command: bun add clsx
alternatives:
  - libraries/class-variance-authority
related:
  - libraries/tailwind-merge
---

## How it works

Strings are kept, falsy values are dropped, arrays are flattened, and an object contributes the keys whose value is true. It doesn't know what the classes mean, so when two Tailwind utilities conflict, pass its result through Tailwind Merge.

## Example

```tsx
import clsx from "clsx";
import type { ReactNode } from "react";

interface ButtonProps {
  tone?: "plain" | "danger";
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({ tone = "plain", loading = false, className, children }: ButtonProps) {
  return (
    <button
      type="button"
      disabled={loading}
      className={clsx("button", `button-${tone}`, { "is-loading": loading }, className)}
    >
      {children}
    </button>
  );
}
```
