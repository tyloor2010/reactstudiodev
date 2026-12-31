---
title: Knex.js
summary: A SQL query builder for Node.js with migrations, seeds and transactions.
category: database-engineering
subcategory: query-builders
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.3.0
released: 2026-06-26
verified: 2026-12-31
supportedVersions: Node.js >=16
repositoryUrl: https://github.com/knex/knex
websiteUrl: https://knexjs.org/
documentationUrl: https://knexjs.org/guide/
purpose: Knex builds SQL for several databases with one API, and includes a command-line tool for changing the database structure over time.
solves:
  - Different SQL dialects
  - Tracking changes to a database structure
useCases:
  - Node.js services with a relational database
  - Migrations for a project that uses another query tool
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
  - migrations
  - database
packages:
  - manager: npm
    name: knex
installation:
  - label: npm
    command: npm install knex
  - label: pnpm
    command: pnpm add knex
  - label: Yarn
    command: yarn add knex
  - label: Bun
    command: bun add knex
dependencies:
  - colorette
  - commander
  - debug
  - escalade
  - esm
  - get-package-type
  - getopts
  - interpret
  - lodash
  - pg-connection-string
  - rechoir
  - resolve-from
platforms:
  - Node.js
alternatives:
  - libraries/kysely
  - libraries/drizzle-orm
---

## How it works

A query runs when it is awaited. Use `transaction` to make several statements succeed or fail together; throwing inside it undoes them. Never build `raw` SQL from user input without bindings. The library also manages a pool of connections, which `destroy` closes.

## Example

```ts
import knex from "knex";

const db = knex({ client: "pg", connection: process.env["DATABASE_URL"] });

export async function transfer(from: number, to: number, amount: number) {
  await db.transaction(async (trx) => {
    const changed = await trx("accounts")
      .where({ id: from })
      .andWhere("balance", ">=", amount)
      .decrement("balance", amount);
    if (changed !== 1) throw new Error("There isn't enough money in this account");
    await trx("accounts").where({ id: to }).increment("balance", amount);
    await trx("transfers").insert({ from_id: from, to_id: to, amount });
  });
}
```
