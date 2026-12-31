---
title: jose
summary: Signs, verifies and encrypts JSON Web Tokens with the platform's own cryptography.
category: cybersecurity
subcategory: cryptography
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.3.1
released: 2026-12-08
verified: 2026-12-31
repositoryUrl: https://github.com/panva/jose
documentationUrl: https://github.com/panva/jose#readme
purpose: jose implements the JWT, JWS, JWE and JWK standards without dependencies. It works in browsers and on servers, including edge platforms.
solves:
  - Checking tokens from an identity provider
  - Token libraries that only run on Node.js
useCases:
  - Verifying sign-in tokens in an API
  - Issuing short-lived tokens between services
  - Encrypting small payloads
languages:
  - typescript
  - javascript
tags:
  - security
  - jwt
  - encryption
packages:
  - manager: npm
    name: jose
installation:
  - label: npm
    command: npm install jose
  - label: pnpm
    command: pnpm add jose
  - label: Yarn
    command: yarn add jose
  - label: Bun
    command: bun add jose
platforms:
  - Browser
  - Node.js
  - Deno
  - Bun
  - Edge runtimes
related:
  - libraries/passport
---

## How it works

`jwtVerify` checks the signature, expiry and any claims you name, and throws if one is wrong. Always pass the expected issuer and audience; a valid signature alone doesn't mean the token was meant for you. `createRemoteJWKSet` downloads a provider's public keys and caches them. A signed token can be read by anyone, so never put secrets in it.

## Example

```ts
import { SignJWT, createRemoteJWKSet, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env["JWT_SECRET"]);

export function issueToken(userId: string) {
  return new SignJWT({ scope: "orders:read" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuer("https://auth.example.com")
    .setAudience("orders-api")
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(secret);
}

const keys = createRemoteJWKSet(new URL("https://login.example.com/.well-known/jwks.json"));

export async function readProviderToken(token: string) {
  const { payload } = await jwtVerify(token, keys, {
    issuer: "https://login.example.com",
    audience: "orders-api",
  });
  return payload.sub;
}
```
