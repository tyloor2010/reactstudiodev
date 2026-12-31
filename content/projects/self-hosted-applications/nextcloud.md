---
title: Nextcloud All-in-One
summary: File storage and sharing on your own server, with calendar, office documents, calls and backups set up for you.
category: self-hosted-applications
subcategory: file-management-and-storage
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: AGPL-3.0
version: 15.3.2
released: 2026-12-18
verified: 2026-12-31
repositoryUrl: https://github.com/nextcloud/all-in-one
websiteUrl: https://nextcloud.com/all-in-one/
documentationUrl: https://github.com/nextcloud/all-in-one#readme
purpose: Nextcloud keeps files, calendars and contacts on a server you control and syncs them to computers and phones. All-in-One is the official way to install it with its companion services.
useCases:
  - Replacing a commercial cloud drive
  - Sharing files with a team or clients
  - Editing documents together
features:
  - File sync and sharing
  - Calendar, contacts and tasks
  - Office documents in the browser
  - Video calls
  - Built-in backups
architecture: "A main container starts and updates the others: the Nextcloud app, a web server, PostgreSQL, Redis and optional services such as Collabora and Talk."
requirements:
  - A Linux server with Docker, or Docker Desktop
  - A domain name that points to the server
  - Open ports 80, 443, 8080 and 8443
databases:
  - PostgreSQL
dockerImage: ghcr.io/nextcloud-releases/all-in-one
languages:
  - php
technologies:
  - docker
  - postgresql
  - redis
tags:
  - self-hosted
  - file-sharing
  - office
  - collaboration
platforms:
  - Web
  - Windows
  - macOS
  - Linux
  - Android
  - iOS
---

## Run it

This is the project's own command. The container name must stay as it is.

```bash
sudo docker run \
  --init \
  --sig-proxy=false \
  --name nextcloud-aio-mastercontainer \
  --restart always \
  --publish 80:80 \
  --publish 8080:8080 \
  --publish 8443:8443 \
  --volume nextcloud_aio_mastercontainer:/mnt/docker-aio-config \
  --volume /var/run/docker.sock:/var/run/docker.sock:ro \
  ghcr.io/nextcloud-releases/all-in-one:latest
```

Open `https://your-server-address:8080`, save the password it shows, enter your domain and start the containers. The page uses a self-signed certificate, so the browser warns you the first time.

## Good to know

Access to the Docker socket gives this container control over Docker on the machine. The documentation describes a manual installation for servers where that isn't acceptable.
