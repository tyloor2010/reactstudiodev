---
title: TanStack Router
summary: A React router that type-checks links, path parameters and search parameters.
category: frontend-development
subcategory: routing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.172.1
released: 2026-12-23
verified: 2026-12-31
supportedVersions: Node.js >=20.19, react >=18.0.0 || >=19.0.0, react-dom >=18.0.0 || >=19.0.0
repositoryUrl: https://github.com/TanStack/router
websiteUrl: https://tanstack.com/router
documentationUrl: https://tanstack.com/router/latest
purpose: TanStack Router knows every route of an app at compile time. A link to a missing page or a wrong parameter is an error in the editor, and search parameters are treated as validated state.
solves:
  - Broken links found only by visitors
  - Parsing query strings by hand
  - Loading data late, after a page has rendered
useCases:
  - Dashboards with filters kept in the address
  - Large apps where routes change often
  - Apps that preload the next page on hover
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - routing
  - types
  - navigation
packages:
  - manager: npm
    name: "@tanstack/react-router"
installation:
  - label: npm
    command: npm install @tanstack/react-router
  - label: pnpm
    command: pnpm add @tanstack/react-router
  - label: Yarn
    command: yarn add @tanstack/react-router
  - label: Bun
    command: bun add @tanstack/react-router
dependencies:
  - "@tanstack/history"
  - "@tanstack/react-store"
  - "@tanstack/router-core"
alternatives:
  - libraries/react-router
  - libraries/wouter
---

## How it works

Registering the router in TypeScript's module declarations makes every `Link` aware of the route tree. `validateSearch` turns the raw query string into a typed object, and components read it with a hook. Loaders run in parallel before a route renders and have a built-in cache. Routes can be written in code, as here, or generated from files.

## Example

The page number lives in the address, so it survives a reload and can be shared.

```tsx
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({ component: Outlet });

const ordersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/orders",
  validateSearch: (search: Record<string, unknown>) => ({ page: Number(search["page"]) || 1 }),
  component: Orders,
});

function Orders() {
  const { page } = ordersRoute.useSearch();
  return (
    <>
      <h1>Orders, page {page}</h1>
      <Link to="/orders" search={{ page: page + 1 }}>
        Next page
      </Link>
    </>
  );
}

const router = createRouter({ routeTree: rootRoute.addChildren([ordersRoute]) });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return <RouterProvider router={router} />;
}
```
