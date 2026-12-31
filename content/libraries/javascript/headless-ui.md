---
title: Headless UI
summary: Unstyled, accessible React components from the makers of Tailwind CSS.
category: frontend-development
subcategory: accessibility
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.2.10
released: 2026-04-07
verified: 2026-12-31
supportedVersions: Node.js >=10, react ^18 || ^19 || ^19.0.0-rc, react-dom ^18 || ^19 || ^19.0.0-rc
repositoryUrl: https://github.com/tailwindlabs/headlessui
documentationUrl: https://headlessui.com
purpose: Headless UI provides menus, list boxes, dialogs, switches and tabs with keyboard and screen reader support, ready to be styled with utility classes.
solves:
  - Accessible behaviour for custom-styled controls
  - Animating elements as they appear and leave
useCases:
  - Sites already styled with Tailwind CSS
  - Custom dropdowns and side panels
languages:
  - typescript
  - javascript
technologies:
  - react
  - tailwindcss
tags:
  - components
  - accessibility
  - headless
packages:
  - manager: npm
    name: "@headlessui/react"
installation:
  - label: npm
    command: npm install @headlessui/react
  - label: pnpm
    command: pnpm add @headlessui/react
  - label: Yarn
    command: yarn add @headlessui/react
  - label: Bun
    command: bun add @headlessui/react
dependencies:
  - "@react-aria/focus"
  - "@floating-ui/react"
  - "@tanstack/react-virtual"
  - use-sync-external-store
  - "@react-aria/interactions"
alternatives:
  - libraries/radix-ui
  - libraries/react-aria-components
related:
  - libraries/tailwind-css
---

## How it works

Components expose their state through data attributes such as `data-focus` and `data-closed`, which Tailwind variants can target. Adding `transition` to a panel keeps it in the page until its closing animation ends. `anchor` positions a floating panel next to its button and keeps it inside the window.

## Example

```tsx
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

export function AccountMenu({ onSignOut }: { onSignOut: () => void }) {
  return (
    <Menu>
      <MenuButton className="rounded-md px-3 py-2">Account</MenuButton>
      <MenuItems
        anchor="bottom end"
        transition
        className="rounded-md bg-white p-1 shadow transition data-closed:opacity-0"
      >
        <MenuItem>
          <a href="/settings" className="block rounded px-3 py-2 data-focus:bg-gray-100">
            Settings
          </a>
        </MenuItem>
        <MenuItem>
          <button
            type="button"
            onClick={onSignOut}
            className="block rounded px-3 py-2 data-focus:bg-gray-100"
          >
            Sign out
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}
```
