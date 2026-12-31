---
title: Class Variance Authority
summary: Defines the variants of a component as a typed table of class names.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 0.7.1
released: 2024-11-26
verified: 2026-12-31
repositoryUrl: https://github.com/joe-bell/cva
documentationUrl: https://cva.style/docs
purpose: Class Variance Authority, or cva, replaces chains of conditions with one description of a component's variants and defaults. TypeScript derives the allowed props from it.
solves:
  - Components with many combinations of size, color and state
  - Variant props that aren't type-checked
useCases:
  - Buttons, badges and inputs in a design system
  - Sharing one set of variants between frameworks
languages:
  - typescript
  - javascript
technologies:
  - tailwindcss
tags:
  - css
  - class-names
  - variants
  - types
packages:
  - manager: npm
    name: class-variance-authority
installation:
  - label: npm
    command: npm install class-variance-authority
  - label: pnpm
    command: pnpm add class-variance-authority
  - label: Yarn
    command: yarn add class-variance-authority
  - label: Bun
    command: bun add class-variance-authority
dependencies:
  - clsx
alternatives:
  - libraries/clsx
related:
  - libraries/tailwind-merge
  - libraries/tailwind-css
---

## How it works

`cva` takes the classes every variant shares and a `variants` object. It returns a function that gives the class string for the chosen options. `compoundVariants` adds classes only when several options meet. `VariantProps` extracts the option types for use in a component's props.

## Example

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const badge = cva("inline-flex rounded-full font-medium", {
  variants: {
    tone: { neutral: "bg-gray-100 text-gray-900", success: "bg-green-100 text-green-900" },
    size: { small: "px-2 text-xs", large: "px-3 py-1 text-sm" },
  },
  compoundVariants: [{ tone: "success", size: "large", className: "ring-1 ring-green-300" }],
  defaultVariants: { tone: "neutral", size: "small" },
});

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badge>;

export function Badge({ tone, size, className, ...props }: BadgeProps) {
  return <span className={badge({ tone, size, className })} {...props} />;
}
```
