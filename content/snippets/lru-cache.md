---
title: LRU cache
summary: A cache with a fixed size that drops the entry nobody has used for the longest time.
category: data-structures
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: intermediate
filename: lru-cache.ts
languages: [typescript]
tags: [caching, performance, algorithms]
related: [knowledge/big-o-notation]
---
```typescript
export class LruCache<K, V> {
  readonly #entries = new Map<K, V>();

  constructor(readonly capacity: number) {
    if (capacity < 1) throw new RangeError("capacity must be at least 1");
  }

  get(key: K): V | undefined {
    if (!this.#entries.has(key)) return undefined;
    const value = this.#entries.get(key) as V;
    this.#entries.delete(key);
    this.#entries.set(key, value);
    return value;
  }

  set(key: K, value: V): void {
    this.#entries.delete(key);
    this.#entries.set(key, value);
    if (this.#entries.size > this.capacity) {
      this.#entries.delete(this.#entries.keys().next().value as K);
    }
  }
}
```

## How it works

A JavaScript `Map` remembers the order in which keys were added. Reading an entry removes it and adds it again, which moves it to the end. The first key is therefore always the least recently used.

Reading and writing both take constant time on average.
