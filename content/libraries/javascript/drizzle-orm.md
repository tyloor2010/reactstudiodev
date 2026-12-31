---
title: Drizzle ORM
summary: Typed SQL queries for TypeScript that stay close to SQL itself.
category: database-engineering
subcategory: orms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 0.45.4
released: 2026-10-08
verified: 2026-12-31
repositoryUrl: https://github.com/drizzle-team/drizzle-orm
websiteUrl: https://orm.drizzle.team
documentationUrl: https://orm.drizzle.team/docs/overview
purpose: Drizzle describes tables in TypeScript and builds queries that read like SQL. The types of the results follow from the tables and the chosen columns.
solves:
  - Query results without types
  - Tools that hide the SQL that runs
useCases:
  - TypeScript apps on PostgreSQL, MySQL or SQLite
  - Serverless functions that need a small library
languages:
  - typescript
  - javascript
technologies:
  - postgresql
  - mysql
  - sqlite
  - nodejs
tags:
  - orm
  - sql
  - types
  - database
packages:
  - manager: npm
    name: drizzle-orm
installation:
  - label: npm
    command: npm install drizzle-orm
  - label: pnpm
    command: pnpm add drizzle-orm
  - label: Yarn
    command: yarn add drizzle-orm
  - label: Bun
    command: bun add drizzle-orm
alternatives:
  - libraries/kysely
  - libraries/mongoose
---

## How it works

The same table definitions serve queries and migrations, which the separate `drizzle-kit` package generates. You choose the database driver and pass it in. Values are always sent as parameters, including those inside the `sql` template.

## Example

```ts
import Database from "better-sqlite3";
import { desc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const authors = sqliteTable("authors", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
});
const books = sqliteTable("books", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  authorId: integer("author_id")
    .notNull()
    .references(() => authors.id),
});

const db = drizzle({ client: new Database("library.db") });

export const booksPerAuthor = db
  .select({ name: authors.name, total: sql<number>`count(${books.id})` })
  .from(authors)
  .leftJoin(books, eq(books.authorId, authors.id))
  .groupBy(authors.id)
  .orderBy(desc(sql`count(${books.id})`))
  .all();
```
