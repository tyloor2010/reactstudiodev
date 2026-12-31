---
title: Kysely
summary: A SQL query builder for TypeScript that checks table names, columns and results.
category: database-engineering
subcategory: query-builders
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.29.10
released: 2026-12-17
verified: 2026-12-31
supportedVersions: Node.js >=22.0.0
repositoryUrl: https://github.com/kysely-org/kysely
websiteUrl: https://kysely.dev
documentationUrl: https://kysely.dev/docs/getting-started
purpose: Kysely builds SQL from a TypeScript description of your database. It doesn't manage models or connections beyond that, so what you write is what runs.
solves:
  - Misspelled columns found only at runtime
  - SQL strings joined together by hand
useCases:
  - Complex reports
  - Projects that want typed SQL without an object mapper
languages:
  - typescript
  - javascript
technologies:
  - postgresql
  - mysql
  - sqlite
  - nodejs
tags:
  - sql
  - types
  - database
packages:
  - manager: npm
    name: kysely
installation:
  - label: npm
    command: npm install kysely
  - label: pnpm
    command: pnpm add kysely
  - label: Yarn
    command: yarn add kysely
  - label: Bun
    command: bun add kysely
alternatives:
  - libraries/drizzle-orm
  - libraries/knex
---

## How it works

The database is described by an interface with one entry per table. `Generated` marks columns the database fills in, so inserts may leave them out. Each call returns a new query, so conditions can be added step by step. Other tools can generate the interface from an existing database.

## Example

```ts
import { Kysely, PostgresDialect, type Generated } from "kysely";
import { Pool } from "pg";

interface Database {
  orders: {
    id: Generated<number>;
    customer: string;
    total: number;
    created_at: Generated<Date>;
  };
}

const db = new Kysely<Database>({
  dialect: new PostgresDialect({
    pool: new Pool({ connectionString: process.env["DATABASE_URL"] }),
  }),
});

export async function topCustomers(since: Date, minimum?: number) {
  let query = db
    .selectFrom("orders")
    .select(({ fn }) => ["customer", fn.sum<string>("total").as("spent")])
    .where("created_at", ">=", since)
    .groupBy("customer")
    .orderBy("spent", "desc")
    .limit(10);
  if (minimum !== undefined) query = query.where("total", ">=", minimum);
  return query.execute();
}
```
