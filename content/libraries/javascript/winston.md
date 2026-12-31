---
title: Winston
summary: A Node.js logger that sends each message to several destinations in different formats.
category: backend-development
subcategory: logging
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.19.0
released: 2025-12-07
verified: 2026-12-31
supportedVersions: Node.js >= 12.0.0
repositoryUrl: https://github.com/winstonjs/winston
documentationUrl: https://github.com/winstonjs/winston#readme
purpose: Winston separates the message, its format and its destination. One logger can write readable text to the terminal and JSON to a file.
solves:
  - Different log formats for development and production
  - Sending only errors to a separate file
useCases:
  - Apps that log to several places
  - Older projects that already use it
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - logging
packages:
  - manager: npm
    name: winston
installation:
  - label: npm
    command: npm install winston
  - label: pnpm
    command: pnpm add winston
  - label: Yarn
    command: yarn add winston
  - label: Bun
    command: bun add winston
dependencies:
  - async
  - logform
  - one-time
  - is-stream
  - stack-trace
  - triple-beam
  - "@colors/colors"
  - readable-stream
  - "@dabh/diagnostics"
  - winston-transport
  - safe-stable-stringify
platforms:
  - Node.js
alternatives:
  - libraries/pino
---

## How it works

A transport is a destination with its own level and format. Formats are combined in order, so `timestamp` must come before the one that prints. `errors({ stack: true })` is needed to keep the stack of an error.

## Example

```ts
import winston from "winston";

const { combine, colorize, errors, json, printf, timestamp } = winston.format;

const logger = winston.createLogger({
  level: "info",
  format: combine(errors({ stack: true }), timestamp(), json()),
  defaultMeta: { service: "orders" },
  transports: [
    new winston.transports.File({ filename: "errors.log", level: "error" }),
    new winston.transports.Console({
      format: combine(
        colorize(),
        printf(({ level, message, timestamp }) => `${timestamp} ${level} ${message}`),
      ),
    }),
  ],
});

logger.info("Server started", { port: 3000 });
logger.error("Could not save the order", { orderId: "A-1042" });
```
