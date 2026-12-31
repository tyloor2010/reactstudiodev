---
title: Pino
summary: A fast logger for Node.js that writes one JSON object per line.
category: backend-development
subcategory: logging
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 10.4.0
released: 2026-10-02
verified: 2026-12-31
repositoryUrl: https://github.com/pinojs/pino
websiteUrl: https://getpino.io
documentationUrl: https://getpino.io
purpose: Pino writes structured logs with little cost to the running app. Formatting and sending them elsewhere happens in a separate thread or process.
solves:
  - Logs that can't be searched by field
  - Logging that slows down a busy server
  - Passwords that end up in logs
useCases:
  - Web servers and workers
  - Sending logs to a central system
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - logging
  - performance
packages:
  - manager: npm
    name: pino
installation:
  - label: npm
    command: npm install pino
  - label: pnpm
    command: pnpm add pino
  - label: Yarn
    command: yarn add pino
  - label: Bun
    command: bun add pino
dependencies:
  - sonic-boom
  - atomic-sleep
  - real-require
  - thread-stream
  - "@pinojs/redact"
  - process-warning
  - on-exit-leak-free
  - pino-std-serializers
  - safe-stable-stringify
  - quick-format-unescaped
  - pino-abstract-transport
platforms:
  - Node.js
alternatives:
  - libraries/winston
---

## How it works

Pass an object first and a message second; the object's fields become searchable. `child` creates a logger that repeats fields such as a request ID. `redact` hides values by path. For readable output while developing, use the `pino-pretty` package.

## Example

```ts
import pino from "pino";

const logger = pino({
  level: process.env["LOG_LEVEL"] ?? "info",
  redact: ["user.password", "headers.authorization"],
});

export function handleOrder(orderId: string) {
  const log = logger.child({ orderId });
  log.info({ items: 3 }, "order received");
  try {
    throw new Error("Card declined");
  } catch (error) {
    log.error({ err: error }, "payment failed");
  }
}

handleOrder("A-1042");
logger.info({ user: { name: "Mona", password: "hidden" } }, "signed in");
```
