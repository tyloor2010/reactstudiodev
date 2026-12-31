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
version: 0.18.1
released: 2026-04-21
verified: 2026-12-31
repositoryUrl: https://github.com/excalidraw/excalidraw
websiteUrl: https://excalidraw.com
documentationUrl: https://docs.excalidraw.com
purpose: Excalidraw is a drawing board that runs in the browser and saves to an open JSON format. The same editor is published as a React component for other apps.
useCases:
  - Explaining an idea during a call
  - Architecture diagrams kept next to code
  - Adding a whiteboard to your own product
features:
  - Infinite canvas
  - Export to PNG, SVG and JSON
  - Shape libraries
  - Live collaboration on the hosted site
architecture: The editor is a React component that draws on a canvas. The website wraps it with storage in the browser and an optional collaboration server.
requirements:
  - A modern browser to use it
  - Node.js to build it or to add the component to your app
languages:
  - typescript
technologies:
  - react
tags:
  - whiteboard
  - diagrams
  - collaboration
installation:
  - label: npm
    command: npm install react react-dom @excalidraw/excalidraw
platforms:
  - Web
related:
  - knowledge/declarative-ui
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
