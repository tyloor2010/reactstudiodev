---
title: Phaser
summary: A 2D game framework for the browser with scenes, physics, input, sound and animation.
category: game-development
subcategory: 2d-game-engines
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.3.0
released: 2026-12-10
verified: 2026-12-31
repositoryUrl: https://github.com/phaserjs/phaser
websiteUrl: https://phaser.io
documentationUrl: https://docs.phaser.io
purpose: Phaser provides the main loop, rendering and physics of a 2D game, so your code describes only the scenes and rules.
solves:
  - Writing a game loop, input and collision code
  - Loading and animating sprites
useCases:
  - Browser games
  - Playable ads and lessons
  - Game prototypes
languages:
  - typescript
  - javascript
technologies:
  - webgl
tags:
  - game-development
  - 2d
packages:
  - manager: npm
    name: phaser
installation:
  - label: npm
    command: npm install phaser
  - label: pnpm
    command: pnpm add phaser
  - label: Yarn
    command: yarn add phaser
  - label: Bun
    command: bun add phaser
dependencies:
  - eventemitter3
platforms:
  - Browser
---

## Usage

```javascript
import * as Phaser from "phaser";

class Main extends Phaser.Scene {
  create() {
    this.box = this.add.rectangle(200, 150, 40, 40, 0x222222);
    this.keys = this.input.keyboard.createCursorKeys();
  }

  update(time, delta) {
    const step = 0.2 * delta;
    if (this.keys.left.isDown) this.box.x -= step;
    if (this.keys.right.isDown) this.box.x += step;
  }
}

new Phaser.Game({ width: 400, height: 300, scene: Main });
```

## Good to know

Multiply movement by `delta`, the time since the last frame. The game then runs at the same speed on slow and fast screens.
