---
title: Phaser
summary: A framework for 2D browser games, with scenes, sprites, physics, input and sound.
category: game-development
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "4.3.0"
repositoryUrl: https://github.com/phaserjs/phaser
websiteUrl: https://phaser.io
documentationUrl: https://docs.phaser.io
languages: [javascript, typescript]
technologies: [webgl]
tags: [game-development, graphics]
packages: [{ manager: npm, name: phaser }]
installation: [{ label: npm, command: npm install phaser }]
dependencies: [eventemitter3]
platforms: [Browser]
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
