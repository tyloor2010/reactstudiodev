---
title: TanStack Table
summary: The logic of a data table, such as sorting, filtering, grouping and paging, without any markup.
category: frontend-development
subcategory: tables-and-grids
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.3.8
released: 2026-12-25
verified: 2026-12-31
supportedVersions: Node.js >=20, react >=18
repositoryUrl: https://github.com/TanStack/table
websiteUrl: https://tanstack.com/table
documentationUrl: https://tanstack.com/table/latest
purpose: TanStack Table calculates which rows and columns to show and leaves the HTML to you. The core works with several frameworks.
solves:
  - Table libraries whose markup can't be changed
  - Writing sorting, filtering and selection by hand
useCases:
  - Data tables in a custom design
  - Tables where the server does the sorting
  - Row selection with bulk actions
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - table
  - sorting
  - headless
packages:
  - manager: npm
    name: "@tanstack/react-table"
installation:
  - label: npm
    command: npm install @tanstack/react-table
  - label: pnpm
    command: pnpm add @tanstack/react-table
  - label: Yarn
    command: yarn add @tanstack/react-table
  - label: Bun
    command: bun add @tanstack/react-table
dependencies:
  - "@tanstack/table-core"
  - "@tanstack/react-store"
alternatives:
  - libraries/ag-grid
related:
  - libraries/tanstack-virtual
---

## How it works

You describe columns and pass rows, and the table instance answers questions such as which rows are visible. In version 9, features such as sorting are registered with `tableFeatures`, so unused ones stay out of the bundle. Version 8 used `useReactTable` instead of `useTable`; the documentation has a migration guide. Keep `features`, `columns` and `data` stable between renders, or the table recalculates every time.

## Example

```tsx
import { createColumnHelper, tableFeatures, useTable } from "@tanstack/react-table";

interface Person {
  name: string;
  city: string;
}

const features = tableFeatures({});
const helper = createColumnHelper<typeof features, Person>();
const columns = helper.columns([
  helper.accessor("name", { header: "Name" }),
  helper.accessor("city", { header: "City" }),
]);

export function People({ people }: { people: Person[] }) {
  const table = useTable({ features, columns, data: people });

  return (
    <table>
      <thead>
        {table.getHeaderGroups().map((group) => (
          <tr key={group.id}>
            {group.headers.map((header) => (
              <th key={header.id} scope="col">
                <table.FlexRender header={header} />
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id}>
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```
