---
title: Retry with exponential backoff
summary: Repeats a failing operation a few times, waiting longer each time, with a random part to spread the load.
category: networking
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: intermediate
filename: retry.ts
languages: [typescript]
tags: [networking, http, reliability]
related: [snippets/fetch-with-timeout]
---
```typescript
interface RetryOptions {
  attempts?: number;
  baseMs?: number;
  maxMs?: number;
}

export async function retry<T>(
  operation: () => Promise<T>,
  { attempts = 4, baseMs = 250, maxMs = 5_000 }: RetryOptions = {},
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= attempts) throw error;
      const ceiling = Math.min(maxMs, baseMs * 2 ** (attempt - 1));
      await new Promise((resolve) => setTimeout(resolve, Math.random() * ceiling));
    }
  }
}
```

## How it works

The longest possible wait doubles after each failure, up to `maxMs`. A random wait keeps many clients from retrying at the same moment.

## Example

```typescript
const books = await retry(() => fetchJson("https://example.com/books.json"));
```

## When not to use it

Repeat only operations that are safe to run twice. Retrying a payment or a sign-up can create duplicates.
