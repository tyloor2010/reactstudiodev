---
title: Lucide React
summary: Consistent outline icons as React components, where only the icons you import are bundled.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: ISC
version: 1.97.0
released: 2026-12-30
verified: 2026-12-31
supportedVersions: react ^16.5.1 || ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/lucide-icons/lucide
websiteUrl: https://lucide.dev
documentationUrl: https://lucide.dev/guide/packages/lucide-react
purpose: Lucide is a community icon set that continued from Feather Icons. The React package exports every icon as an SVG component with props for size, color and stroke width.
solves:
  - Mixing icons that differ in weight and size
  - Loading a whole icon font for a few symbols
useCases:
  - Buttons, menus and empty states
  - Matching icon weight to text
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - icons
  - svg
packages:
  - manager: npm
    name: lucide-react
installation:
  - label: npm
    command: npm install lucide-react
  - label: pnpm
    command: pnpm add lucide-react
  - label: Yarn
    command: yarn add lucide-react
  - label: Bun
    command: bun add lucide-react
---

## How it works

Icons are drawn on a 24 by 24 grid and take their color from the surrounding text. `absoluteStrokeWidth` keeps lines the same thickness at any size. An icon-only button needs an `aria-label`, since the drawing itself says nothing to a screen reader.

## Example

```tsx
import { LoaderCircle, Trash2, type LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  label: string;
  busy?: boolean;
  onClick: () => void;
}

function IconButton({ icon: Icon, label, busy = false, onClick }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} disabled={busy} onClick={onClick}>
      {busy ? <LoaderCircle className="spin" size={18} /> : <Icon size={18} strokeWidth={1.75} />}
    </button>
  );
}

export function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return <IconButton icon={Trash2} label="Delete" onClick={onDelete} />;
}
```
