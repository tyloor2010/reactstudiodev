---
title: uPlot
summary: A small, fast canvas chart for time series.
category: frontend-development
subcategory: charts-and-visualization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.6.32
released: 2025-03-14
verified: 2026-12-31
repositoryUrl: https://github.com/leeoniya/uPlot
documentationUrl: https://github.com/leeoniya/uPlot/tree/master/docs
purpose: uPlot draws lines, areas and bars for time series with very little code and memory. It leaves out animation and many chart types on purpose.
solves:
  - Charts with many thousands of points that respond slowly
  - Large chart bundles for a monitoring page
useCases:
  - Server and network monitoring
  - Sensor readings that stream in
  - Several charts with one linked cursor
languages:
  - typescript
  - javascript
tags:
  - charts
  - canvas
  - time-series
  - lightweight
packages:
  - manager: npm
    name: uplot
installation:
  - label: npm
    command: npm install uplot
  - label: pnpm
    command: pnpm add uplot
  - label: Yarn
    command: yarn add uplot
  - label: Bun
    command: bun add uplot
platforms:
  - Browser
alternatives:
  - libraries/chart-js
  - libraries/echarts
---

## How it works

Data is a list of columns: the first holds the x values, which are Unix times in seconds, and each other column is one series. This layout keeps memory low and drawing fast. `setData` replaces the data. Charts with the same `cursor.sync` key share a cursor.

## Example

```ts
import uPlot from "uplot";
import "uplot/dist/uPlot.min.css";

export function showLoad(element: HTMLElement, times: number[], load: number[]) {
  const chart = new uPlot(
    {
      width: element.clientWidth,
      height: 240,
      series: [{}, { label: "CPU load", stroke: "teal", fill: "rgb(0 128 128 / 0.1)" }],
      axes: [{}, { values: (_chart, ticks) => ticks.map((tick) => `${tick}%`) }],
      cursor: { sync: { key: "servers" } },
    },
    [times, load],
    element,
  );
  return (nextTimes: number[], nextLoad: number[]) => chart.setData([nextTimes, nextLoad]);
}
```
