---
title: urql
summary: A lightweight GraphQL client whose features are added as separate exchanges.
category: frontend-development
subcategory: data-fetching
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.0.5
released: 2026-12-05
verified: 2026-12-31
supportedVersions: react >= 16.8.0, @urql/core ^6.0.0
repositoryUrl: https://github.com/urql-graphql/urql
websiteUrl: https://formidable.com/open-source/urql/docs/
documentationUrl: https://nearform.com/open-source/urql/docs/
purpose: urql starts with a small core that sends operations and caches whole results. Normalized caching, authentication and retries are added only when an app needs them.
solves:
  - A GraphQL client that is larger than the app needs
  - Changing how requests behave without forking the client
  - Refetching lists after a mutation
useCases:
  - Small and medium GraphQL apps
  - Adding GraphQL to one part of an existing app
  - Projects that want to grow into a normalized cache later
languages:
  - typescript
  - javascript
technologies:
  - react
  - graphql
tags:
  - graphql
  - cache
  - data-fetching
packages:
  - manager: npm
    name: urql
installation:
  - label: npm
    command: npm install urql
  - label: pnpm
    command: pnpm add urql
  - label: Yarn
    command: yarn add urql
  - label: Bun
    command: bun add urql
dependencies:
  - wonka
  - "@urql/core"
alternatives:
  - libraries/apollo-client
  - libraries/tanstack-query
---

## How it works

Operations flow through a pipeline of exchanges, each of which can change, answer or repeat them. The default `cacheExchange` stores a complete result per query and variables, and marks it outdated when a mutation touches a type it contains. `fetchExchange` sends what is left to the server and belongs last.

## Example

```tsx
import { Provider, cacheExchange, createClient, fetchExchange, gql, useQuery } from "urql";

const client = createClient({
  url: "/graphql",
  exchanges: [cacheExchange, fetchExchange],
  preferGetMethod: false,
});

const TASKS = gql<{ tasks: { id: string; title: string }[] }, { done: boolean }>`
  query Tasks($done: Boolean!) {
    tasks(done: $done) {
      id
      title
    }
  }
`;

function OpenTasks() {
  const [{ data, fetching, error }] = useQuery({ query: TASKS, variables: { done: false } });
  if (fetching) return <p>Loading</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return (
    <ul>
      {data?.tasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}

export function App() {
  return (
    <Provider value={client}>
      <OpenTasks />
    </Provider>
  );
}
```
