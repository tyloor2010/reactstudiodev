---
title: TanStack Query
summary: Fetches, caches and refreshes server data in React components, with loading and error states handled for you.
category: react
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "5.109.0"
supportedVersions: React 18 and 19
repositoryUrl: https://github.com/TanStack/query
websiteUrl: https://tanstack.com/query
documentationUrl: https://tanstack.com/query/latest/docs/framework/react/overview
languages: [typescript, javascript]
technologies: [react]
tags: [data-fetching, caching, state]
packages: [{ manager: npm, name: "@tanstack/react-query" }]
installation: [{ label: npm, command: npm install @tanstack/react-query }]
dependencies: ["@tanstack/query-core"]
platforms: [Browser, React Native]
related: [knowledge/declarative-ui, snippets/fetch-with-timeout, snippets/use-debounced-value]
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
