---
title: Frigate
summary: Records security cameras and recognizes people, cars and animals on your own hardware.
category: practical-engineering
subcategory: computer-vision
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.18.4
released: 2026-12-06
verified: 2026-12-31
repositoryUrl: https://github.com/blakeblackshear/frigate
websiteUrl: https://frigate.video
documentationUrl: https://docs.frigate.video
purpose: Frigate looks for movement in camera streams and checks only those areas for objects. It keeps recordings and sends events without using a cloud service.
useCases:
  - Home and shop security
  - Alerts for people but not for moving trees
  - Camera events in Home Assistant
features:
  - Local object detection
  - Recording by movement or time
  - Zones and masks
  - Integration with Home Assistant
architecture: FFmpeg reads each camera. A light motion check chooses parts of the picture, and a detector on a GPU or other accelerator recognizes objects. Events go to SQLite and MQTT.
requirements:
  - Linux with Docker
  - IP cameras that offer an RTSP stream, ideally with H.264
  - A supported GPU or detection accelerator
  - A disk suited to constant recording
databases:
  - SQLite
dockerImage: ghcr.io/blakeblackshear/frigate
languages:
  - python
  - typescript
technologies:
  - docker
  - sqlite
  - mqtt
  - react
tags:
  - computer-vision
  - cameras
  - surveillance
  - self-hosted
platforms:
  - Linux
related:
  - projects/home-assistant
---

## Run it

Create `config/config.yml` and put in your camera's address.

```yaml
mqtt:
  enabled: false

cameras:
  entrance:
    ffmpeg:
      inputs:
        - path: rtsp://user:password@192.168.1.20:554/stream
          roles: [detect, record]
```

Save this as `compose.yml` next to the `config` folder, then run `docker compose up -d`.

```yaml
services:
  frigate:
    image: ghcr.io/blakeblackshear/frigate:stable
    restart: unless-stopped
    stop_grace_period: 30s
    shm_size: "256mb"
    volumes:
      - /etc/localtime:/etc/localtime:ro
      - ./config:/config
      - ./storage:/media/frigate
      - type: tmpfs
        target: /tmp/cache
        tmpfs:
          size: 1000000000
    ports:
      - "8971:8971"
```

The page is at `https://localhost:8971`; the first password is in the container's log. Without an accelerator, detection uses the processor and is only suitable for a test. The hardware page explains how to add one.
