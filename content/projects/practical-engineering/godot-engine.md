---
title: Godot Engine
summary: A 2D and 3D game engine with one editor for scenes, scripting, animation and export to desktop, mobile and web.
category: practical-engineering
subcategory: game-engines
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.8-stable
released: 2026-12-10
verified: 2026-12-31
repositoryUrl: https://github.com/godotengine/godot
websiteUrl: https://godotengine.org
documentationUrl: https://docs.godotengine.org
purpose: Godot is a complete tool for making games. The editor covers scenes, scripts, animation, sound and testing, and exports the finished game to several platforms.
useCases:
  - 2D and 3D games
  - Interactive exhibits and simulations
  - Learning how games are made
features:
  - Separate 2D and 3D engines
  - GDScript and C# scripting
  - Visual animation editor
  - Export to desktop, mobile and web
architecture: The engine is written in C++. A game is a tree of scenes made of nodes, and scripts attach behaviour to nodes. Servers for rendering, physics and audio do the heavy work underneath.
requirements:
  - A graphics card with Vulkan, Direct3D 12, Metal or OpenGL 3.3 support
  - The .NET SDK if you write scripts in C#
languages:
  - cpp
tags:
  - game-development
  - 3d
  - editor
platforms:
  - Windows
  - macOS
  - Linux
  - Android
  - Web
related:
  - libraries/phaser
---

## Run it

1. Download the editor from the [Godot website](https://godotengine.org/download). It is one program and needs no installer.
2. Open it, choose **Create**, and pick an empty folder.
3. Add a scene, save it and press **F5** to play.

The editor also runs projects from the terminal, which is useful for automated tests and exports:

```bash
godot --path my-game --headless --export-release "Linux" build/my-game.x86_64
```

The name in quotes must match an export preset you created in the editor.

## How projects are organized

A Godot game is a tree of scenes. Each scene is a tree of nodes, and each node does one job, such as drawing a sprite or detecting a collision. Scenes can be placed inside other scenes, so a player or an enemy is built once and reused.

## License notes

Games made with Godot belong to their authors. The engine asks for no royalties.

## Contributing

The [contributing guide](https://github.com/godotengine/godot/blob/master/CONTRIBUTING.md) covers bug reports, proposals and pull requests.
