---
title: Fastify
summary: A web framework for Node.js with schema-based validation, built-in logging and a plugin system.
category: backend
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "5.12.10"
repositoryUrl: https://github.com/fastify/fastify
websiteUrl: https://fastify.dev
documentationUrl: https://fastify.dev/docs/latest/
languages: [javascript, typescript]
technologies: [nodejs]
tags: [http, web-server, validation]
packages: [{ manager: npm, name: fastify }]
installation: [{ label: npm, command: npm install fastify }]
dependencies: [avvio, find-my-way, fast-json-stringify]
platforms: [Node.js]
related: [knowledge/rest-api, knowledge/middleware, libraries/helmet]
---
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
