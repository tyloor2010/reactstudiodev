---
title: Ant Design
summary: React components made for data-heavy business apps, with detailed tables, forms and date pickers.
category: frontend-development
subcategory: component-libraries
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.7.5
released: 2026-12-24
verified: 2026-12-31
supportedVersions: react >=18.0.0, react-dom >=18.0.0
repositoryUrl: https://github.com/ant-design/ant-design
websiteUrl: https://ant.design
documentationUrl: https://ant.design/docs/react/introduce/
purpose: Ant Design is a design system and component set for back-office software. Its tables, forms and pickers cover cases such as sorting, nested data and validation without extra libraries.
solves:
  - Building complex tables and forms for internal tools
  - Translating the text inside components
  - Applying one visual language across many screens
useCases:
  - Admin panels and back-office systems
  - Reporting screens with sortable tables
  - Long forms with validation rules
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - components
  - design-system
  - theming
packages:
  - manager: npm
    name: antd
installation:
  - label: npm
    command: npm install antd
  - label: pnpm
    command: pnpm add antd
  - label: Yarn
    command: yarn add antd
  - label: Bun
    command: bun add antd
dependencies:
  - clsx
  - dayjs
  - "@babel/runtime"
  - "@ant-design/icons"
  - "@ant-design/colors"
  - "@rc-component/form"
  - "@rc-component/menu"
  - "@rc-component/rate"
  - "@rc-component/tabs"
  - "@rc-component/tour"
  - "@rc-component/tree"
  - "@rc-component/util"
alternatives:
  - libraries/mui
  - libraries/mantine
  - libraries/chakra-ui
---

## How it works

Design tokens such as `colorPrimary` are set on `ConfigProvider`, and every component derives its colors and sizes from them. The same provider sets the language of built-in text and the direction for right-to-left interfaces. Components are typed by the data they show, so a table knows the fields of its rows.

## Example

```tsx
import { ConfigProvider, Table, Tag, type TableColumnsType } from "antd";

interface Invoice {
  id: string;
  customer: string;
  total: number;
  paid: boolean;
}

const columns: TableColumnsType<Invoice> = [
  { title: "Customer", dataIndex: "customer" },
  { title: "Total", dataIndex: "total", sorter: (a, b) => a.total - b.total },
  {
    title: "Status",
    dataIndex: "paid",
    filters: [{ text: "Unpaid", value: false }],
    onFilter: (value, invoice) => invoice.paid === value,
    render: (paid: boolean) => <Tag color={paid ? "green" : "red"}>{paid ? "Paid" : "Due"}</Tag>,
  },
];

export function Invoices({ rows }: { rows: Invoice[] }) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#7c3aed" } }}>
      <Table rowKey="id" columns={columns} dataSource={rows} pagination={{ pageSize: 20 }} />
    </ConfigProvider>
  );
}
```
