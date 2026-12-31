---
title: ws
summary: A plain WebSocket server and client for Node.js.
category: backend-development
subcategory: websockets
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 8.23.4
released: 2026-12-18
verified: 2026-12-31
supportedVersions: Node.js >=10.0.0
repositoryUrl: https://github.com/websockets/ws
documentationUrl: https://github.com/websockets/ws/tree/master/doc
purpose: ws implements the WebSocket protocol and little else. Any standard client, including the browser's own WebSocket, can connect to it.
solves:
  - Accepting WebSocket connections in Node.js
  - Overhead of a larger messaging library
useCases:
  - Streaming prices or logs
  - Bridges to devices and other services
  - Building your own protocol
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - websocket
tags:
  - websocket
  - realtime
  - lightweight
packages:
  - manager: npm
    name: ws
installation:
  - label: npm
    command: npm install ws
  - label: pnpm
    command: pnpm add ws
  - label: Yarn
    command: yarn add ws
  - label: Bun
    command: bun add ws
platforms:
  - Node.js
alternatives:
  - libraries/socket-io
---

## How it works

Rooms, reconnection and message formats are left to you. A connection can die without closing, so servers send a ping regularly and end connections that don't answer. Browsers don't apply CORS to WebSockets, so check the `Origin` header and authenticate during the upgrade.

## Example

A server that sends each message to everyone else and removes dead connections.

```ts
import { WebSocket, WebSocketServer } from "ws";

const server = new WebSocketServer({ port: 8080, maxPayload: 64 * 1024 });
const alive = new WeakSet<WebSocket>();

server.on("connection", (socket) => {
  alive.add(socket);
  socket.on("pong", () => alive.add(socket));
  socket.on("error", console.error);
  socket.on("message", (data, isBinary) => {
    for (const client of server.clients) {
      if (client !== socket && client.readyState === WebSocket.OPEN) {
        client.send(data, { binary: isBinary });
      }
    }
  });
});

setInterval(() => {
  for (const client of server.clients) {
    if (!alive.delete(client)) client.terminate();
    else client.ping();
  }
}, 30_000);
```
