---
title: Faker
summary: Generates realistic but invented names, addresses, dates and other data.
category: testing-and-quality
subcategory: test-data
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 10.6.0
released: 2026-08-14
verified: 2026-12-31
supportedVersions: Node.js ^20.19.0 || ^22.13.0 || ^23.5.0 || >=24.0.0
repositoryUrl: https://github.com/faker-js/faker
websiteUrl: https://fakerjs.dev
documentationUrl: https://fakerjs.dev/guide/
purpose: Faker fills tests and development databases with plausible values in many languages. A seed makes the same values appear every time.
solves:
  - Copying real customer data into a test system
  - Tests that only cover one tidy value
useCases:
  - Filling a development database
  - Test factories
  - Trying a design with long names
languages:
  - typescript
  - javascript
tags:
  - testing
  - test-data
packages:
  - manager: npm
    name: "@faker-js/faker"
installation:
  - label: npm
    command: npm install @faker-js/faker
  - label: pnpm
    command: pnpm add @faker-js/faker
  - label: Yarn
    command: yarn add @faker-js/faker
  - label: Bun
    command: bun add @faker-js/faker
platforms:
  - Browser
  - Node.js
related:
  - libraries/fast-check
---

## How it works

Values are random, so a test should pass in the ones it checks. `seed` repeats the same series, and `setDefaultRefDate` does the same for dates that are relative to today. Import a locale-specific instance to get names and addresses from one country. Never use it for passwords or tokens, because its numbers can be predicted.

## Example

```ts
import { faker } from "@faker-js/faker";

interface Customer {
  id: string;
  name: string;
  email: string;
  joined: Date;
}

faker.seed(42);

export function createCustomer(changes: Partial<Customer> = {}): Customer {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    id: faker.string.uuid(),
    name: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName, provider: "example.com" }),
    joined: faker.date.past({ years: 2 }),
    ...changes,
  };
}

const customers = faker.helpers.multiple(() => createCustomer(), { count: 50 });
console.log(customers[0]);
```
