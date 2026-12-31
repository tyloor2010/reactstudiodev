---
title: React Router
summary: Routing for React, from links and nested pages to a full framework with loaders and server rendering.
category: frontend-development
subcategory: routing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 8.5.5
released: 2026-12-16
verified: 2026-12-31
supportedVersions: Node.js >=22.22.0, react >=19.2.7
repositoryUrl: https://github.com/remix-run/react-router
documentationUrl: https://reactrouter.com/home
purpose: React Router matches the address to nested components. It can be used as simple components, as a data router with loaders and actions, or as a framework with a Vite plugin.
solves:
  - Showing the right screen for an address without reloading the page
  - Loading data before a page appears
  - Layouts shared by a group of pages
useCases:
  - Single-page apps with nested layouts
  - Pages whose data depends on the address
  - Full-stack React apps in framework mode
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - routing
  - navigation
packages:
  - manager: npm
    name: react-router
installation:
  - label: npm
    command: npm install react-router
  - label: pnpm
    command: pnpm add react-router
  - label: Yarn
    command: yarn add react-router
  - label: Bun
    command: bun add react-router
dependencies:
  - cookie-es
  - "@remix-run/route-pattern"
alternatives:
  - libraries/tanstack-router
  - libraries/wouter
---

## How it works

Routes form a tree. A parent renders `Outlet` where its child should appear, so moving between children leaves the layout mounted. With `createBrowserRouter`, a route can have a `loader` that runs before it renders and an `action` that handles form submissions; after an action, the loaders on the page run again.

## Example

```tsx
import { Link, Outlet, RouterProvider, createBrowserRouter, useLoaderData } from "react-router";

interface Product {
  id: string;
  name: string;
}

async function loadProduct({ params }: { params: { id?: string } }): Promise<Product> {
  const response = await fetch(`/api/products/${params.id}`);
  if (!response.ok) throw new Response("Not found", { status: 404 });
  return response.json() as Promise<Product>;
}

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
      </nav>
      <Outlet />
    </>
  );
}

function ProductPage() {
  const product = useLoaderData<typeof loadProduct>();
  return <h1>{product.name}</h1>;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <p>This page could not be shown.</p>,
    children: [
      { index: true, element: <h1>Shop</h1> },
      { path: "products/:id", loader: loadProduct, element: <ProductPage /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
```
