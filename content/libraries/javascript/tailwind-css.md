---
title: Tailwind CSS
summary: A CSS framework of small utility classes that you combine directly in your markup.
category: css-and-ui
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "4.3.5"
repositoryUrl: https://github.com/tailwindlabs/tailwindcss
websiteUrl: https://tailwindcss.com
documentationUrl: https://tailwindcss.com/docs
languages: [css]
technologies: [vite]
tags: [styling, design-systems]
packages: [{ manager: npm, name: tailwindcss }]
installation: [{ label: Vite, command: npm install tailwindcss @tailwindcss/vite }]
platforms: [Browser]
related: [knowledge/responsive-design, snippets/fluid-type-scale]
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
