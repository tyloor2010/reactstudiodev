---
title: node-argon2
summary: Hashes and checks passwords with Argon2 in Node.js.
category: cybersecurity
subcategory: cryptography
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.45.3
released: 2026-12-12
verified: 2026-12-31
supportedVersions: Node.js >=16.17.0
repositoryUrl: https://github.com/ranisalt/node-argon2
documentationUrl: https://github.com/ranisalt/node-argon2#readme
purpose: Argon2 is a password hash that needs a set amount of memory and time, which makes guessing on graphics cards expensive. This package binds the reference C code to Node.js.
solves:
  - Storing passwords safely
  - Choosing salts and hash formats by hand
useCases:
  - Password sign-in
  - Upgrading old password hashes when people sign in
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - security
  - passwords
  - hashing
packages:
  - manager: npm
    name: argon2
installation:
  - label: npm
    command: npm install argon2
  - label: pnpm
    command: pnpm add argon2
  - label: Yarn
    command: yarn add argon2
  - label: Bun
    command: bun add argon2
dependencies:
  - cross-env
  - "@phc/format"
  - node-addon-api
  - node-gyp-build
platforms:
  - Node.js
related:
  - libraries/passport
---

## How it works

`hash` creates a random salt and returns one string that contains the algorithm, settings, salt and hash, so nothing else needs storing. `verify` reads the settings from that string. `needsRehash` tells you when a stored hash uses weaker settings than you want now. Hashing is slow by design, so limit how many sign-in attempts are accepted.

## Example

```ts
import argon2 from "argon2";

const options = { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 } as const;

export const hashPassword = (password: string) => argon2.hash(password, options);

export async function checkPassword(stored: string, password: string) {
  const valid = await argon2.verify(stored, password);
  return { valid, upgrade: valid && argon2.needsRehash(stored, options) };
}

const stored = await hashPassword("correct horse battery staple");
console.log(await checkPassword(stored, "wrong")); // { valid: false, upgrade: false }
```
