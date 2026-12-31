---
title: Express
summary: A minimal web framework for Node.js built around routes and middleware.
category: backend-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.3.0
released: 2026-10-09
verified: 2026-12-31
supportedVersions: Node.js >= 18
repositoryUrl: https://github.com/expressjs/express
websiteUrl: https://expressjs.com/
documentationUrl: https://expressjs.com
purpose: Express maps addresses to functions and passes each request through a chain of middleware. It leaves the choice of database, templates and structure to you.
solves:
  - Handling routes and request bodies with Node's bare HTTP module
  - Sharing steps such as authentication between routes
useCases:
  - JSON APIs
  - Servers that need one of its many existing middleware packages
  - Learning how web servers work
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - express
tags:
  - http
  - web-server
  - middleware
packages:
  - manager: npm
    name: express
installation:
  - label: npm
    command: npm install express
  - label: pnpm
    command: pnpm add express
  - label: Yarn
    command: yarn add express
  - label: Bun
    command: bun add express
dependencies:
  - qs
  - depd
  - etag
  - once
  - send
  - vary
  - debug
  - fresh
  - cookie
  - router
  - accepts
  - type-is
platforms:
  - Node.js
alternatives:
  - libraries/fastify
  - libraries/koa
  - libraries/hono
  - libraries/nestjs
related:
  - libraries/helmet
  - libraries/multer
  - knowledge/middleware
---

## How it works

Middleware runs in the order it is added. Each function answers the request or calls `next` to pass it on. A function with four parameters handles errors and belongs at the end. Since version 5, a rejected promise in a handler goes to the error handler by itself.

## Example

```ts
import express, { type ErrorRequestHandler } from "express";

const app = express();
const books = new Map([["1", { id: "1", title: "The Trilogy" }]]);

app.use(express.json({ limit: "100kb" }));

app.get("/books/:id", (request, response) => {
  const book = books.get(request.params.id);
  if (!book) {
    response.status(404).json({ error: "No book has this id" });
    return;
  }
  response.json(book);
});

const onError: ErrorRequestHandler = (error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: "Something went wrong" });
};
app.use(onError);

app.listen(3000, () => console.log("Listening on http://localhost:3000"));
```
