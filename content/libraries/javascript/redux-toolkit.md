---
title: Redux Toolkit
summary: The official way to write Redux, with slices, a preconfigured store and a data-fetching layer.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.17.0
released: 2026-12-22
verified: 2026-12-31
repositoryUrl: https://github.com/reduxjs/redux-toolkit
websiteUrl: https://redux-toolkit.js.org
documentationUrl: https://redux-toolkit.js.org
purpose: Redux Toolkit wraps the Redux core with functions that generate actions and reducers, set up the store with sensible middleware, and let reducers be written as if they changed state directly.
solves:
  - Hand-written action types, action creators and switch statements
  - Accidental mutation of state in reducers
  - Tracing how a large app reached a certain state
useCases:
  - Large apps where many people change the same state
  - Apps that need a history of changes in the Redux DevTools
  - Fetching and caching server data with the included RTK Query
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - state
  - redux
  - store
packages:
  - manager: npm
    name: "@reduxjs/toolkit"
installation:
  - label: npm
    command: npm install @reduxjs/toolkit
  - label: pnpm
    command: pnpm add @reduxjs/toolkit
  - label: Yarn
    command: yarn add @reduxjs/toolkit
  - label: Bun
    command: bun add @reduxjs/toolkit
dependencies:
  - immer
  - redux
  - reselect
  - redux-thunk
  - "@standard-schema/spec"
  - "@standard-schema/utils"
alternatives:
  - libraries/zustand
  - libraries/mobx
  - libraries/jotai
  - libraries/xstate
related:
  - libraries/immer
  - libraries/tanstack-query
---

## How it works

`createSlice` turns an object of reducer functions into a reducer and matching action creators. Reducers run inside Immer, so assigning to `state` produces a new immutable value. `configureStore` combines the slices, adds the thunk middleware, and in development checks that state is never mutated and stays serializable. In React, components connect through the separate `react-redux` package.

## Example

```ts
import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Task {
  id: string;
  title: string;
  done: boolean;
}

const tasks = createSlice({
  name: "tasks",
  initialState: [] as Task[],
  reducers: {
    added: (state, action: PayloadAction<{ id: string; title: string }>) => {
      state.push({ ...action.payload, done: false });
    },
    toggled: (state, action: PayloadAction<string>) => {
      const task = state.find((item) => item.id === action.payload);
      if (task) task.done = !task.done;
    },
  },
});

export const store = configureStore({ reducer: { tasks: tasks.reducer } });
export type RootState = ReturnType<typeof store.getState>;

store.dispatch(tasks.actions.added({ id: "1", title: "Write the report" }));
store.dispatch(tasks.actions.toggled("1"));
```

## Going further

RTK Query generates a hook for each endpoint and refetches lists whose tag was invalidated.

```ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Post {
  id: number;
  title: string;
}

export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Post"],
  endpoints: (build) => ({
    listPosts: build.query<Post[], void>({ query: () => "posts", providesTags: ["Post"] }),
    addPost: build.mutation<Post, Pick<Post, "title">>({
      query: (body) => ({ url: "posts", method: "POST", body }),
      invalidatesTags: ["Post"],
    }),
  }),
});

export const { useListPostsQuery, useAddPostMutation } = postsApi;
```
