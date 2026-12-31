---
title: Motion
summary: Animation for React and plain JavaScript, with springs, layout changes, gestures and exit animations.
category: frontend-development
subcategory: animation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 15.0.4
released: 2026-12-30
verified: 2026-12-31
repositoryUrl: https://github.com/motiondivision/motion
documentationUrl: https://motion.dev/docs/react
purpose: Motion, formerly Framer Motion, animates components by describing the state they should reach. It can also animate elements that are leaving the page or changing place in a layout.
solves:
  - Animating an element before it is removed
  - Smooth movement when items in a list change order
  - Coordinating animation with drag and hover
useCases:
  - Opening and closing panels
  - Reorderable lists
  - Page transitions
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - animation
  - gestures
packages:
  - manager: npm
    name: motion
installation:
  - label: npm
    command: npm install motion
  - label: pnpm
    command: pnpm add motion
  - label: Yarn
    command: yarn add motion
  - label: Bun
    command: bun add motion
dependencies:
  - framer-motion
alternatives:
  - libraries/react-spring
  - libraries/anime-js
---

## How it works

A `motion` component animates whenever its `animate` prop changes. `AnimatePresence` keeps a removed child in the page until its `exit` animation ends. With `layout`, a component animates to its new position using transforms, even when CSS moved it. `MotionConfig` with `reducedMotion="user"` respects visitors who ask for less movement.

## Example

```tsx
import { AnimatePresence, MotionConfig, motion } from "motion/react";

interface Note {
  id: string;
  text: string;
}

export function Notes({ notes, onRemove }: { notes: Note[]; onRemove: (id: string) => void }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.2 }}>
      <ul>
        <AnimatePresence initial={false}>
          {notes.map((note) => (
            <motion.li
              key={note.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}
            >
              {note.text}
              <button type="button" onClick={() => onRemove(note.id)}>
                Remove
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
```
