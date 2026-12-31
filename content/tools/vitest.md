---
title: Vitest
summary: A test runner for JavaScript and TypeScript that shares its configuration with Vite.
category: testing-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://vitest.dev
documentationUrl: https://vitest.dev/guide/
repositoryUrl: https://github.com/vitest-dev/vitest
license: MIT
version: "5.1.2"
languages: [typescript, javascript]
technologies: [vite, nodejs]
tags: [testing]
platforms: [Windows, macOS, Linux]
features: [Watch mode, Jest-compatible assertions, Mocking, Code coverage]
pricing: free
installation:
  - label: npm
    command: npm install -D vitest
related: [libraries/playwright, knowledge/continuous-integration]
---
## First steps

```typescript
import { expect, test } from "vitest";

function total(prices: number[]) {
  return prices.reduce((sum, price) => sum + price, 0);
}

test("adds up the prices", () => {
  expect(total([5, 10])).toBe(15);
  expect(total([])).toBe(0);
});
```

Save it as `total.test.ts` and run `npx vitest`. It keeps running and repeats the affected tests when a file changes. Use `npx vitest run` for a single pass.
