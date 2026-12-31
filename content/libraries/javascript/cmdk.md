---
title: cmdk
summary: An unstyled command menu for React with filtering and keyboard selection.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: maintenance
license: MIT
version: 1.1.1
released: 2025-03-14
verified: 2026-12-31
supportedVersions: react ^18 || ^19 || ^19.0.0-rc, react-dom ^18 || ^19 || ^19.0.0-rc
repositoryUrl: https://github.com/dip/cmdk
documentationUrl: https://github.com/dip/cmdk#readme
purpose: cmdk is the search-and-run menu that opens with a shortcut such as Ctrl+K. It filters and ranks items as you type and handles arrow keys, groups and empty results.
solves:
  - Ranking matches as someone types
  - Keyboard selection in a filtered list
useCases:
  - Command palettes in apps
  - Searchable pickers and comboboxes
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - command-menu
  - search
  - accessibility
packages:
  - manager: npm
    name: cmdk
installation:
  - label: npm
    command: npm install cmdk
  - label: pnpm
    command: pnpm add cmdk
  - label: Yarn
    command: yarn add cmdk
  - label: Bun
    command: bun add cmdk
dependencies:
  - "@radix-ui/react-id"
  - "@radix-ui/react-dialog"
  - "@radix-ui/react-primitive"
  - "@radix-ui/react-compose-refs"
---

## How it works

Items filter by their text or `value`, and `keywords` adds words that should also match. `Command.Dialog` shows the menu in a dialog. When results come from a server, set `shouldFilter={false}` and render only the matches. Parts carry attributes such as `cmdk-item`, which CSS can target.

## Example

```tsx
import { Command } from "cmdk";
import { useEffect, useState } from "react";

export function CommandMenu({ go }: { go: (path: string) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setOpen((value) => !value);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const run = (path: string) => {
    setOpen(false);
    go(path);
  };

  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Command menu">
      <Command.Input placeholder="Where to?" />
      <Command.List>
        <Command.Empty>Nothing found</Command.Empty>
        <Command.Group heading="Pages">
          <Command.Item onSelect={() => run("/orders")}>Orders</Command.Item>
          <Command.Item keywords={["billing"]} onSelect={() => run("/invoices")}>
            Invoices
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
```
