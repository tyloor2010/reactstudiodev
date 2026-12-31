---
title: Koa
summary: A small Node.js web framework where middleware is async functions wrapped around each other.
category: backend-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.3.1
released: 2026-12-17
verified: 2026-12-31
supportedVersions: Node.js >= 18
repositoryUrl: https://github.com/koajs/koa
websiteUrl: https://koajs.com
documentationUrl: https://koajs.com
purpose: Koa was started by the team behind Express. It contains only a core, and features such as routing and body parsing are separate packages.
solves:
  - Running code both before and after a handler
  - Error handling across async middleware
useCases:
  - Services that choose each part themselves
  - Proxies and small APIs
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - web-server
  - middleware
packages:
  - manager: npm
    name: koa
installation:
  - label: npm
    command: npm install koa
  - label: pnpm
    command: pnpm add koa
  - label: Yarn
    command: yarn add koa
  - label: Bun
    command: bun add koa
dependencies:
  - vary
  - fresh
  - accepts
  - cookies
  - destroy
  - type-is
  - parseurl
  - statuses
  - delegates
  - encodeurl
  - mime-types
  - escape-html
platforms:
  - Node.js
alternatives:
  - libraries/express
  - libraries/fastify
  - libraries/hono
---

## How it works

Each middleware receives the context and `next`. Awaiting `next` runs everything after it, and control then returns, which makes timing and error handling simple. The response is whatever `ctx.body` holds at the end: text, JSON, a stream or nothing.

## Example

```ts
import Koa from "koa";

const app = new Koa();

app.use(async (ctx, next) => {
  const started = performance.now();
  try {
    await next();
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: "Something went wrong" };
    ctx.app.emit("error", error, ctx);
  } finally {
    ctx.set("X-Response-Time", `${Math.round(performance.now() - started)}ms`);
  }
});

app.use((ctx) => {
  if (ctx.path !== "/health") return;
  ctx.body = { status: "ok", uptime: process.uptime() };
});

app.listen(3000);
```
