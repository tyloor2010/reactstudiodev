---
title: XState
summary: State machines and actors for logic with clear steps, so impossible states can't happen.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.33.5
released: 2026-12-06
verified: 2026-12-31
repositoryUrl: https://github.com/statelyai/xstate
documentationUrl: https://stately.ai/docs/xstate
purpose: XState describes behaviour as a set of states and the events that move between them. The same machine runs in a browser, on a server or in a test, and can be drawn as a diagram.
solves:
  - Groups of booleans such as isLoading and isError that contradict each other
  - Flows that break when events arrive in an unexpected order
  - Explaining complex UI logic to other people
useCases:
  - Checkouts, sign-up wizards and upload flows
  - Media players and other controls with many modes
  - Long-running processes with retries and timeouts
languages:
  - typescript
  - javascript
tags:
  - state-machine
  - workflow
  - actors
packages:
  - manager: npm
    name: xstate
installation:
  - label: npm
    command: npm install xstate
  - label: pnpm
    command: pnpm add xstate
  - label: Yarn
    command: yarn add xstate
  - label: Bun
    command: bun add xstate
alternatives:
  - libraries/redux-toolkit
  - libraries/zustand
---

## How it works

A machine lists its states, and each state lists the events it accepts. An event that a state doesn't mention is ignored, which removes a whole class of bugs. `createActor` starts a running copy. Data that isn't a state, such as a retry count, lives in `context` and changes only through `assign`. Guards decide whether a transition may happen.

## Example

An upload that may run three times in total. After that, `RETRY` has no effect.

```ts
import { assign, createActor, setup } from "xstate";

const uploadMachine = setup({
  types: {
    context: {} as { attempts: number },
    events: {} as { type: "START" } | { type: "DONE" } | { type: "FAIL" } | { type: "RETRY" },
  },
  guards: { canRetry: ({ context }) => context.attempts < 3 },
  actions: { countAttempt: assign({ attempts: ({ context }) => context.attempts + 1 }) },
}).createMachine({
  id: "upload",
  initial: "idle",
  context: { attempts: 0 },
  states: {
    idle: { on: { START: { target: "uploading", actions: "countAttempt" } } },
    uploading: { on: { DONE: "finished", FAIL: "failed" } },
    failed: {
      on: { RETRY: { target: "uploading", guard: "canRetry", actions: "countAttempt" } },
    },
    finished: { type: "final" },
  },
});

const upload = createActor(uploadMachine);
upload.subscribe((snapshot) => console.log(snapshot.value, snapshot.context.attempts));
upload.start();
upload.send({ type: "START" });
upload.send({ type: "FAIL" });
upload.send({ type: "RETRY" });
upload.send({ type: "DONE" });
```
