---
title: Uptime Kuma
summary: Checks whether your websites and services are up, and tells you when they aren't.
category: self-hosted-applications
subcategory: monitoring
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: MIT
version: 2.5.14
released: 2026-12-30
verified: 2026-12-31
repositoryUrl: https://github.com/louislam/uptime-kuma
websiteUrl: https://uptimekuma.org
documentationUrl: https://github.com/louislam/uptime-kuma/wiki
purpose: Uptime Kuma tests addresses at regular intervals, records how they respond and sends a message when something fails.
useCases:
  - Watching websites and home servers
  - A public status page
  - Reminders before a certificate expires
features:
  - HTTP, TCP, ping, DNS and other checks
  - Many notification services
  - Status pages
  - Certificate expiry checks
architecture: A Node.js server runs the checks and sends live updates to a Vue dashboard over WebSocket. Results are stored in a local database.
requirements:
  - Docker, or Node.js 20.4 or later
  - A local disk for its data; network file systems aren't supported
databases:
  - SQLite
  - MariaDB
dockerImage: louislam/uptime-kuma
languages:
  - javascript
technologies:
  - vue
  - nodejs
  - docker
  - sqlite
tags:
  - self-hosted
  - monitoring
  - status-page
installation:
  - label: Docker
    command: docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2
platforms:
  - Web
---

## Run it

Start the container with the command above, then open `http://localhost:3001` and create the administrator account. Choose **Add New Monitor**, enter an address and pick how you want to be told.

The project also offers a Compose file:

```bash
mkdir uptime-kuma
cd uptime-kuma
curl -o compose.yaml https://raw.githubusercontent.com/louislam/uptime-kuma/master/compose.yaml
docker compose up -d
```

## Good to know

Run it on a different machine or network from the services it watches. Otherwise one failure silences both.
