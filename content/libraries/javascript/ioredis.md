---
title: ioredis
summary: A Redis client for Node.js with support for clusters, sentinels, pipelines and Lua scripts.
category: database-engineering
subcategory: redis
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.2.0
released: 2026-12-14
verified: 2026-12-31
supportedVersions: Node.js >=20.0.0
repositoryUrl: https://github.com/redis/ioredis
documentationUrl: https://github.com/redis/ioredis#readme
purpose: ioredis sends Redis commands and returns promises. It reconnects by itself and follows a cluster as it changes.
solves:
  - Many round trips for related commands
  - Reconnecting after Redis restarts
useCases:
  - Shared caches
  - Counters and rate limits
  - Locks and queues
languages:
  - typescript
  - javascript
technologies:
  - redis
  - nodejs
tags:
  - redis
  - cache
  - database
packages:
  - manager: npm
    name: ioredis
installation:
  - label: npm
    command: npm install ioredis
  - label: pnpm
    command: pnpm add ioredis
  - label: Yarn
    command: yarn add ioredis
  - label: Bun
    command: bun add ioredis
dependencies:
  - debug
  - denque
  - redis-errors
  - "@ioredis/commands"
  - standard-as-callback
platforms:
  - Node.js
related:
  - libraries/bullmq
---

## How it works

Commands sent while disconnected wait in a queue by default. `pipeline` sends several commands together, and `multi` also makes them run as one unit. A connection that subscribes to channels can't run other commands, so give it its own client. The project's own page recommends the `redis` package for new projects.

## Example

A limit of 100 calls per minute for each user.

```ts
import { Redis } from "ioredis";

const redis = new Redis(process.env["REDIS_URL"] ?? "redis://localhost:6379");

export async function allow(userId: string, limit = 100) {
  const minute = Math.floor(Date.now() / 60_000);
  const key = `limit:${userId}:${minute}`;
  const results = await redis.multi().incr(key).expire(key, 120).exec();
  const count = Number(results?.[0]?.[1] ?? 0);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}

console.log(await allow("mona"));
await redis.quit();
```
