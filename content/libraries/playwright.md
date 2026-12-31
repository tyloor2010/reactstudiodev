---
title: Playwright
summary: Controls Chromium, Firefox and WebKit from code, for end-to-end tests and browser automation.
category: automation
publication: published
created: 2026-12-31
updated: 2026-12-31
license: Apache-2.0
version: "1.66.1"
supportedVersions: Node.js 20 and later
repositoryUrl: https://github.com/microsoft/playwright
websiteUrl: https://playwright.dev
documentationUrl: https://playwright.dev/docs/intro
languages: [typescript, javascript]
technologies: [nodejs]
tags: [testing, browser-automation]
packages: [{ manager: npm, name: playwright }]
installation:
  - { label: Test runner, command: npm init playwright@latest }
  - { label: Library only, command: npm install playwright }
dependencies: [playwright-core]
platforms: [Windows, macOS, Linux]
related: [tools/vitest, knowledge/continuous-integration]
---
## Usage

```typescript
import { expect, test } from "@playwright/test";

test("the home page has a heading", async ({ page }) => {
  await page.goto("https://playwright.dev");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
```

Run the tests with `npx playwright test`.

## Good to know

Find elements by their role and name, as in the example. Those tests keep working when class names change, and they fail when a control stops being accessible.
