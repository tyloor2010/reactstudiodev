---
title: Zod
summary: Describe the shape of your data once, then check it while the app runs and get the TypeScript type for free.
category: backend-development
subcategory: validation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.6.7
released: 2026-10-12
verified: 2026-12-31
repositoryUrl: https://github.com/colinhacks/zod
websiteUrl: https://zod.dev
documentationUrl: https://zod.dev
purpose: Zod checks data that arrives from outside your code. One schema gives both a runtime check and a static type, so the two can't drift apart.
solves:
  - TypeScript types that say nothing about real API responses
  - Repeating a type and a validation function
  - Unclear errors for bad input
useCases:
  - Validating request bodies and form values
  - Checking environment variables at start-up
  - Parsing responses from other services
languages:
  - typescript
  - javascript
tags:
  - validation
  - types
  - schema
packages:
  - manager: npm
    name: zod
installation:
  - label: npm
    command: npm install zod
  - label: pnpm
    command: pnpm add zod
  - label: Yarn
    command: yarn add zod
  - label: Bun
    command: bun add zod
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/valibot
  - libraries/ajv
related:
  - knowledge/type-system
  - knowledge/rest-api
  - libraries/react-hook-form
---

## Usage

Define a schema, then parse data that comes from outside your code.

```typescript
import { z } from "zod";

const User = z.object({
  name: z.string().min(1),
  age: z.number().int().positive(),
});

type User = z.infer<typeof User>;

const result = User.safeParse({ name: "Mona", age: 31 });
if (result.success) {
  console.log(result.data.name);
} else {
  console.error(result.error.issues);
}
```

## When to use it

Use it wherever data enters your program: form values, API responses, environment variables and files. TypeScript checks your own code but knows nothing about data that arrives later.
