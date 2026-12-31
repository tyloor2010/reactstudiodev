---
title: React Aria Components
summary: Adobe's unstyled React components with thorough support for keyboards, touch, screen readers and many languages.
category: frontend-development
subcategory: accessibility
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 1.23.0
released: 2026-12-02
verified: 2026-12-31
supportedVersions: react ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1, react-dom ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1
repositoryUrl: https://github.com/adobe/react-spectrum
documentationUrl: https://react-aria.adobe.com
purpose: React Aria Components implements interaction patterns such as combo boxes, calendars and drag and drop, tested across browsers and assistive technology. You supply the markup and styles.
solves:
  - Date fields that only work for one calendar or language
  - Press and hover behaviour that differs between mouse and touch
  - Writing ARIA patterns by hand
useCases:
  - Design systems with strict accessibility needs
  - Interfaces in right-to-left languages
  - Date and time input for an international audience
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - components
  - accessibility
  - headless
  - internationalization
packages:
  - manager: npm
    name: react-aria-components
installation:
  - label: npm
    command: npm install react-aria-components
  - label: pnpm
    command: pnpm add react-aria-components
  - label: Yarn
    command: yarn add react-aria-components
  - label: Bun
    command: bun add react-aria-components
dependencies:
  - react-aria
  - client-only
  - "@swc/helpers"
  - react-stately
  - "@react-types/shared"
  - "@internationalized/date"
  - use-sync-external-store
  - "@internationalized/string"
alternatives:
  - libraries/radix-ui
  - libraries/headless-ui
---

## How it works

Components are small and composed: a `Select` contains a `Label`, a `Button`, a `Popover` and a `ListBox`. Each accepts a class name as text or as a function of its state. Numbers, dates and reading direction follow the locale from `I18nProvider` or the browser.

## Example

```tsx
import {
  Button,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
} from "react-aria-components";

const cities = [
  { id: "cairo", name: "Cairo" },
  { id: "alexandria", name: "Alexandria" },
  { id: "aswan", name: "Aswan" },
];

export function CityField() {
  return (
    <Select name="city" isRequired>
      <Label>City</Label>
      <Button>
        <SelectValue />
      </Button>
      <Popover>
        <ListBox items={cities}>
          {(city) => (
            <ListBoxItem className={({ isSelected }) => (isSelected ? "chosen" : "")}>
              {city.name}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </Select>
  );
}
```
