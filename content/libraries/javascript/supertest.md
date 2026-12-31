---
title: SuperTest
summary: Tests a Node.js HTTP server by sending it requests and checking the answers.
category: testing-and-quality
subcategory: api-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 7.3.2
released: 2026-11-07
verified: 2026-12-31
supportedVersions: Node.js >=14.18.0
repositoryUrl: https://github.com/forwardemail/supertest
documentationUrl: https://github.com/forwardemail/supertest#readme
purpose: SuperTest starts your app on a free port for each test and sends real HTTP requests, so routing, middleware and error handling are all covered.
solves:
  - Starting a server by hand before the tests
  - Testing handlers with made-up request objects
useCases:
  - Tests for Express and Koa APIs
  - Checking status codes and headers of any Node.js server
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - express
tags:
  - testing
  - http
  - api
packages:
  - manager: npm
    name: supertest
installation:
  - label: npm
    command: npm install supertest
  - label: pnpm
    command: pnpm add supertest
  - label: Yarn
    command: yarn add supertest
  - label: Bun
    command: bun add supertest
dependencies:
  - methods
  - superagent
  - cookie-signature
platforms:
  - Node.js
related:
  - libraries/express
---

## How it works

Pass the app itself rather than a running server, and export it from a file that doesn't call `listen`. Expectations about status and headers are chained; the response can also be awaited and checked with any test runner. `request.agent` keeps cookies between requests.

## Example

```ts
import express from "express";
import request from "supertest";
import { expect, test } from "vitest";

const app = express().use(express.json());
app.post("/tasks", (req, res) => {
  const { title } = req.body as { title?: string };
  if (!title) {
    res.status(422).json({ error: "A title is required" });
    return;
  }
  res.status(201).json({ id: 1, title });
});

test("creates a task", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "Write tests" })
    .expect("Content-Type", /json/)
    .expect(201);
  expect(response.body).toEqual({ id: 1, title: "Write tests" });
});

test("refuses a task without a title", async () => {
  await request(app).post("/tasks").send({}).expect(422, { error: "A title is required" });
});
```
