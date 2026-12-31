---
title: Observable Plot
summary: Concise JavaScript for exploring tabular data, where charts are layers of marks.
category: frontend-development
subcategory: charts-and-visualization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: ISC
version: 0.6.19
released: 2026-11-05
verified: 2026-12-31
supportedVersions: Node.js >=12
repositoryUrl: https://github.com/observablehq/plot
documentationUrl: https://observablehq.com/plot/getting-started
purpose: Observable Plot makes statistical charts in a few lines by mapping columns to position, color and size. It comes from the team behind D3 and works at a higher level.
solves:
  - Writing long D3 code for ordinary charts
  - Grouping and counting data before drawing it
useCases:
  - Exploring a dataset in a notebook or page
  - Small multiples that compare groups
  - Histograms and distributions
languages:
  - typescript
  - javascript
tags:
  - charts
  - svg
  - visualization
  - statistics
packages:
  - manager: npm
    name: "@observablehq/plot"
installation:
  - label: npm
    command: npm install @observablehq/plot
  - label: pnpm
    command: pnpm add @observablehq/plot
  - label: Yarn
    command: yarn add @observablehq/plot
  - label: Bun
    command: bun add @observablehq/plot
dependencies:
  - d3
  - isoformat
  - interval-tree-1d
platforms:
  - Browser
alternatives:
  - libraries/d3
  - libraries/recharts
  - libraries/chart-js
---

## How it works

A plot is a list of marks such as dots, lines and rectangles, drawn in order. Channels like `x`, `y` and `fill` take a column name or a function. Transforms such as `binX` and `groupY` summarise rows on the way in. The result is an ordinary SVG or HTML element that you insert into the page.

## Example

```ts
import * as Plot from "@observablehq/plot";

interface Trip {
  minutes: number;
  city: string;
}

export function tripLengths(trips: Trip[]) {
  const channels = { x: "minutes", fy: "city", fill: "city" };

  return Plot.plot({
    marginLeft: 80,
    x: { label: "Trip length in minutes" },
    y: { grid: true, label: "Trips" },
    fy: { label: null },
    marks: [Plot.rectY(trips, Plot.binX({ y: "count" }, channels)), Plot.ruleY([0])],
  });
}
```
