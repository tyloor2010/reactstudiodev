---
title: node-cron
summary: Runs functions in a Node.js process on a cron schedule.
category: backend-development
subcategory: scheduling
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: ISC
version: 4.7.0
released: 2026-12-28
verified: 2026-12-31
supportedVersions: Node.js >=20
repositoryUrl: https://github.com/node-cron/node-cron
websiteUrl: https://nodecron.com
documentationUrl: https://nodecron.com
purpose: node-cron keeps a timer inside your running app and calls a function at the times a cron expression describes, in any time zone.
solves:
  - Setting up system cron for one small task
  - Schedules that must follow a certain time zone
useCases:
  - Nightly cleanup
  - Refreshing a cache every few minutes
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - scheduling
  - cron
packages:
  - manager: npm
    name: node-cron
installation:
  - label: npm
    command: npm install node-cron
  - label: pnpm
    command: pnpm add node-cron
  - label: Yarn
    command: yarn add node-cron
  - label: Bun
    command: bun add node-cron
platforms:
  - Node.js
alternatives:
  - libraries/bullmq
---

## How it works

The schedule lives in memory: a run that falls while the app is down is skipped, and each copy of the app runs its own. For work that must happen exactly once across servers, use a queue such as BullMQ. An optional sixth field at the start sets seconds.

## Example

```ts
import cron from "node-cron";

let running = false;

cron.schedule(
  "30 2 * * *",
  async () => {
    if (running) return;
    running = true;
    try {
      console.log("Removing expired sessions");
    } finally {
      running = false;
    }
  },
  { timezone: "Africa/Cairo" },
);
```
