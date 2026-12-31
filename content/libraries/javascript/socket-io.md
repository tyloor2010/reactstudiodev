---
title: Socket.IO
summary: Two-way events between server and browser, with reconnection, rooms and a fallback for blocked WebSockets.
category: backend-development
subcategory: websockets
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.8.4
released: 2026-09-25
verified: 2026-12-31
supportedVersions: Node.js >=10.2.0
repositoryUrl: https://github.com/socketio/socket.io
documentationUrl: https://socket.io/docs/v4/
purpose: Socket.IO sends named events over WebSocket or HTTP. It reconnects by itself and can broadcast to groups of clients called rooms.
solves:
  - Reconnecting after the network drops
  - Sending a message to one group of clients
  - Networks that block WebSockets
useCases:
  - Chat and presence
  - Live dashboards
  - Shared editing and games
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - websocket
tags:
  - websocket
  - realtime
packages:
  - manager: npm
    name: socket.io
installation:
  - label: npm
    command: npm install socket.io
  - label: pnpm
    command: pnpm add socket.io
  - label: Yarn
    command: yarn add socket.io
  - label: Bun
    command: bun add socket.io
dependencies:
  - cors
  - debug
  - accepts
  - engine.io
  - socket.io-parser
  - socket.io-adapter
platforms:
  - Node.js
alternatives:
  - libraries/ws
---

## How it works

Socket.IO has its own protocol on top of WebSocket, so clients need its client library; a plain WebSocket can't connect. By default, an event sent while a client is away is lost, so store anything important and send it again after reconnecting. Several servers share rooms through an adapter such as Redis.

## Example

```ts
import { createServer } from "node:http";
import { Server } from "socket.io";

interface ClientEvents {
  join: (room: string) => void;
  message: (room: string, text: string, saved: (id: string) => void) => void;
}
interface ServerEvents {
  message: (id: string, text: string) => void;
}

const http = createServer();
const io = new Server<ClientEvents, ServerEvents>(http, {
  cors: { origin: "https://app.example.com" },
});

io.on("connection", (socket) => {
  socket.on("join", (room) => void socket.join(room));
  socket.on("message", (room, text, saved) => {
    if (!socket.rooms.has(room)) return;
    const id = crypto.randomUUID();
    socket.to(room).emit("message", id, text);
    saved(id);
  });
});

http.listen(3000);
```
