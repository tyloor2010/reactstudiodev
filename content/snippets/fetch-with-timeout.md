---
title: Fetch JSON with a timeout
summary: A small wrapper around fetch that gives up after a set time and treats error responses as errors.
category: networking
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: beginner
filename: fetch-json.ts
languages: [typescript]
tags: [http, networking, data-fetching]
related: [knowledge/rest-api, snippets/retry-with-backoff]
---
```typescript
export async function fetchJson(
  url: string,
  init: RequestInit = {},
  timeoutMs = 10_000,
): Promise<unknown> {
  const timeout = AbortSignal.timeout(timeoutMs);
  const signal = init.signal ? AbortSignal.any([init.signal, timeout]) : timeout;

  const response = await fetch(url, { ...init, signal });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} from ${url}`);
  }
  return response.json();
}
```

## How it works

`fetch` succeeds even when the server answers 404 or 500, so the wrapper checks `response.ok`. The abort signal stops the request when time runs out. Your own signal still works, because `AbortSignal.any` listens to both.

## Why the result is `unknown`

The compiler cannot know what a server will send. Check the data before you use it, for example with a schema library.
