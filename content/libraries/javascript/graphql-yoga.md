---
title: GraphQL Yoga
summary: A GraphQL server with subscriptions, file uploads and a built-in explorer page.
category: backend-development
subcategory: graphql
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.2.1
released: 2026-12-23
verified: 2026-12-31
supportedVersions: Node.js >=22.15.0, graphql ^16.0.0 || ^17.0.0
repositoryUrl: https://github.com/graphql-hive/graphql-yoga
documentationUrl: https://the-guild.dev/graphql/yoga-server/docs
purpose: GraphQL Yoga serves a GraphQL schema over HTTP with sensible defaults. It works in any runtime that supports the standard Request and Response objects.
solves:
  - Setting up parsing, errors and an explorer for a GraphQL endpoint
  - Live updates over plain HTTP
useCases:
  - GraphQL APIs for web and mobile apps
  - Adding GraphQL to an existing server
languages:
  - typescript
  - javascript
technologies:
  - graphql
  - nodejs
tags:
  - graphql
  - api
  - subscriptions
packages:
  - manager: npm
    name: graphql-yoga
installation:
  - label: npm
    command: npm install graphql-yoga
  - label: pnpm
    command: pnpm add graphql-yoga
  - label: Yarn
    command: yarn add graphql-yoga
  - label: Bun
    command: bun add graphql-yoga
dependencies:
  - tslib
  - lru-cache
  - "@envelop/core"
  - "@whatwg-node/fetch"
  - "@whatwg-node/server"
  - "@graphql-hive/logger"
  - "@graphql-tools/utils"
  - "@graphql-tools/schema"
  - "@graphql-tools/executor"
  - "@envelop/instrumentation"
  - "@graphql-yoga/subscription"
  - "@whatwg-node/promise-helpers"
platforms:
  - Node.js
  - Deno
  - Bun
  - Edge runtimes
related:
  - libraries/apollo-client
  - libraries/urql
---

## How it works

`createSchema` joins type definitions with resolvers. The context is created for each request and is where the current user and database belong. Unexpected errors are hidden from clients; throw a `GraphQLError` for messages they should see. Plugins add caching, limits and authentication.

## Example

```ts
import { createServer } from "node:http";
import { GraphQLError } from "graphql";
import { createSchema, createYoga } from "graphql-yoga";

const books = [{ id: "1", title: "Palace Walk", year: 1956 }];

const yoga = createYoga({
  schema: createSchema({
    typeDefs: /* GraphQL */ `
      type Book {
        id: ID!
        title: String!
        year: Int!
      }
      type Query {
        book(id: ID!): Book!
      }
    `,
    resolvers: {
      Query: {
        book: (_parent, args: { id: string }) => {
          const book = books.find((item) => item.id === args.id);
          if (!book) throw new GraphQLError(`No book has the id ${args.id}`);
          return book;
        },
      },
    },
  }),
});

createServer(yoga).listen(4000, () => console.log("Open http://localhost:4000/graphql"));
```
