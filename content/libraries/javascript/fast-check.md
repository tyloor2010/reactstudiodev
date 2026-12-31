---
title: fast-check
summary: Tests rules against hundreds of generated inputs and reports the smallest one that fails.
category: testing-and-quality
subcategory: property-based-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.0.1
released: 2026-12-17
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/dubzzz/fast-check
websiteUrl: https://fast-check.dev/
documentationUrl: https://fast-check.dev/docs/introduction/
purpose: With fast-check, a test states something that must always be true. The library searches for a counterexample and then simplifies it.
solves:
  - Edge cases nobody thought of
  - Failures with large inputs that are hard to understand
useCases:
  - Parsers and serializers
  - Sorting, money and date calculations
  - Finding race conditions
languages:
  - typescript
  - javascript
tags:
  - testing
  - property-based-testing
packages:
  - manager: npm
    name: fast-check
installation:
  - label: npm
    command: npm install fast-check
  - label: pnpm
    command: pnpm add fast-check
  - label: Yarn
    command: yarn add fast-check
  - label: Bun
    command: bun add fast-check
dependencies:
  - pure-rand
platforms:
  - Browser
  - Node.js
related:
  - libraries/faker
  - libraries/hypothesis
---

## How it works

An arbitrary describes how to generate a value. `property` joins arbitraries with a check, and `assert` runs it, 100 times by default. When a run fails, the value is shrunk to a minimal case and printed with a seed that repeats it. Good properties include a round trip, such as encoding then decoding.

## Example

```ts
import * as fc from "fast-check";
import { test } from "vitest";

/** Splits an amount so that no cent is lost. */
function split(cents: number, people: number): number[] {
  const share = Math.floor(cents / people);
  const extra = cents - share * people;
  return Array.from({ length: people }, (_, index) => share + (index < extra ? 1 : 0));
}

test("shares add up and differ by at most one cent", () => {
  fc.assert(
    fc.property(fc.nat({ max: 1_000_000 }), fc.integer({ min: 1, max: 50 }), (cents, people) => {
      const shares = split(cents, people);
      const total = shares.reduce((sum, share) => sum + share, 0);
      return total === cents && Math.max(...shares) - Math.min(...shares) <= 1;
    }),
  );
});
```
