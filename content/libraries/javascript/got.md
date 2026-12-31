---
title: Got
summary: An HTTP client for Node.js with retries, pagination, streams and detailed timing.
category: backend-development
subcategory: http-clients
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 16.3.2
released: 2026-12-13
verified: 2026-12-31
supportedVersions: Node.js >=22
repositoryUrl: https://github.com/sindresorhus/got
documentationUrl: https://github.com/sindresorhus/got#documentation
purpose: Got is made for server code. It retries failed requests, follows paginated APIs, reuses connections and can stream large bodies, on top of Node's own HTTP modules.
solves:
  - Reading every page of a paginated API
  - Requests that hang because no timeout covers the whole call
  - Downloading large files without filling memory
useCases:
  - Scripts that collect data from APIs
  - Server-to-server calls
  - Streaming downloads to disk
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - networking
  - streams
packages:
  - manager: npm
    name: got
installation:
  - label: npm
    command: npm install got
  - label: pnpm
    command: pnpm add got
  - label: Yarn
    command: yarn add got
  - label: Bun
    command: bun add got
dependencies:
  - keyv
  - type-fest
  - chunk-data
  - byte-counter
  - responselike
  - lowercase-keys
  - "@sindresorhus/is"
  - cacheable-request
  - uint8array-extras
  - decompress-response
platforms:
  - Node.js
alternatives:
  - libraries/axios
  - libraries/ky
---

## How it works

A request resolves to a response, and `.json()` or `.text()` gives the body directly. Error statuses throw an `HTTPError`. Timeouts can be set for each phase, such as connecting or receiving, or for the whole request. `got.extend` creates an instance with defaults and hooks. The package is an ES module, so CommonJS projects load it with a dynamic import.

## Example

`got.paginate` follows the `Link` header until there are no more pages.

```ts
import got from "got";

interface Release {
  tag_name: string;
  published_at: string;
}

const releases = got.paginate<Release>("https://api.github.com/repos/nodejs/node/releases", {
  searchParams: { per_page: 50 },
  timeout: { request: 10_000 },
  retry: { limit: 2 },
  pagination: { countLimit: 120 },
});

for await (const release of releases) {
  console.log(release.tag_name, release.published_at);
}
```

## Going further

```ts
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import got from "got";

export async function download(url: string, file: string) {
  await pipeline(got.stream(url), createWriteStream(file));
}
```
