---
title: Mongoose
summary: Schemas, validation and queries for MongoDB in Node.js.
category: database-engineering
subcategory: orms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.14.2
released: 2026-12-30
verified: 2026-12-31
supportedVersions: Node.js >=20.19.0
repositoryUrl: https://github.com/Automattic/mongoose
websiteUrl: https://mongoosejs.com
documentationUrl: https://mongoosejs.com/docs/guide.html
purpose: Mongoose gives documents a defined shape. It converts and checks values before saving, and adds methods, hooks and links between collections.
solves:
  - Documents in one collection with different shapes
  - Validation repeated before each save
useCases:
  - Node.js apps on MongoDB
  - Content with nested data
languages:
  - typescript
  - javascript
technologies:
  - mongodb
  - nodejs
tags:
  - mongodb
  - database
  - schema
packages:
  - manager: npm
    name: mongoose
installation:
  - label: npm
    command: npm install mongoose
  - label: pnpm
    command: pnpm add mongoose
  - label: Yarn
    command: yarn add mongoose
  - label: Bun
    command: bun add mongoose
dependencies:
  - ms
  - sift
  - mpath
  - kareem
  - mquery
  - mongodb
  - "@standard-schema/spec"
platforms:
  - Node.js
---

## How it works

A schema describes the fields and a model runs the queries. Validation runs on `save` and `create`, but update methods skip it unless `runValidators` is set. `lean` returns plain objects, which is faster for reading. `unique` creates an index and isn't a validator.

## Example

```ts
import { Schema, connect, disconnect, model } from "mongoose";

const articleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    tags: { type: [String], index: true },
    views: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);
const Article = model("Article", articleSchema);

await connect(process.env["MONGODB_URL"] ?? "mongodb://localhost:27017/blog");

const article = await Article.create({ title: "Indexes explained", tags: ["databases"] });
await Article.updateOne({ _id: article._id }, { $inc: { views: 1 } });

const popular = await Article.find({ tags: "databases" })
  .sort({ views: -1 })
  .limit(5)
  .select("title views")
  .lean();
for (const { title, views } of popular) console.log(title, views);
await disconnect();
```
