---
title: Mock Service Worker
summary: Intercepts network requests and answers them, so code can be tested without a real API.
category: testing-and-quality
subcategory: mocking
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.0.13
released: 2026-12-21
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/mswjs/msw
websiteUrl: https://mswjs.io
documentationUrl: https://mswjs.io/docs/
purpose: Mock Service Worker catches requests at the network level. The app's own code stays unchanged, and the same handlers work in tests, in the browser and in Storybook.
solves:
  - Replacing fetch in every test
  - Building a screen before its API exists
  - Testing rare server errors
useCases:
  - Component and integration tests
  - Offline development
languages:
  - typescript
  - javascript
tags:
  - testing
  - mocking
  - http
packages:
  - manager: npm
    name: msw
installation:
  - label: npm
    command: npm install msw
  - label: pnpm
    command: pnpm add msw
  - label: Yarn
    command: yarn add msw
  - label: Bun
    command: bun add msw
dependencies:
  - yargs
  - cookie
  - rettime
  - "@msw/url"
  - type-fest
  - outvariant
  - until-async
  - tough-cookie
  - is-node-process
  - headers-polyfill
  - "@inquirer/confirm"
  - "@mswjs/interceptors"
platforms:
  - Browser
  - Node.js
related:
  - libraries/testing-library-react
  - tools/storybook
---

## How it works

A handler matches a method and address and returns a response. In Node.js, `setupServer` intercepts requests in the process; in the browser, a service worker does it. `server.use` replaces a handler for one test, and `resetHandlers` removes that again. Version 3 names this setting `onUnhandledFrame`; earlier versions call it `onUnhandledRequest`. Make unhandled requests fail, so a missing handler is noticed.

## Example

```ts
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, expect, test } from "vitest";

const server = setupServer(
  http.get("https://api.example.com/users/:id", ({ params }) =>
    HttpResponse.json({ id: params["id"], name: "Mona" }),
  ),
);

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

async function userName(id: string) {
  const response = await fetch(`https://api.example.com/users/${id}`);
  if (!response.ok) return "Unknown user";
  return ((await response.json()) as { name: string }).name;
}

test("shows the name", async () => {
  expect(await userName("7")).toBe("Mona");
});

test("copes with a server error", async () => {
  server.use(
    http.get("https://api.example.com/users/:id", () => new HttpResponse(null, { status: 503 })),
  );
  expect(await userName("7")).toBe("Unknown user");
});
```
