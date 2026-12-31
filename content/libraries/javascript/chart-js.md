---
title: Chart.js
summary: Common chart types drawn on a canvas from one configuration object.
category: frontend-development
subcategory: charts-and-visualization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.6.4
released: 2026-12-24
verified: 2026-12-31
repositoryUrl: https://github.com/chartjs/Chart.js
websiteUrl: https://www.chartjs.org
documentationUrl: https://www.chartjs.org/docs/latest/
purpose: Chart.js covers line, bar, pie, radar and scatter charts with animation, tooltips and responsive sizing, in any page with or without a framework.
solves:
  - Adding charts to a page without a framework
  - Drawing thousands of points smoothly
useCases:
  - Reports and admin pages
  - Live charts that receive new points
languages:
  - typescript
  - javascript
tags:
  - charts
  - canvas
  - visualization
packages:
  - manager: npm
    name: chart.js
installation:
  - label: npm
    command: npm install chart.js
  - label: pnpm
    command: pnpm add chart.js
  - label: Yarn
    command: yarn add chart.js
  - label: Bun
    command: bun add chart.js
dependencies:
  - "@kurkle/color"
platforms:
  - Browser
alternatives:
  - libraries/echarts
  - libraries/uplot
  - libraries/recharts
---

## How it works

Everything is configured in one object with a type, data and options. Only registered parts end up in the bundle; importing from `chart.js/auto` registers all of them. To change a chart, edit its `data` and call `update`. Call `destroy` before drawing another chart on the same canvas. A canvas has no text for screen readers, so describe the chart in the page.

## Example

```ts
import { Chart } from "chart.js/auto";

export function createLiveChart(canvas: HTMLCanvasElement) {
  const labels: string[] = [];
  const values: number[] = [];
  const chart = new Chart(canvas, {
    type: "line",
    data: { labels, datasets: [{ label: "Requests per second", data: values, tension: 0.3 }] },
    options: { animation: false, scales: { y: { beginAtZero: true } } },
  });

  return {
    add(time: string, value: number) {
      labels.push(time);
      values.push(value);
      if (labels.length > 60) {
        labels.shift();
        values.shift();
      }
      chart.update();
    },
    destroy: () => chart.destroy(),
  };
}
```
