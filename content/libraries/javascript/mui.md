---
title: Material UI
summary: A large set of React components that follow Google's Material Design, with a theme for colors, type and spacing.
category: frontend-development
subcategory: component-libraries
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.6.0
released: 2026-11-23
verified: 2026-12-31
supportedVersions: react ^17.0.0 || ^18.0.0 || ^19.0.0, react-dom ^17.0.0 || ^18.0.0 || ^19.0.0
repositoryUrl: https://github.com/mui/material-ui
websiteUrl: https://mui.com/material-ui/
documentationUrl: https://mui.com/material-ui/getting-started/
purpose: Material UI gives a React app ready-made buttons, dialogs, inputs and navigation that behave consistently and work with a keyboard. A theme object changes the look of all of them.
solves:
  - Building accessible form controls and dialogs from scratch
  - Keeping spacing, color and type consistent across a team
useCases:
  - Internal tools and admin panels
  - Products that adopt Material Design
  - Prototypes that need working components quickly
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
    name: "@mui/material"
installation:
  - label: npm
    command: npm install @mui/material
  - label: pnpm
    command: pnpm add @mui/material
  - label: Yarn
    command: yarn add @mui/material
  - label: Bun
    command: bun add @mui/material
dependencies:
  - clsx
  - csstype
  - react-is
  - "@mui/types"
  - "@mui/utils"
  - prop-types
  - "@mui/system"
  - "@babel/runtime"
  - "@popperjs/core"
  - react-transition-group
  - "@mui/core-downloads-tracker"
  - "@types/react-transition-group"
alternatives:
  - libraries/ant-design
  - libraries/mantine
  - libraries/chakra-ui
---

## How it works

Components read their styles from the nearest `ThemeProvider`. Small changes go in the `sx` prop, which accepts theme values such as `p: 2` for the second spacing step. Repeated changes belong in the theme, where each component has default props and style overrides. Styling uses Emotion, so `@emotion/react` and `@emotion/styled` are installed next to it.

## Example

```tsx
import { Alert, Button, CssBaseline, Stack, TextField } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState } from "react";

const theme = createTheme({
  palette: { primary: { main: "#0f766e" } },
  shape: { borderRadius: 10 },
});

export function Subscribe() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Stack spacing={2} sx={{ maxWidth: 360, p: 3 }}>
        <TextField label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <Button variant="contained" disabled={!email} onClick={() => setSent(true)}>
          Subscribe
        </Button>
        {sent && <Alert severity="success">Check your inbox</Alert>}
      </Stack>
    </ThemeProvider>
  );
}
```
