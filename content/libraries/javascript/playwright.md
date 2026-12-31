---
title: Playwright
summary: Controls Chromium, Firefox and WebKit from code for tests, screenshots and browser automation.
category: testing-and-quality
subcategory: end-to-end-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 1.66.1
released: 2026-12-17
verified: 2026-12-31
supportedVersions: Node.js >=20
repositoryUrl: https://github.com/microsoft/playwright
websiteUrl: https://playwright.dev
documentationUrl: https://playwright.dev/docs/library
purpose: Playwright drives real browser engines through one API. It waits for elements to be ready before acting, which removes most fixed delays from tests.
solves:
  - Tests that fail at random because of timing
  - Checking a site in several browser engines
  - Repeating browser tasks by hand
useCases:
  - End-to-end tests
  - Screenshots and PDF files
  - Automating a web page that has no API
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - testing
  - browser-automation
packages:
  - manager: npm
    name: playwright
installation:
  - label: npm
    command: npm install playwright
  - label: pnpm
    command: pnpm add playwright
  - label: Yarn
    command: yarn add playwright
  - label: Bun
    command: bun add playwright
dependencies:
  - playwright-core
platforms:
  - Windows
  - macOS
  - Linux
related:
  - tools/vitest
  - knowledge/continuous-integration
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
