---
title: Helmet
summary: Sets HTTP response headers that switch on protections built into browsers.
category: backend-development
subcategory: backend-security
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.0.0
released: 2026-12-09
verified: 2026-12-31
supportedVersions: Node.js >=22.0.0
repositoryUrl: https://github.com/helmetjs/helmet
websiteUrl: https://helmet.js.org/
documentationUrl: https://helmet.js.org
purpose: Helmet adds a set of security headers to every response of an Express app, with defaults that can be changed one by one.
solves:
  - Missing security headers
  - Remembering the syntax of a Content Security Policy
useCases:
  - Express apps that serve HTML
  - Limiting which scripts a page may run
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - express
tags:
  - security
  - http-headers
packages:
  - manager: npm
    name: helmet
installation:
  - label: npm
    command: npm install helmet
  - label: pnpm
    command: pnpm add helmet
  - label: Yarn
    command: yarn add helmet
  - label: Bun
    command: bun add helmet
platforms:
  - Node.js
related:
  - knowledge/cross-site-scripting
  - knowledge/middleware
  - tools/zap
  - libraries/express
---

## Usage

```javascript
import express from "express";
import helmet from "helmet";

const app = express();

app.use(helmet());

app.get("/", (request, response) => {
  response.send("Hello");
});

app.listen(3000);
```

## Good to know

One of the headers is a Content Security Policy, which limits where scripts and images can load from. If something on your page stops loading after you add Helmet, look at that policy first.
