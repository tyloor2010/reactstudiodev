---
title: Storybook
summary: A workshop for building, testing and documenting interface components on their own.
category: documentation
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://storybook.js.org
documentationUrl: https://storybook.js.org/docs
repositoryUrl: https://github.com/storybookjs/storybook
license: MIT
version: "11.1.2"
languages: [typescript, javascript]
technologies: [react, vite]
tags: [documentation, design-systems, testing]
platforms: [Web]
features: [Component previews, Generated documentation, Interaction tests, Add-ons]
pricing: free
installation:
  - label: Add to a project
    command: npm create storybook@latest
related: [knowledge/declarative-ui, tools/vitest]
---
## First steps

Run the command inside an existing project. A story is one state of one component.

```tsx
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = { component: Button } satisfies Meta<typeof Button>;
export default meta;

export const Disabled: StoryObj<typeof meta> = {
  args: { children: "Save", disabled: true },
};
```

Write stories for the states that are hard to reach in the app, such as errors, long text and empty lists.
