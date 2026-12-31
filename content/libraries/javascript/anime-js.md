---
title: Anime.js
summary: A JavaScript animation engine for CSS properties, SVG, page elements and plain objects.
category: frontend-development
subcategory: animation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.1.0
released: 2026-12-16
verified: 2026-12-31
repositoryUrl: https://github.com/juliangarnier/anime
websiteUrl: https://animejs.com
documentationUrl: https://animejs.com/documentation/
purpose: Anime.js animates almost any numeric value over time without depending on a framework. Timelines place several animations relative to each other.
solves:
  - Sequencing many animations precisely
  - Delaying each element in a group a little more than the last
  - Animating SVG paths and values that CSS can't
useCases:
  - Landing pages and product stories
  - Animated diagrams
  - Loading and success states
languages:
  - typescript
  - javascript
tags:
  - animation
  - svg
  - timeline
packages:
  - manager: npm
    name: animejs
installation:
  - label: npm
    command: npm install animejs
  - label: pnpm
    command: pnpm add animejs
  - label: Yarn
    command: yarn add animejs
  - label: Bun
    command: bun add animejs
platforms:
  - Browser
alternatives:
  - libraries/motion
  - libraries/react-spring
---

## How it works

`animate` takes targets and an object of properties. A property can have its own range, duration or easing. `stagger` spreads a delay across the targets. `createTimeline` chains animations and lets one start before the previous ends by giving a relative position such as `"-=200"`.

## Example

```ts
import { createTimeline, stagger } from "animejs";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  createTimeline({ defaults: { duration: 600, ease: "outQuad" } })
    .add(".headline", { opacity: [0, 1], y: [24, 0] })
    .add(".feature", { opacity: [0, 1], y: [16, 0], delay: stagger(80) }, "-=200");
}
```
