---
title: tRPC
summary: Calls server functions from a TypeScript client with full types and no generated code.
category: backend-development
subcategory: api-development
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 11.37.2
released: 2026-12-18
verified: 2026-12-31
supportedVersions: typescript >=5.7.2
repositoryUrl: https://github.com/trpc/trpc
websiteUrl: https://trpc.io
documentationUrl: https://trpc.io/docs
purpose: tRPC shares the types of your server's procedures with the client. Changing a procedure shows an error at once wherever the client uses it.
solves:
  - Client types that no longer match the server
  - Writing and generating API descriptions for a private API
useCases:
  - Apps whose client and server are both TypeScript
  - Monorepos with several front ends
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - api
  - types
  - rpc
packages:
  - manager: npm
    name: "@trpc/server"
installation:
  - label: npm
    command: npm install @trpc/server
  - label: pnpm
    command: pnpm add @trpc/server
  - label: Yarn
    command: yarn add @trpc/server
  - label: Bun
    command: bun add @trpc/server
related:
  - libraries/zod
---

## How it works

A router is an object of procedures. Queries read, mutations change, and `input` accepts a schema from Zod or a similar library. The client imports only the router's type, so no server code reaches the browser. For a public API used from other languages, REST or GraphQL fits better.

## Example

```ts
import { TRPCError, initTRPC } from "@trpc/server";
import { z } from "zod";

const t = initTRPC.context<{ userId: string | null }>().create();

const signedIn = t.procedure.use(({ ctx, next }) => {
  if (!ctx.userId) throw new TRPCError({ code: "UNAUTHORIZED" });
  return next({ ctx: { userId: ctx.userId } });
});

const notes: { owner: string; text: string }[] = [];

export const appRouter = t.router({
  listNotes: signedIn.query(({ ctx }) => notes.filter((note) => note.owner === ctx.userId)),
  addNote: signedIn
    .input(z.object({ text: z.string().min(1).max(500) }))
    .mutation(({ ctx, input }) => {
      const note = { owner: ctx.userId, text: input.text };
      notes.push(note);
      return note;
    }),
});
export type AppRouter = typeof appRouter;

const caller = appRouter.createCaller({ userId: "mona" });
await caller.addNote({ text: "Buy coffee" });
console.log(await caller.listNotes());
```
