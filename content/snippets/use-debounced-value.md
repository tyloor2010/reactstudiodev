---
title: useDebouncedValue hook
summary: Waits until a value stops changing before passing it on, so a search box does not send a request for every key.
category: react-hooks
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: beginner
filename: use-debounced-value.ts
languages: [typescript]
technologies: [react]
tags: [performance, user-interface, state]
dependencies: [react]
related: [knowledge/declarative-ui, libraries/tanstack-query]
---
```typescript
import { useEffect, useState } from "react";

export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
```

## How it works

Each change starts a timer and cancels the previous one. The new value comes through only when a timer finishes, which means nothing changed for `delay` milliseconds.

## Example

```tsx
const [query, setQuery] = useState("");
const debouncedQuery = useDebouncedValue(query);

useEffect(() => {
  if (debouncedQuery) search(debouncedQuery);
}, [debouncedQuery]);
```
