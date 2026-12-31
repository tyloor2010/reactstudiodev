---
title: Apache ECharts
summary: A large chart library with zooming, linked charts, maps and support for very large datasets.
category: frontend-development
subcategory: charts-and-visualization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 6.1.0
released: 2026-05-19
verified: 2026-12-31
repositoryUrl: https://github.com/apache/echarts
websiteUrl: https://echarts.apache.org
documentationUrl: https://echarts.apache.org/handbook/en/get-started/
purpose: ECharts draws many chart types, from bars to heat maps, Sankey diagrams and candlesticks, from a declarative option object. It can render to canvas or SVG, including on a server.
solves:
  - Exploring a long time series by zooming
  - Chart types beyond lines and bars
  - Showing large datasets without freezing the page
useCases:
  - Business intelligence dashboards
  - Financial and sensor data
  - Maps colored by value
languages:
  - typescript
  - javascript
tags:
  - charts
  - canvas
  - maps
  - visualization
packages:
  - manager: npm
    name: echarts
installation:
  - label: npm
    command: npm install echarts
  - label: pnpm
    command: pnpm add echarts
  - label: Yarn
    command: yarn add echarts
  - label: Bun
    command: bun add echarts
dependencies:
  - tslib
  - zrender
platforms:
  - Browser
  - Node.js
alternatives:
  - libraries/chart-js
  - libraries/d3
  - libraries/uplot
---

## How it works

`setOption` merges a new description with the current one and animates the difference. A `dataset` holds the data once, and each series says which columns to use. `dataZoom` adds a slider or wheel zoom. Importing parts from `echarts/core` keeps unused charts out of the bundle.

## Example

```ts
import * as echarts from "echarts";

export function showPrices(element: HTMLElement, rows: [date: string, price: number][]) {
  const chart = echarts.init(element);
  chart.setOption({
    dataset: { source: [["date", "price"], ...rows] },
    tooltip: { trigger: "axis" },
    xAxis: { type: "time" },
    yAxis: { type: "value", scale: true },
    dataZoom: [{ type: "inside" }, { type: "slider" }],
    series: [{ type: "line", showSymbol: false, sampling: "lttb" }],
  });

  const observer = new ResizeObserver(() => chart.resize());
  observer.observe(element);
  return () => {
    observer.disconnect();
    chart.dispose();
  };
}
```
