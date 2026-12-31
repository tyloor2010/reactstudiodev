---
title: Hono
summary: A small web framework based on web standards that runs on Node.js, Deno, Bun and edge platforms.
category: backend-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.0.7
released: 2026-12-30
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/honojs/hono
websiteUrl: https://hono.dev
documentationUrl: https://hono.dev/docs/
purpose: Hono uses the standard Request and Response objects, so the same app runs on different JavaScript runtimes. Middleware for tasks such as CORS and tokens is included.
solves:
  - Rewriting a server to move between platforms
  - Large frameworks that start slowly on edge servers
useCases:
  - APIs on edge platforms
  - Small services
  - Typed clients shared with a front end
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - web-server
  - edge
packages:
  - manager: npm
    name: hono
installation:
  - label: npm
    command: npm install hono
  - label: pnpm
    command: pnpm add hono
  - label: Yarn
    command: yarn add hono
  - label: Bun
    command: bun add hono
platforms:
  - Node.js
  - Deno
  - Bun
  - Edge runtimes
alternatives:
  - libraries/express
  - libraries/fastify
  - libraries/koa
---

## How it works

A handler receives a context, `c`, with the request and helpers for answering. Anything with a `fetch` method can serve the app; on Node.js, the `@hono/node-server` package connects it to the HTTP server. Routes, parameters and validated input are typed, and `hc` uses those types to build a client.

## Example

```ts
import { Hono } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { cors } from "hono/cors";

const app = new Hono();

app.use("/api/*", cors({ origin: "https://app.example.com" }));
app.use("/api/admin/*", bearerAuth({ token: process.env["ADMIN_TOKEN"] ?? crypto.randomUUID() }));

app.get("/api/greeting/:name", (c) => c.json({ text: `Hello ${c.req.param("name")}` }));
app.delete("/api/admin/cache", (c) => c.body(null, 204));
app.notFound((c) => c.json({ error: "Not found" }, 404));

// No server is needed to test it.
const response = await app.request("/api/greeting/Mona");
console.log(await response.json()); // { text: "Hello Mona" }

export default app;
```
