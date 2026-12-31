---
title: Radix Primitives
summary: Unstyled React components for dialogs, menus, tabs and other controls that are hard to make accessible.
category: frontend-development
subcategory: accessibility
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.10.1
released: 2026-12-27
verified: 2026-12-31
supportedVersions: react ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc, react-dom ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc
repositoryUrl: https://github.com/radix-ui/primitives
websiteUrl: https://radix-ui.com/primitives
documentationUrl: https://www.radix-ui.com/primitives/docs/overview/introduction
purpose: Radix Primitives handles focus, keyboard control, layering and ARIA attributes, and leaves the appearance entirely to you. Many design systems are built on it.
solves:
  - Focus that escapes an open dialog
  - Menus that don't work with arrow keys
  - Fighting the default styles of a component library
useCases:
  - Building your own design system
  - Adding accessible overlays to an existing site
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - components
  - accessibility
  - headless
packages:
  - manager: npm
    name: radix-ui
installation:
  - label: npm
    command: npm install radix-ui
  - label: pnpm
    command: pnpm add radix-ui
  - label: Yarn
    command: yarn add radix-ui
  - label: Bun
    command: bun add radix-ui
dependencies:
  - "@radix-ui/utils"
  - "@radix-ui/react-id"
  - "@radix-ui/react-form"
  - "@radix-ui/react-menu"
  - "@radix-ui/react-slot"
  - "@radix-ui/react-tabs"
  - "@radix-ui/react-arrow"
  - "@radix-ui/react-label"
  - "@radix-ui/react-toast"
  - "@radix-ui/react-avatar"
  - "@radix-ui/react-dialog"
  - "@radix-ui/react-popper"
alternatives:
  - libraries/react-aria-components
  - libraries/headless-ui
---

## How it works

Each component is a set of parts that share state. `asChild` puts a part's behaviour on your own element instead of adding another one. Parts expose their state as data attributes such as `data-state="open"`, which CSS can use for styles and animation. A component can control itself or be controlled with props.

## Example

A confirmation dialog. Focus moves inside when it opens, stays there, and returns to the button when it closes.

```tsx
import { AlertDialog } from "radix-ui";

export function RemoveMember({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        <button type="button">Remove {name}</button>
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="overlay" />
        <AlertDialog.Content className="dialog">
          <AlertDialog.Title>Remove {name}?</AlertDialog.Title>
          <AlertDialog.Description>They lose access right away.</AlertDialog.Description>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action onClick={onRemove}>Remove</AlertDialog.Action>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
```
