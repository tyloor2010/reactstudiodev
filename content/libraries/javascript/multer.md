---
title: Multer
summary: Express middleware that receives files uploaded through a form.
category: backend-development
subcategory: file-processing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.5.0
released: 2026-10-22
verified: 2026-12-31
supportedVersions: Node.js >= 10.16.0
repositoryUrl: https://github.com/expressjs/multer
documentationUrl: https://github.com/expressjs/multer#readme
purpose: Multer reads multipart form data, saves files to disk or memory, and puts their details on the request.
solves:
  - Parsing multipart bodies
  - Refusing files that are too large or of the wrong type
useCases:
  - Profile pictures
  - Document uploads
  - Import forms for CSV files
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - express
tags:
  - uploads
  - middleware
packages:
  - manager: npm
    name: multer
installation:
  - label: npm
    command: npm install multer
  - label: pnpm
    command: pnpm add multer
  - label: Yarn
    command: yarn add multer
  - label: Bun
    command: bun add multer
dependencies:
  - busboy
  - type-is
  - append-field
platforms:
  - Node.js
related:
  - libraries/express
  - libraries/sharp
---

## How it works

Set limits for size and count, because without them one request can fill the disk or memory. The file name and type come from the visitor's browser and can't be trusted: choose your own name and check the content after saving. Add the middleware only to routes that accept files.

## Example

```ts
import express from "express";
import multer from "multer";

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, accept) => {
    accept(null, ["image/png", "image/jpeg"].includes(file.mimetype));
  },
});

const app = express();
app.post("/avatar", upload.single("avatar"), (request, response) => {
  if (!request.file) {
    response.status(400).json({ error: "Send a PNG or JPEG image" });
    return;
  }
  response.status(201).json({ id: request.file.filename, bytes: request.file.size });
});
app.listen(3000);
```
