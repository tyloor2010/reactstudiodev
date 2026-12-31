---
title: Mantine
summary: React components and hooks styled with plain CSS files, with light and dark color schemes built in.
category: frontend-development
subcategory: component-libraries
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.9.3
released: 2026-12-29
verified: 2026-12-31
supportedVersions: react ^19.2.0, react-dom ^19.2.0, @mantine/hooks 9.9.3
repositoryUrl: https://github.com/mantinedev/mantine
websiteUrl: https://mantine.dev/
documentationUrl: https://mantine.dev/getting-started/
purpose: Mantine supplies accessible components together with a separate package of hooks for common browser tasks. Its styles are static CSS, so nothing is generated while the app runs.
solves:
  - Adding a dark color scheme to a whole app
  - Combining separate packages for inputs, overlays and hooks
  - Runtime cost of CSS-in-JS
useCases:
  - Dashboards and internal tools
  - Apps that switch between light and dark
  - Server-rendered React sites
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - components
  - hooks
  - theming
packages:
  - manager: npm
    name: "@mantine/core"
installation:
  - label: npm
    command: npm install @mantine/core
  - label: pnpm
    command: pnpm add @mantine/core
  - label: Yarn
    command: yarn add @mantine/core
  - label: Bun
    command: bun add @mantine/core
dependencies:
  - clsx
  - type-fest
  - "@floating-ui/react"
  - react-number-format
  - react-remove-scroll
alternatives:
  - libraries/mui
  - libraries/chakra-ui
  - libraries/ant-design
---

## How it works

Wrap the app in `MantineProvider` and import the package's stylesheet once. Each component exposes the names of its inner parts, so a CSS module can restyle one part with `classNames`. Colors have ten shades, and a theme can add its own. Related packages cover dates, charts, notifications and forms.

## Example

```tsx
import "@mantine/core/styles.css";

import { Button, Group, MantineProvider, Modal, Text, createTheme } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

const theme = createTheme({ primaryColor: "teal", defaultRadius: "md" });

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <MantineProvider theme={theme}>
      <Modal opened={opened} onClose={close} title="Delete this project?">
        <Text size="sm">Its files are removed for everyone.</Text>
        <Group justify="flex-end" mt="md">
          <Button variant="default" onClick={close}>
            Keep it
          </Button>
          <Button color="red" onClick={onDelete}>
            Delete
          </Button>
        </Group>
      </Modal>
      <Button onClick={open}>Delete project</Button>
    </MantineProvider>
  );
}
```
