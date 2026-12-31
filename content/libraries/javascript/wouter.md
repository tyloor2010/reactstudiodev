---
title: Wouter
summary: A tiny router for React and Preact with a hook-based API.
category: frontend-development
subcategory: routing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Unlicense
version: 3.13.0
released: 2026-09-30
verified: 2026-12-31
supportedVersions: react >=16.8.0
repositoryUrl: https://github.com/molefrog/wouter
documentationUrl: https://github.com/molefrog/wouter#readme
purpose: "Wouter offers the parts of routing that small apps use: matching, links, parameters and redirects. It needs no provider at the top of the app."
solves:
  - Adding a large router to a small app
  - Reading and changing the address from a hook
useCases:
  - Small single-page apps and widgets
  - Preact apps
  - Prototypes that may grow later
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - routing
  - navigation
  - lightweight
packages:
  - manager: npm
    name: wouter
installation:
  - label: npm
    command: npm install wouter
  - label: pnpm
    command: pnpm add wouter
  - label: Yarn
    command: yarn add wouter
  - label: Bun
    command: bun add wouter
dependencies:
  - regexparam
  - use-sync-external-store
alternatives:
  - libraries/react-router
  - libraries/tanstack-router
---

## How it works

`Switch` renders the first `Route` that matches. Parameters from a pattern such as `/users/:id` arrive as `params`. `useLocation` returns the current path and a function to change it, much like `useState`. Data loading is left to other libraries.

## Example

```tsx
import { Link, Route, Switch, useLocation } from "wouter";

function User({ id }: { id: string }) {
  const [, navigate] = useLocation();
  return (
    <>
      <h1>User {id}</h1>
      <button type="button" onClick={() => navigate("/", { replace: true })}>
        Close
      </button>
    </>
  );
}

export function App() {
  return (
    <Switch>
      <Route path="/">
        <Link href="/users/42">Open user 42</Link>
      </Route>
      <Route path="/users/:id">{(params) => <User id={params.id} />}</Route>
      <Route>Page not found</Route>
    </Switch>
  );
}
```
