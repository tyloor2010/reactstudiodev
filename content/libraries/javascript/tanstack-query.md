---
title: TanStack Query
summary: Fetches, caches and refreshes server data in React, with retries, pagination and optimistic updates.
category: frontend-development
subcategory: data-fetching
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.109.0
released: 2026-12-27
verified: 2026-12-31
supportedVersions: react ^18 || ^19
repositoryUrl: https://github.com/TanStack/query
websiteUrl: https://tanstack.com/query
documentationUrl: https://tanstack.com/query/latest
purpose: TanStack Query treats server data as a cache with an age. It decides when a copy is fresh enough, when to fetch again, and which components to update.
solves:
  - Copying server data into a global store and keeping it current
  - Duplicate requests from several components
  - Lists that show old data after an edit
useCases:
  - Any React app that reads from an API
  - Infinite lists and paginated tables
  - Screens that must keep working on a poor connection
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - data-fetching
  - cache
  - hooks
packages:
  - manager: npm
    name: "@tanstack/react-query"
installation:
  - label: npm
    command: npm install @tanstack/react-query
  - label: pnpm
    command: pnpm add @tanstack/react-query
  - label: Yarn
    command: yarn add @tanstack/react-query
  - label: Bun
    command: bun add @tanstack/react-query
dependencies:
  - "@tanstack/query-core"
alternatives:
  - libraries/swr
  - libraries/apollo-client
  - libraries/redux-toolkit
related:
  - knowledge/declarative-ui
  - snippets/fetch-with-timeout
  - snippets/use-debounced-value
---

## Usage

Wrap the app in a provider once, then read data with `useQuery`.

```tsx
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Books />
    </QueryClientProvider>
  );
}

function Books() {
  const { data, error, isPending } = useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const response = await fetch("/api/books");
      if (!response.ok) throw new Error("Could not load the books");
      return (await response.json()) as { id: number; title: string }[];
    },
  });

  if (isPending) return <p>Loading…</p>;
  if (error) return <p>{error.message}</p>;
  return (
    <ul>
      {data.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}
```

## Good to know

The query key identifies the cached data. Put every value the request depends on in the key, such as an ID or a filter, so each combination is stored separately.
