---
title: Axios
summary: An HTTP client for browsers and Node.js with interceptors, timeouts and automatic JSON handling.
category: backend-development
subcategory: http-clients
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.23.0
released: 2026-12-22
verified: 2026-12-31
repositoryUrl: https://github.com/axios/axios
websiteUrl: https://axios-http.com
documentationUrl: https://axios-http.com
purpose: Axios sends HTTP requests with the same API in the browser and in Node.js. It parses JSON, rejects on error status codes, and lets you change every request or response in one place.
solves:
  - Forgetting to check response.ok after fetch
  - Repeating the base address and headers in each request
  - Handling expired sessions in one place
useCases:
  - A shared API client for a web app
  - Uploads that need progress events
  - Server scripts that call other services
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - networking
packages:
  - manager: npm
    name: axios
installation:
  - label: npm
    command: npm install axios
  - label: pnpm
    command: pnpm add axios
  - label: Yarn
    command: yarn add axios
  - label: Bun
    command: bun add axios
dependencies:
  - form-data
  - follow-redirects
  - https-proxy-agent
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/ky
  - libraries/got
---

## How it works

`axios.create` makes a client with its own defaults. Interceptors run before a request leaves or after a response arrives, which is the usual place for authentication headers and error handling. A status outside 200 to 299 rejects with an `AxiosError`, whose `response` field holds what the server sent. Requests are cancelled with a standard `AbortSignal`.

## Example

```ts
import axios from "axios";

interface Repository {
  full_name: string;
  open_issues_count: number;
}

const github = axios.create({ baseURL: "https://api.github.com", timeout: 5000 });

try {
  const { data } = await github.get<Repository>("/repos/axios/axios");
  console.log(`${data.full_name} has ${data.open_issues_count} open issues`);
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.error(error.response?.status ?? error.code, error.message);
  } else {
    throw error;
  }
}
```

## Going further

An interceptor adds the token to every request.

```ts
import axios from "axios";

export function createApi(getToken: () => string | null) {
  const api = axios.create({ baseURL: "/api" });
  api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) config.headers.set("Authorization", `Bearer ${token}`);
    return config;
  });
  return api;
}
```
