---
title: Apollo Client
summary: A GraphQL client that stores results in a normalized cache and keeps every component in step.
category: frontend-development
subcategory: data-fetching
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.3.12
released: 2026-12-18
verified: 2026-12-31
supportedVersions: rxjs ^7.3.0, graphql ^16.0.0 || ^17.0.0
repositoryUrl: https://github.com/apollographql/apollo-client
websiteUrl: https://www.apollographql.com/docs/react/
documentationUrl: https://www.apollographql.com/docs/react
purpose: Apollo Client sends GraphQL operations and stores each returned object once, by type and ID. When a mutation returns an updated object, every query that contains it shows the new value.
solves:
  - The same record shown with different values on one screen
  - Fetching data that is already in memory
  - Loading, error and pagination state for GraphQL
useCases:
  - Apps whose backend is a GraphQL API
  - Screens that share many records
  - Lists with cursor-based pagination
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
    name: "@apollo/client"
installation:
  - label: npm
    command: npm install @apollo/client
  - label: pnpm
    command: pnpm add @apollo/client
  - label: Yarn
    command: yarn add @apollo/client
  - label: Bun
    command: bun add @apollo/client
dependencies:
  - tslib
  - optimism
  - "@wry/trie"
  - "@wry/caches"
  - graphql-tag
  - "@wry/equality"
  - "@graphql-typed-document-node/core"
alternatives:
  - libraries/urql
  - libraries/tanstack-query
  - libraries/swr
---

## How it works

The cache breaks a response into objects keyed by `__typename` and `id`, and queries hold references to them. That is why including `id` in each selection matters. A fetch policy decides whether a query trusts the cache or asks the server. Links form a chain that every operation passes through, which is where authentication and retries belong.

## Example

```tsx
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider, useQuery } from "@apollo/client/react";

const client = new ApolloClient({
  link: new HttpLink({ uri: "/graphql" }),
  cache: new InMemoryCache(),
});

const BOOKS = gql`
  query Books {
    books {
      id
      title
    }
  }
`;

interface BooksData {
  books: { id: string; title: string }[];
}

function BookList() {
  const { data, loading, error } = useQuery<BooksData>(BOOKS);
  if (loading) return <p>Loading</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return (
    <ul>
      {data?.books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}

export function App() {
  return (
    <ApolloProvider client={client}>
      <BookList />
    </ApolloProvider>
  );
}
```
