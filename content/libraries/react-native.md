---
title: React Native
summary: Builds Android and iOS apps with React, using each platform's native interface components.
category: mobile-development
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "0.89.1"
supportedVersions: React 19
repositoryUrl: https://github.com/facebook/react-native
websiteUrl: https://reactnative.dev
documentationUrl: https://reactnative.dev/docs/getting-started
languages: [typescript, javascript]
technologies: [react, react-native]
tags: [mobile, user-interface]
packages: [{ manager: npm, name: react-native }]
installation: [{ label: Expo, command: npx create-expo-app@latest }]
dependencies: [react]
platforms: [Android, iOS]
related: [knowledge/declarative-ui]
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
