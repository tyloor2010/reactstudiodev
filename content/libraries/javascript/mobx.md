---
title: MobX
summary: Reactive state where values, calculations and side effects stay in sync automatically.
category: frontend-development
subcategory: state-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 7.1.11
released: 2026-12-29
verified: 2026-12-31
repositoryUrl: https://github.com/mobxjs/mobx
websiteUrl: https://mobx.js.org/
documentationUrl: https://mobx.js.org/
purpose: MobX marks state as observable, tracks who reads it, and updates only the calculations and effects that depend on what changed. It works without any framework and has bindings for React.
solves:
  - Recalculating derived values by hand
  - Wiring up subscriptions and remembering to remove them
  - Modelling a rich domain with classes in a UI app
useCases:
  - Apps with a complex domain model, such as spreadsheets or planners
  - Forms where many fields depend on each other
  - Sharing business logic between a UI and a script
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - state
  - reactive
  - observables
packages:
  - manager: npm
    name: mobx
installation:
  - label: npm
    command: npm install mobx
  - label: pnpm
    command: pnpm add mobx
  - label: Yarn
    command: yarn add mobx
  - label: Bun
    command: bun add mobx
alternatives:
  - libraries/zustand
  - libraries/valtio
  - libraries/redux-toolkit
---

## How it works

`makeAutoObservable` turns fields into observables, getters into cached computed values, and methods into actions. Computed values are recalculated only when an observable they read has changed and someone is watching. Changes inside an action are batched, so observers run once after the action ends. For React, wrap components with `observer` from `mobx-react-lite`.

## Example

`autorun` runs again whenever the total it printed would be different.

```ts
import { autorun, makeAutoObservable } from "mobx";

class Invoice {
  lines: { description: string; amount: number }[] = [];
  taxRate = 0.14;

  constructor() {
    makeAutoObservable(this);
  }

  get total() {
    const net = this.lines.reduce((sum, line) => sum + line.amount, 0);
    return net * (1 + this.taxRate);
  }

  addLine(description: string, amount: number) {
    this.lines.push({ description, amount });
  }
}

const invoice = new Invoice();
const stop = autorun(() => console.log(`Total: ${invoice.total.toFixed(2)}`));

invoice.addLine("Design", 400);
invoice.addLine("Hosting", 60);
stop();
```
