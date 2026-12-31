---
title: Valibot
summary: Schema validation made of small functions, so only the checks you use are bundled.
category: backend-development
subcategory: validation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.6.0
released: 2026-12-04
verified: 2026-12-31
repositoryUrl: https://github.com/open-circle/valibot
websiteUrl: https://valibot.dev
documentationUrl: https://valibot.dev/guides/introduction/
purpose: Valibot checks unknown data and derives TypeScript types from the schema. Its design suits code that is sent to the browser.
solves:
  - Validation that adds too much to a page's download
  - Repeating a type and its check
useCases:
  - Forms and other browser code
  - Edge functions with small size limits
languages:
  - typescript
  - javascript
tags:
  - validation
  - types
  - schema
  - lightweight
packages:
  - manager: npm
    name: valibot
installation:
  - label: npm
    command: npm install valibot
  - label: pnpm
    command: pnpm add valibot
  - label: Yarn
    command: yarn add valibot
  - label: Bun
    command: bun add valibot
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/zod
  - libraries/ajv
---

## How it works

A schema is a plain object made by a function, and `pipe` adds further checks and changes in order. `safeParse` returns either the output or a list of issues, and `parse` throws. `flatten` groups issues by field, which is convenient for forms.

## Example

```ts
import * as v from "valibot";

const SignUp = v.object({
  email: v.pipe(v.string(), v.trim(), v.toLowerCase(), v.email("Enter a valid email")),
  age: v.pipe(v.number(), v.integer(), v.minValue(18, "You must be 18 or older")),
  newsletter: v.optional(v.boolean(), false),
});
type SignUp = v.InferOutput<typeof SignUp>;

const result = v.safeParse(SignUp, { email: " Mona@Example.com ", age: 16 });
if (result.success) {
  const account: SignUp = result.output;
  console.log(account.email);
} else {
  console.log(v.flatten(result.issues).nested); // { age: ["You must be 18 or older"] }
}
```
