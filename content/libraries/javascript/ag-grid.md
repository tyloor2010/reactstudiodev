---
title: AG Grid Community
summary: A complete data grid with sorting, filtering, editing and fast scrolling through large datasets.
category: frontend-development
subcategory: tables-and-grids
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 37.0.0
released: 2026-12-09
verified: 2026-12-31
repositoryUrl: https://github.com/ag-grid/ag-grid
websiteUrl: https://www.ag-grid.com/
documentationUrl: https://www.ag-grid.com/javascript-data-grid/getting-started/
purpose: AG Grid provides a spreadsheet-like grid for any framework or none. The Community edition is MIT licensed; grouping, pivoting and Excel export need the paid Enterprise edition.
solves:
  - Editing tabular data inside a web page
  - Scrolling through very large tables
  - Column resizing, pinning and reordering
useCases:
  - Trading and finance screens
  - Inventory and planning tools
  - Data entry in bulk
languages:
  - typescript
  - javascript
technologies:
  - react
  - angular
  - vue
tags:
  - table
  - data-grid
packages:
  - manager: npm
    name: ag-grid-community
installation:
  - label: npm
    command: npm install ag-grid-community
  - label: pnpm
    command: pnpm add ag-grid-community
  - label: Yarn
    command: yarn add ag-grid-community
  - label: Bun
    command: bun add ag-grid-community
dependencies:
  - ag-stack
  - ag-charts-types
platforms:
  - Browser
alternatives:
  - libraries/tanstack-table
---

## How it works

Only visible rows and columns are in the page. Features are modules registered once, and `AllCommunityModule` includes every free one. `createGrid` returns an API for later changes, such as adding rows or exporting CSV. Column definitions decide the type, filter and editing of each column.

## Example

```ts
import {
  AllCommunityModule,
  ModuleRegistry,
  createGrid,
  type GridOptions,
} from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

interface StockItem {
  sku: string;
  name: string;
  quantity: number;
}

export function showStock(element: HTMLElement, rows: StockItem[]) {
  const options: GridOptions<StockItem> = {
    rowData: rows,
    defaultColDef: { sortable: true, filter: true, flex: 1 },
    columnDefs: [
      { field: "sku", pinned: "left" },
      { field: "name" },
      { field: "quantity", editable: true, cellDataType: "number" },
    ],
    getRowId: ({ data }) => data.sku,
    onCellValueChanged: ({ data }) => console.log(`${data.sku} is now ${data.quantity}`),
  };
  return createGrid(element, options);
}
```
