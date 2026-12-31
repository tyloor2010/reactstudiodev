---
title: node-postgres
summary: The PostgreSQL driver most Node.js tools build on, with pooling, parameters and streaming.
category: database-engineering
subcategory: database-drivers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 8.23.1
released: 2026-09-30
verified: 2026-12-31
supportedVersions: Node.js >= 16.0.0
repositoryUrl: https://github.com/brianc/node-postgres
documentationUrl: https://node-postgres.com
purpose: node-postgres connects to PostgreSQL and runs SQL you write yourself. Many object mappers and query builders use it underneath.
solves:
  - Opening a new connection for every request
  - SQL injection through joined strings
useCases:
  - Services that prefer plain SQL
  - The driver behind another query tool
  - Listening for database notifications
languages:
  - typescript
  - javascript
technologies:
  - postgresql
  - nodejs
tags:
  - postgresql
  - database
  - sql
packages:
  - manager: npm
    name: pg
installation:
  - label: npm
    command: npm install pg
  - label: pnpm
    command: pnpm add pg
  - label: Yarn
    command: yarn add pg
  - label: Bun
    command: bun add pg
dependencies:
  - pgpass
  - pg-pool
  - pg-types
  - pg-protocol
  - pg-cloudflare
  - pg-connection-string
platforms:
  - Node.js
alternatives:
  - libraries/kysely
  - libraries/drizzle-orm
---

## How it works

Use one `Pool` per process and pass values as parameters. A transaction needs a single client: take it from the pool and always release it, even after an error. PostgreSQL's `bigint` and `numeric` arrive as strings, because JavaScript numbers can't hold every value.

## Example

```ts
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env["DATABASE_URL"], max: 10 });

export async function reserve(productId: number, quantity: number) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query<{ stock: number }>(
      "UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2 RETURNING stock",
      [productId, quantity],
    );
    if (rows.length === 0) throw new Error("Not enough stock");
    await client.query("INSERT INTO reservations (product_id, quantity) VALUES ($1, $2)", [
      productId,
      quantity,
    ]);
    await client.query("COMMIT");
    return rows[0]?.stock;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
```
