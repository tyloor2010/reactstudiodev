---
title: Excalidraw
summary: A virtual whiteboard for sketching diagrams and wireframes with a hand-drawn look, usable on its own or inside your React app.
category: self-hosted-applications
subcategory: collaboration
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: MIT
version: "0.18.1"
repositoryUrl: https://github.com/excalidraw/excalidraw
websiteUrl: https://excalidraw.com
documentationUrl: https://docs.excalidraw.com
languages: [typescript]
technologies: [react]
tags: [whiteboard, diagrams, collaboration]
platforms: [Web]
installation:
  - label: npm
    command: npm install react react-dom @excalidraw/excalidraw
dependencies: [react, react-dom]
related: [knowledge/declarative-ui]
---
## Getting started

You can draw at [excalidraw.com](https://excalidraw.com) without installing anything. To put the editor in your own app, install the package and import its stylesheet.

## Usage example

The editor fills its parent, so the parent needs a height.

```tsx
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

export default function Whiteboard() {
  return (
    <div style={{ height: "500px" }}>
      <Excalidraw />
    </div>
  );
}
```

## What it offers

- An infinite canvas with shapes, arrows, text and free drawing.
- Arrows that stay attached to the shapes they connect.
- Mermaid definitions converted into shapes you can keep editing.
- Export to PNG, SVG or the open `.excalidraw` JSON format.

## Contributing

Issues and pull requests are handled in the GitHub repository. Read the contributing section of the documentation before opening a pull request.
