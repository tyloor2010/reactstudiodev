---
title: Passport
summary: Sign-in middleware for Express with separate strategies for passwords, OAuth and other methods.
category: backend-development
subcategory: authentication
publication: published
created: 2026-12-31
updated: 2026-12-31
status: maintenance
license: MIT
version: 0.7.0
released: 2023-11-27
verified: 2026-12-31
supportedVersions: Node.js >= 0.4.0
repositoryUrl: https://github.com/jaredhanson/passport
websiteUrl: https://www.passportjs.org/
documentationUrl: https://www.passportjs.org/docs/
purpose: Passport turns each way of signing in into a strategy with the same interface. The app chooses strategies and decides what a user is.
solves:
  - Different code for each sign-in provider
  - Connecting sign-in to Express sessions
useCases:
  - Express apps with password sign-in
  - Adding Google or GitHub sign-in to an existing app
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - express
tags:
  - authentication
  - middleware
packages:
  - manager: npm
    name: passport
installation:
  - label: npm
    command: npm install passport
  - label: pnpm
    command: pnpm add passport
  - label: Yarn
    command: yarn add passport
  - label: Bun
    command: bun add passport
dependencies:
  - pause
  - utils-merge
  - passport-strategy
platforms:
  - Node.js
related:
  - libraries/express
  - libraries/argon2
---

## How it works

A strategy checks credentials and calls back with a user, or `false`. `passport.authenticate` is the middleware that runs it. With sessions, `serializeUser` chooses what to store and `deserializeUser` loads the user again. Passport doesn't store users, hash passwords or send email. Each strategy is a separate package.

## Example

```ts
import express from "express";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

interface Account {
  id: string;
  email: string;
}

declare function checkPassword(email: string, password: string): Promise<Account | null>;

passport.use(
  new LocalStrategy({ usernameField: "email" }, (email, password, done) => {
    checkPassword(email, password).then(
      (account) => done(null, account ?? false),
      (error: unknown) => done(error),
    );
  }),
);

const app = express();
app.use(express.json());
app.post("/sign-in", passport.authenticate("local", { session: false }), (request, response) => {
  response.json({ user: request.user });
});
app.listen(3000);
```
