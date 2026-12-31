---
title: Tailwind CSS
summary: Utility classes for styling a page directly in its markup, compiled to only the CSS you use.
category: frontend-development
subcategory: css-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.3.5
released: 2026-11-06
verified: 2026-12-31
repositoryUrl: https://github.com/tailwindlabs/tailwindcss
websiteUrl: https://tailwindcss.com
documentationUrl: https://tailwindcss.com/docs
purpose: Tailwind CSS offers small classes for spacing, color, type and layout. A build step scans your files and produces a stylesheet with only the classes it found.
solves:
  - Inventing class names and keeping stylesheets in step with markup
  - Unused CSS that grows with the project
  - Inconsistent spacing and colors
useCases:
  - Product interfaces built from components
  - Marketing sites
  - Design systems with shared tokens
languages:
  - typescript
  - javascript
tags:
  - css
  - styling
  - design-system
packages:
  - manager: npm
    name: tailwindcss
installation:
  - label: npm
    command: npm install tailwindcss
  - label: pnpm
    command: pnpm add tailwindcss
  - label: Yarn
    command: yarn add tailwindcss
  - label: Bun
    command: bun add tailwindcss
related:
  - knowledge/responsive-design
  - snippets/fluid-type-scale
  - libraries/tailwind-merge
  - libraries/headless-ui
---

## Setup with Vite

Add the plugin to your Vite configuration.

```typescript
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
```

Then import Tailwind in your stylesheet.

```css
@import "tailwindcss";
```

## Usage

```html
<button class="rounded-full bg-black px-6 py-2 text-white hover:bg-neutral-800">
  Save
</button>
```

## Good to know

Tailwind only generates classes it can find as complete words in your files. A name assembled from pieces, such as `"bg-" + color`, will not work.
