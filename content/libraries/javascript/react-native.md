---
title: React Native
summary: Builds Android and iOS apps with React, using each platform's native interface components.
category: mobile-development
subcategory: react-native
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.89.1
released: 2026-12-15
verified: 2026-12-31
supportedVersions: Node.js ^22.13.0 || ^24.3.0 || >= 26.0.0, react ^19.3.0
repositoryUrl: https://github.com/react/react-native
websiteUrl: https://reactnative.dev/
documentationUrl: https://reactnative.dev/docs/getting-started
purpose: React Native renders React components as native views. Most of the code is shared between platforms, and native code can be called where needed.
solves:
  - Writing the same app twice in two languages
  - Web views that don't feel native
useCases:
  - Apps for both Android and iOS
  - Adding React screens to an existing native app
languages:
  - typescript
  - javascript
technologies:
  - react
  - react-native
tags:
  - mobile
  - user-interface
packages:
  - manager: npm
    name: react-native
installation:
  - label: npm
    command: npm install react-native
  - label: pnpm
    command: pnpm add react-native
  - label: Yarn
    command: yarn add react-native
  - label: Bun
    command: bun add react-native
dependencies:
  - ws
  - anser
  - yargs
  - semver
  - promise
  - base64-js
  - invariant
  - scheduler
  - ansi-regex
  - nullthrows
  - tinyglobby
  - flow-parser
platforms:
  - Android
  - iOS
related:
  - knowledge/declarative-ui
---

## Usage

```tsx
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.screen}>
      <Text style={styles.count}>{count}</Text>
      <Pressable onPress={() => setCount((value) => value + 1)}>
        <Text>Add one</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: "center", justifyContent: "center" },
  count: { fontSize: 48 },
});
```

## Good to know

The React Native documentation recommends starting with a framework, and suggests Expo. The command above creates an Expo project.
