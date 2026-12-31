---
title: Immich
summary: Backs up phone photos to your own server, with search, faces, maps and shared albums.
category: self-hosted-applications
subcategory: file-management-and-storage
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: AGPL-3.0
version: 4.0.1
released: 2026-12-21
verified: 2026-12-31
repositoryUrl: https://github.com/immich-app/immich
websiteUrl: https://immich.app
documentationUrl: https://docs.immich.app
purpose: Immich copies photos and videos from phones to a server and makes them easy to browse and search, much like a commercial photo service.
useCases:
  - A private photo library for a family
  - Automatic backup of phone photos
  - Finding pictures by what they show
features:
  - Automatic backup from phones
  - Search by content and face
  - Shared albums
  - Map and timeline
architecture: A NestJS server and a Svelte site use PostgreSQL with a vector extension for search. A separate Python service recognizes faces and objects, and Valkey holds the queue of jobs.
requirements:
  - Docker with Docker Compose
  - At least 6 GB of memory, 8 GB recommended
  - At least 2 processor cores, 4 recommended
  - A 64-bit Linux system recommended
databases:
  - PostgreSQL
dockerImage: ghcr.io/immich-app/immich-server
languages:
  - typescript
  - dart
  - python
technologies:
  - docker
  - postgresql
  - redis
  - svelte
tags:
  - self-hosted
  - photos
  - backup
platforms:
  - Web
  - Android
  - iOS
---

## Run it

```bash
mkdir immich-app
cd immich-app
wget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml
wget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env
```

Edit `.env`: set `UPLOAD_LOCATION` to a folder with enough space and choose your own `DB_PASSWORD`. Then start it and open `http://localhost:2283`.

```bash
docker compose up -d
```

## Good to know

The first person to register becomes the administrator. Keep another copy of your photos elsewhere; one server isn't a backup.
