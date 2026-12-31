---
title: Fastify
summary: A web framework for Node.js with schema-based validation, built-in logging and a plugin system.
category: backend-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.12.10
released: 2026-12-15
verified: 2026-12-31
repositoryUrl: https://github.com/fastify/fastify
websiteUrl: https://fastify.dev/
documentationUrl: https://fastify.dev/docs/latest/
purpose: Fastify routes HTTP requests and uses JSON Schema to check input and serialize output. Plugins keep parts of an app separate from each other.
solves:
  - Validating every request by hand
  - Slow serialization of large JSON responses
  - Middleware that leaks into unrelated routes
useCases:
  - JSON APIs
  - Services with strict input rules
  - Large servers split into plugins
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - web-server
  - validation
packages:
  - manager: npm
    name: fastify
installation:
  - label: npm
    command: npm install fastify
  - label: pnpm
    command: pnpm add fastify
  - label: Yarn
    command: yarn add fastify
  - label: Bun
    command: bun add fastify
dependencies:
  - pino
  - rfdc
  - avvio
  - semver
  - toad-cache
  - find-my-way
  - "@fastify/error"
  - process-warning
  - abstract-logging
  - light-my-request
  - secure-json-parse
  - "@fastify/proxy-addr"
platforms:
  - Node.js
alternatives:
  - libraries/express
  - libraries/hono
  - libraries/koa
  - libraries/nestjs
related:
  - knowledge/rest-api
  - knowledge/middleware
  - libraries/helmet
---

## How it works

Routes can carry a JSON Schema for the body, query and response. Fastify compiles the schemas once at start-up, refuses bad input before your code runs, and leaves undeclared fields out of responses. Everything else is a plugin with its own scope, so a hook or setting in one plugin doesn't affect its neighbours.

## Usage

```javascript
import Fastify from "fastify";

const app = Fastify({ logger: true });

app.get(
  "/books/:id",
  {
    schema: {
      params: {
        type: "object",
        properties: { id: { type: "integer" } },
      },
    },
  },
  async (request) => ({ id: request.params.id }),
);

await app.listen({ port: 3000 });
```

A request to `/books/abc` is rejected with status 400 before the handler runs, because `abc` is not an integer.
