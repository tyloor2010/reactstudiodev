---
title: React Spring
summary: Animates values with spring physics instead of fixed durations.
category: frontend-development
subcategory: animation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 10.1.2
released: 2026-06-24
verified: 2026-12-31
supportedVersions: react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0, react-dom ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/pmndrs/react-spring
documentationUrl: https://www.react-spring.dev/docs/getting-started
purpose: React Spring moves values the way a spring would, so an animation that is interrupted continues from its current speed. Values update outside React's render cycle.
solves:
  - Animations that jump when interrupted
  - Choosing durations and curves by trial
useCases:
  - Cards and sheets that follow a finger
  - Numbers that count up
  - Transitions between lists
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - animation
  - physics
packages:
  - manager: npm
    name: "@react-spring/web"
installation:
  - label: npm
    command: npm install @react-spring/web
  - label: pnpm
    command: pnpm add @react-spring/web
  - label: Yarn
    command: yarn add @react-spring/web
  - label: Bun
    command: bun add @react-spring/web
dependencies:
  - csstype
  - "@react-spring/core"
  - "@react-spring/types"
  - "@react-spring/shared"
  - "@react-spring/animated"
alternatives:
  - libraries/motion
  - libraries/anime-js
---

## How it works

`useSpring` returns animated values for use on `animated` elements, which change the DOM directly without re-rendering the component. Tension, friction and mass describe the spring. `to` derives one value from another. `useTransition` handles items that enter and leave.

## Example

```tsx
import { animated, useSpring } from "@react-spring/web";

export function Balance({ amount }: { amount: number }) {
  const { value } = useSpring({ from: { value: 0 }, value: amount });
  return (
    <animated.output>
      {value.to((n) => n.toLocaleString("en", { maximumFractionDigits: 0 }))}
    </animated.output>
  );
}

export function Drawer({ open }: { open: boolean }) {
  const style = useSpring({ x: open ? 0 : -280, config: { tension: 260, friction: 30 } });
  return <animated.aside style={{ ...style, width: 280 }}>Menu</animated.aside>;
}
```
