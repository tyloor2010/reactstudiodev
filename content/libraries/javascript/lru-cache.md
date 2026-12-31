---
title: lru-cache
summary: An in-memory cache that removes the least recently used items when it is full.
category: backend-development
subcategory: caching
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BlueOak-1.0.0
version: 11.6.8
released: 2026-12-26
verified: 2026-12-31
supportedVersions: Node.js 20 || >=22
repositoryUrl: https://github.com/isaacs/node-lru-cache
documentationUrl: https://isaacs.github.io/node-lru-cache/
purpose: lru-cache keeps recent values in memory within a limit you set. It can also expire them by age and load missing ones.
solves:
  - A cache that grows until memory runs out
  - Many requests loading the same missing value at once
useCases:
  - Results of slow queries
  - Parsed files and compiled templates
languages:
  - typescript
  - javascript
tags:
  - cache
  - performance
packages:
  - manager: npm
    name: lru-cache
installation:
  - label: npm
    command: npm install lru-cache
  - label: pnpm
    command: pnpm add lru-cache
  - label: Yarn
    command: yarn add lru-cache
  - label: Bun
    command: bun add lru-cache
platforms:
  - Browser
  - Node.js
related:
  - libraries/ioredis
  - snippets/lru-cache
---

## How it works

Set a limit by count with `max`, by total size with `maxSize`, or by age with `ttl`. `fetch` joins simultaneous requests for one key and can return the old value while a new one loads. The cache belongs to one process: other servers don't see it, and it is empty after a restart.

## Example

```ts
import { LRUCache } from "lru-cache";

interface Rate {
  currency: string;
  value: number;
}

const rates = new LRUCache<string, Rate>({
  max: 200,
  ttl: 60_000,
  allowStale: true,
  fetchMethod: async (currency, _stale, { signal }) => {
    const response = await fetch(`https://rates.example.com/${currency}`, { signal });
    if (!response.ok) throw new Error(`No rate for ${currency}`);
    return (await response.json()) as Rate;
  },
});

export async function convert(amount: number, currency: string) {
  const rate = await rates.fetch(currency);
  if (!rate) throw new Error(`No rate for ${currency}`);
  return amount * rate.value;
}
```
