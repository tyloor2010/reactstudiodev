---
title: better-sqlite3
summary: A synchronous SQLite library for Node.js.
category: database-engineering
subcategory: embedded-databases
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 13.2.0
released: 2026-11-14
verified: 2026-12-31
supportedVersions: Node.js >=22
repositoryUrl: https://github.com/WiseLibs/better-sqlite3
documentationUrl: https://github.com/WiseLibs/better-sqlite3/tree/master/docs
purpose: better-sqlite3 opens a SQLite file inside your process. Queries return directly instead of through promises, which is simple and fast for a local file.
solves:
  - Running a database server for a small app
  - Async code around queries that take microseconds
useCases:
  - Desktop and command-line apps
  - Small websites on one server
  - Tests
languages:
  - typescript
  - javascript
technologies:
  - sqlite
  - nodejs
tags:
  - sqlite
  - database
  - sql
packages:
  - manager: npm
    name: better-sqlite3
installation:
  - label: npm
    command: npm install better-sqlite3
  - label: pnpm
    command: pnpm add better-sqlite3
  - label: Yarn
    command: yarn add better-sqlite3
  - label: Bun
    command: bun add better-sqlite3
dependencies:
  - node-addon-api
platforms:
  - Node.js
alternatives:
  - libraries/node-postgres
---

## How it works

A prepared statement can be reused and offers `get`, `all`, `run` and `iterate`. `transaction` wraps a function so that everything inside succeeds or nothing does, and makes many inserts much faster. A slow query blocks the whole process, so move heavy work to a worker thread. WAL mode lets reads continue during a write.

## Example

```ts
import Database from "better-sqlite3";

const db = new Database("notes.db");
db.pragma("journal_mode = WAL");
db.exec("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)");

const insert = db.prepare<[string]>("INSERT INTO notes (text) VALUES (?)");
const search = db.prepare<[string], { id: number; text: string }>(
  "SELECT id, text FROM notes WHERE text LIKE '%' || ? || '%' ORDER BY id DESC",
);

const importNotes = db.transaction((texts: string[]) => {
  for (const text of texts) insert.run(text);
});

importNotes(["Buy coffee", "Call the bank", "Coffee with Omar"]);
console.log(search.all("offee"));
db.close();
```
