---
title: Chakra UI
summary: React components styled through props that take values from a shared set of design tokens.
category: frontend-development
subcategory: component-libraries
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.38.0
released: 2026-11-03
verified: 2026-12-31
supportedVersions: react >=18, react-dom >=18, @emotion/react >=11
repositoryUrl: https://github.com/chakra-ui/chakra-ui
websiteUrl: https://chakra-ui.com/
documentationUrl: https://chakra-ui.com/docs/get-started/installation
purpose: Chakra UI combines accessible components with style props, so layout and appearance are written next to the markup while staying inside the design system.
solves:
  - Switching between component and stylesheet files for small changes
  - Colors and spacing that drift from the design
useCases:
  - Product interfaces built by small teams
  - Marketing pages that share a design system with an app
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
    name: "@chakra-ui/react"
installation:
  - label: npm
    command: npm install @chakra-ui/react
  - label: pnpm
    command: pnpm add @chakra-ui/react
  - label: Yarn
    command: yarn add @chakra-ui/react
  - label: Bun
    command: bun add @chakra-ui/react
dependencies:
  - csstype
  - "@ark-ui/react"
  - "@emotion/utils"
  - "@emotion/serialize"
  - "@emotion/is-prop-valid"
  - "@pandacss/is-valid-prop"
  - "@emotion/use-insertion-effect-with-fallbacks"
alternatives:
  - libraries/mui
  - libraries/mantine
  - libraries/ant-design
---

## How it works

A system object holds the tokens, and `ChakraProvider` passes it down. Style props such as `p="4"` or `bg="teal.500"` look up a token instead of a raw value. Composite components are used through their parts, for example `Card.Root` and `Card.Body`, so each part can be styled or replaced. Behaviour comes from Ark UI, which is built on state machines.

## Example

```tsx
import { Badge, Button, Card, ChakraProvider, HStack, defaultSystem } from "@chakra-ui/react";

interface PlanProps {
  name: string;
  price: string;
  onChoose: () => void;
}

export function PlanCard({ name, price, onChoose }: PlanProps) {
  return (
    <ChakraProvider value={defaultSystem}>
      <Card.Root maxW="sm">
        <Card.Body gap="3">
          <HStack justify="space-between">
            <Card.Title>{name}</Card.Title>
            <Badge colorPalette="green">Popular</Badge>
          </HStack>
          <Card.Description>{price} per month</Card.Description>
        </Card.Body>
        <Card.Footer>
          <Button colorPalette="teal" onClick={onChoose}>
            Choose {name}
          </Button>
        </Card.Footer>
      </Card.Root>
    </ChakraProvider>
  );
}
```
