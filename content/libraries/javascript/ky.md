---
title: Ky
summary: A small HTTP client on top of fetch that adds retries, timeouts, JSON helpers and hooks.
category: backend-development
subcategory: http-clients
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.3.0
released: 2026-12-09
verified: 2026-12-31
supportedVersions: Node.js >=22
repositoryUrl: https://github.com/sindresorhus/ky
documentationUrl: https://github.com/sindresorhus/ky#readme
purpose: Ky keeps the standard Fetch API and fills its gaps. Requests fail on error statuses, retry temporary failures, and stop after a timeout.
solves:
  - Writing retry and timeout code around fetch
  - Error responses that fetch treats as success
  - Adding a large client to a small bundle
useCases:
  - Browser apps that need a light client
  - Calls to services that fail now and then
  - Shared clients with a prefix and headers
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - fetch
  - networking
packages:
  - manager: npm
    name: ky
installation:
  - label: npm
    command: npm install ky
  - label: pnpm
    command: pnpm add ky
  - label: Yarn
    command: yarn add ky
  - label: Bun
    command: bun add ky
platforms:
  - Browser
  - Node.js
  - Deno
  - Bun
alternatives:
  - libraries/axios
  - libraries/got
---

## How it works

Ky returns the same `Response` object as `fetch`, with shortcuts such as `.json()` that can be awaited directly. By default it retries idempotent methods like GET after network errors and statuses such as 429 and 503, waiting longer each time and respecting `Retry-After`. `ky.extend` builds a client on top of another one.

## Example

```ts
import ky, { HTTPError } from "ky";

interface Order {
  id: string;
  total: number;
}

const api = ky.create({
  timeout: 8000,
  retry: { limit: 3, methods: ["get"] },
  headers: { accept: "application/json" },
});

export async function getOrder(id: string): Promise<Order | null> {
  try {
    return await api.get(`https://shop.example.com/orders/${id}`).json<Order>();
  } catch (error) {
    if (error instanceof HTTPError && error.response.status === 404) return null;
    throw error;
  }
}
```
