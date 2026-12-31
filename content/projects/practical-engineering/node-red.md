---
title: Node-RED
summary: Connects devices, services and data by drawing lines between blocks.
category: practical-engineering
subcategory: iot-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 5.0.12
released: 2026-12-18
verified: 2026-12-31
repositoryUrl: https://github.com/node-red/node-red
websiteUrl: https://nodered.org
documentationUrl: https://nodered.org/docs/
purpose: Node-RED is a visual editor for programs that react to events. Each block does one job, and messages travel along the lines between them.
useCases:
  - Reading sensors and storing the values
  - Connecting industrial machines to a database
  - Home automation logic
features:
  - Editor in the browser
  - Large library of extra blocks
  - Custom JavaScript where needed
  - Dashboards through an add-on
architecture: A Node.js server runs the flows and serves the editor. Flows are saved as JSON, and extra blocks are npm packages.
requirements:
  - Docker, or a supported version of Node.js
  - A Raspberry Pi is enough for small projects
  - An MQTT broker for most sensor projects
dockerImage: nodered/node-red
languages:
  - javascript
technologies:
  - nodejs
  - docker
  - mqtt
tags:
  - iot
  - automation
  - visual-programming
installation:
  - label: Docker
    command: docker run -it -p 127.0.0.1:1880:1880 -v node_red_data:/data --name mynodered nodered/node-red
platforms:
  - Linux
  - macOS
  - Windows
related:
  - projects/home-assistant
---

## Run it

Start it with the command above and open `http://localhost:1880`.

## First flow

1. Drag **inject**, **function** and **debug** into the workspace and connect them in that order.
2. Open **function** and enter the code below.
3. Choose **Deploy** and press the button on **inject**. The message appears in the debug panel.

```javascript
const celsius = 20 + Math.random() * 10;
msg.payload = { celsius: Number(celsius.toFixed(1)), warm: celsius > 26 };
return msg;
```

## Good to know

The editor has no password at first, and anyone who can open it can run code. Set one before other machines can reach it.
