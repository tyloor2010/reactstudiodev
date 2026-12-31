---
title: Recharts
summary: Charts for React made by combining components such as lines, bars, axes and tooltips.
category: frontend-development
subcategory: charts-and-visualization
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.11.3
released: 2026-11-29
verified: 2026-12-31
supportedVersions: Node.js >=18, react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0, react-is ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0, react-dom ^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/recharts/recharts
documentationUrl: https://recharts.github.io
purpose: Recharts draws common charts as SVG from an array of objects. Each part of the chart is a component, so parts are added, removed or styled like any other JSX.
solves:
  - Connecting a chart library to React state
  - Building tooltips, legends and axes for simple charts
useCases:
  - Dashboards with line, bar and pie charts
  - Reports whose charts match the app's style
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - charts
  - svg
  - visualization
packages:
  - manager: npm
    name: recharts
installation:
  - label: npm
    command: npm install recharts
  - label: pnpm
    command: pnpm add recharts
  - label: Yarn
    command: yarn add recharts
  - label: Bun
    command: bun add recharts
dependencies:
  - immer
  - reselect
  - es-toolkit
  - react-redux
  - eventemitter3
  - tiny-invariant
  - victory-vendor
  - "@reduxjs/toolkit"
  - decimal.js-light
  - use-sync-external-store
alternatives:
  - libraries/chart-js
  - libraries/echarts
  - libraries/observable-plot
---

## How it works

A chart component receives the data, and each series names the field it draws with `dataKey`. `ResponsiveContainer` measures its parent, which therefore needs a height. SVG stays sharp and can be styled with CSS, though thousands of points are faster in a canvas library.

## Example

```tsx
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const months = [
  { month: "Jan", online: 4200, store: 2400 },
  { month: "Feb", online: 3900, store: 2800 },
  { month: "Mar", online: 5100, store: 2600 },
];

export function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={months}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={(value: number) => `${value / 1000}k`} />
        <Tooltip />
        <Legend />
        <Bar dataKey="online" name="Online" stackId="sales" fill="#0f766e" />
        <Bar dataKey="store" name="In store" stackId="sales" fill="#99f6e4" />
      </BarChart>
    </ResponsiveContainer>
  );
}
```
