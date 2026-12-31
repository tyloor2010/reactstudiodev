---
title: Ajv
summary: A JSON Schema validator that compiles each schema into a JavaScript function.
category: backend-development
subcategory: validation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 8.21.0
released: 2026-12-26
verified: 2026-12-31
repositoryUrl: https://github.com/ajv-validator/ajv
websiteUrl: https://ajv.js.org
documentationUrl: https://ajv.js.org/guide/getting-started.html
purpose: Ajv checks data against the JSON Schema standard, which other languages and tools such as OpenAPI also understand.
solves:
  - Sharing validation rules between languages
  - Checking many messages quickly with the same schema
useCases:
  - API gateways and web frameworks
  - Checking configuration files
  - Contracts between services
languages:
  - typescript
  - javascript
tags:
  - validation
  - json-schema
packages:
  - manager: npm
    name: ajv
installation:
  - label: npm
    command: npm install ajv
  - label: pnpm
    command: pnpm add ajv
  - label: Yarn
    command: yarn add ajv
  - label: Bun
    command: bun add ajv
dependencies:
  - fast-uri
  - fast-deep-equal
  - require-from-string
  - json-schema-traverse
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/zod
  - libraries/valibot
---

## How it works

Compile a schema once and reuse the function. After a failed check, its errors are on the function's `errors` property. By default it stops at the first error; `allErrors` collects them all, which is best avoided for untrusted input. Formats such as `email` come from the `ajv-formats` package. Compiling generates code, so a strict Content Security Policy needs schemas compiled ahead of time.

## Example

```ts
import { Ajv, type JSONSchemaType } from "ajv";

interface Settings {
  retries: number;
  region: string;
}

const schema: JSONSchemaType<Settings> = {
  type: "object",
  properties: {
    retries: { type: "integer", minimum: 0, maximum: 10 },
    region: { type: "string", enum: ["eu", "us", "me"] },
  },
  required: ["retries", "region"],
  additionalProperties: false,
};

const ajv = new Ajv();
const isSettings = ajv.compile(schema);
const input: unknown = JSON.parse('{ "retries": 20, "region": "eu" }');

if (isSettings(input)) console.log(input.region);
else console.log(ajv.errorsText(isSettings.errors)); // data/retries must be <= 10
```
