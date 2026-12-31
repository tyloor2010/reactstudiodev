---
title: sharp
summary: Resizes and converts images in Node.js, including to WebP and AVIF.
category: backend-development
subcategory: file-processing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 0.35.6
released: 2026-11-28
verified: 2026-12-31
supportedVersions: Node.js >=20.9.0
repositoryUrl: https://github.com/lovell/sharp
websiteUrl: https://sharp.pixelplumbing.com
documentationUrl: https://sharp.pixelplumbing.com
purpose: sharp uses the libvips image library to process images quickly with little memory. It reads and writes the common web formats.
solves:
  - Sending large photos to small screens
  - Slow image work in pure JavaScript
useCases:
  - Thumbnails for uploads
  - Responsive images during a build
  - Removing location data from photos
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - images
  - performance
packages:
  - manager: npm
    name: sharp
installation:
  - label: npm
    command: npm install sharp
  - label: pnpm
    command: pnpm add sharp
  - label: Yarn
    command: yarn add sharp
  - label: Bun
    command: bun add sharp
dependencies:
  - semver
  - "@img/colour"
  - detect-libc
platforms:
  - Node.js
related:
  - libraries/multer
---

## How it works

Operations are chained and run when the output is requested, away from the main thread. Metadata such as location is removed unless you keep it, so apply the photo's orientation first with `autoOrient`. Prebuilt binaries are installed for common systems.

## Example

```ts
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

export async function createSizes(input: Buffer, folder: string) {
  await mkdir(folder, { recursive: true });
  const image = sharp(input, { limitInputPixels: 50_000_000 }).autoOrient();

  return Promise.all(
    [320, 960, 1920].map(async (width) => {
      const file = join(folder, `${width}.webp`);
      const info = await image
        .clone()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(file);
      return { file, width: info.width, height: info.height, bytes: info.size };
    }),
  );
}
```
