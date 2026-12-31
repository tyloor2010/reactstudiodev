---
title: NestJS
summary: A structured Node.js framework with modules, controllers and dependency injection.
category: backend-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 12.8.0
released: 2026-12-29
verified: 2026-12-31
supportedVersions: Node.js >= 20, rxjs ^7.1.0, @nestjs/common ^12.0.0, reflect-metadata ^0.1.12 || ^0.2.0
repositoryUrl: https://github.com/nestjs/nest
websiteUrl: https://nestjs.com
documentationUrl: https://docs.nestjs.com
purpose: NestJS gives large server apps a fixed structure. Classes declare what they need, and the framework creates and connects them. HTTP is handled by Express or Fastify underneath.
solves:
  - Server code with no agreed structure
  - Replacing a dependency in tests
  - Adding queues, sockets or GraphQL in the same style
useCases:
  - Large APIs built by several people
  - Services that share modules
  - Teams used to Angular or Spring
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - http
  - dependency-injection
  - architecture
packages:
  - manager: npm
    name: "@nestjs/core"
installation:
  - label: npm
    command: npm install @nestjs/core
  - label: pnpm
    command: pnpm add @nestjs/core
  - label: Yarn
    command: yarn add @nestjs/core
  - label: Bun
    command: bun add @nestjs/core
dependencies:
  - uid
  - tslib
  - iterare
  - path-to-regexp
  - fast-safe-stringify
  - "@standard-schema/spec"
platforms:
  - Node.js
alternatives:
  - libraries/fastify
  - libraries/express
---

## How it works

Controllers handle routes, providers hold logic, and modules group them. A constructor parameter is enough to receive a provider. Guards, pipes and interceptors run around handlers for permissions, validation and transformation. Decorators need `experimentalDecorators` and `emitDecoratorMetadata` in the TypeScript settings.

## Example

```ts
import "reflect-metadata";
import { Controller, Get, Injectable, Module, NotFoundException, Param } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

@Injectable()
class BooksService {
  private readonly books = new Map([["1", { id: "1", title: "Season of Migration" }]]);

  find(id: string) {
    const book = this.books.get(id);
    if (!book) throw new NotFoundException(`No book has the id ${id}`);
    return book;
  }
}

@Controller("books")
class BooksController {
  constructor(private readonly books: BooksService) {}

  @Get(":id")
  getBook(@Param("id") id: string) {
    return this.books.find(id);
  }
}

@Module({ controllers: [BooksController], providers: [BooksService] })
class AppModule {}

const app = await NestFactory.create(AppModule);
await app.listen(3000);
```
