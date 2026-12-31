---
title: Home Assistant
summary: Controls lights, sensors and appliances from many makers in one place, inside your own home.
category: practical-engineering
subcategory: home-automation
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: Apache-2.0
version: 2026.12.4
released: 2026-12-28
verified: 2026-12-31
repositoryUrl: https://github.com/home-assistant/core
websiteUrl: https://www.home-assistant.io
documentationUrl: https://www.home-assistant.io/docs/
purpose: Home Assistant connects devices that don't normally work together and automates them. It runs locally, so most of it keeps working without the internet.
useCases:
  - Lights and heating that follow your day
  - Watching energy use
  - Joining devices from different makers
features:
  - Integrations for many brands
  - Automations with a visual editor
  - Energy dashboard
  - Phone apps and voice control
architecture: An asyncio core written in Python keeps the state of every device and passes events between integrations. Automations react to those events, and a recorder stores history in a database.
requirements:
  - A small computer that stays on, such as a Raspberry Pi or a mini PC
  - For the full version, its own system or a virtual machine with 2 GB of memory and 2 processors
  - Radio sticks for Zigbee or Z-Wave devices
databases:
  - SQLite
  - MariaDB
  - PostgreSQL
dockerImage: ghcr.io/home-assistant/home-assistant
languages:
  - python
technologies:
  - docker
  - asyncio
  - sqlite
  - mqtt
tags:
  - smart-home
  - iot
  - automation
  - self-hosted
platforms:
  - Linux
  - Android
  - iOS
  - Web
---

## Run it

Home Assistant OS on its own device is the easiest choice, because it includes backups and add-ons. On an existing Linux server, use the container. Change the time zone and the folder.

```bash
docker run -d \
  --name homeassistant \
  --privileged \
  --restart=unless-stopped \
  --stop-timeout 60 \
  -e TZ=Africa/Cairo \
  -v /path/to/config:/config \
  -v /run/dbus:/run/dbus:ro \
  --network=host \
  ghcr.io/home-assistant/home-assistant:stable
```

Open `http://localhost:8123`. It searches the network for devices during the first setup.
