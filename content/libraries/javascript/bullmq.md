---
title: BullMQ
summary: A job queue for Node.js on Redis, with retries, delays, priorities and repeated jobs.
category: backend-development
subcategory: background-jobs
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.9.11
released: 2026-12-30
verified: 2026-12-31
supportedVersions: Node.js >=14.18.0
repositoryUrl: https://github.com/taskforcesh/bullmq
websiteUrl: https://bullmq.io/
documentationUrl: https://docs.bullmq.io
purpose: BullMQ moves slow work out of a web request. One process adds jobs to Redis and another runs them, so work survives a restart.
solves:
  - Requests that wait for slow work
  - Work lost when a server restarts
  - Limiting how often an outside service is called
useCases:
  - Sending email
  - Processing images and video
  - Scheduled reports
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - redis
tags:
  - queue
  - jobs
  - redis
packages:
  - manager: npm
    name: bullmq
installation:
  - label: npm
    command: npm install bullmq
  - label: pnpm
    command: pnpm add bullmq
  - label: Yarn
    command: yarn add bullmq
  - label: Bun
    command: bun add bullmq
dependencies:
  - tslib
  - semver
  - msgpackr
  - cron-parser
  - node-abort-controller
platforms:
  - Node.js
alternatives:
  - libraries/node-cron
related:
  - libraries/ioredis
---

## How it works

A `Queue` adds jobs and a `Worker` runs them; they usually live in different processes. A job that throws is retried according to its options. A job may run more than once after a crash, so make its effect safe to repeat. Redis must be set to never evict keys, or waiting jobs can disappear.

## Example

```ts
import { Queue, Worker } from "bullmq";

const connection = { host: "localhost", port: 6379 };

interface Receipt {
  orderId: string;
  email: string;
}

const receipts = new Queue<Receipt>("receipts", { connection });

export function queueReceipt(receipt: Receipt) {
  return receipts.add("send", receipt, {
    jobId: `receipt-${receipt.orderId}`,
    attempts: 5,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 1000,
  });
}

const worker = new Worker<Receipt>(
  "receipts",
  async (job) => {
    console.log(`Sending order ${job.data.orderId} to ${job.data.email}`);
  },
  { connection, concurrency: 5 },
);
worker.on("failed", (job, error) => console.error(job?.id, error.message));
```
