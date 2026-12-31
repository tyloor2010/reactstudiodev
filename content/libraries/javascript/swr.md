---
title: SWR
summary: A React hook for loading remote data that shows the cached copy first and refreshes it in the background.
category: frontend-development
subcategory: data-fetching
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.5.1
released: 2026-08-12
verified: 2026-12-31
supportedVersions: react ^16.11.0 || ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/vercel/swr
websiteUrl: https://swr.vercel.app
documentationUrl: https://swr.vercel.app
purpose: SWR connects a component to a remote resource by a key. It shares one request between components with the same key, returns cached data at once, and revalidates when the window regains focus or the network returns.
solves:
  - Loading and error state written again in every component
  - Several components requesting the same data
  - Data that goes stale while a tab stays open
useCases:
  - Dashboards that should stay fresh
  - Profile and settings data shown in several places
  - Lists that update immediately after an edit
languages:
  - typescript
  - javascript
technologies:
  - react
  - nextjs
tags:
  - data-fetching
  - cache
  - hooks
packages:
  - manager: npm
    name: swr
installation:
  - label: npm
    command: npm install swr
  - label: pnpm
    command: pnpm add swr
  - label: Yarn
    command: yarn add swr
  - label: Bun
    command: bun add swr
dependencies:
  - dequal
  - use-sync-external-store
alternatives:
  - libraries/tanstack-query
  - libraries/apollo-client
  - libraries/urql
---

## How it works

The name comes from the HTTP `stale-while-revalidate` strategy. The first argument of `useSWR` is the cache key and is also passed to the fetcher. A key of `null` pauses the request, which is how one request waits for another. `mutate` changes the cached value or asks for a fresh one.

## Example

```tsx
import useSWR from "swr";

interface User {
  name: string;
  email: string;
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The server answered ${response.status}`);
  return response.json() as Promise<T>;
}

export function Profile({ id }: { id: string | null }) {
  const { data, error, isLoading } = useSWR<User, Error>(id ? `/api/users/${id}` : null, getJson);

  if (error) return <p role="alert">{error.message}</p>;
  if (isLoading || !data) return <p>Loading</p>;
  return (
    <p>
      {data.name}, {data.email}
    </p>
  );
}
```

## Going further

`useSWRMutation` runs only when you call `trigger`, then refreshes the same key.

```tsx
import useSWRMutation from "swr/mutation";

async function rename(url: string, { arg }: { arg: string }) {
  await fetch(url, { method: "PATCH", body: JSON.stringify({ name: arg }) });
}

export function RenameButton({ id }: { id: string }) {
  const { trigger, isMutating } = useSWRMutation(`/api/users/${id}`, rename);
  return (
    <button type="button" disabled={isMutating} onClick={() => void trigger("Mona")}>
      Rename
    </button>
  );
}
```
