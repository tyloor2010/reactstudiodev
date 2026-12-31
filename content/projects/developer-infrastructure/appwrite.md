---
title: Appwrite
summary: A self-hosted back end for web and mobile apps, with accounts, databases, files and functions.
category: developer-infrastructure
subcategory: backend-as-a-service
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 2.8.2
released: 2026-12-23
verified: 2026-12-31
repositoryUrl: https://github.com/appwrite/appwrite
websiteUrl: https://appwrite.io
documentationUrl: https://appwrite.io/docs
purpose: Appwrite offers the common parts of a back end through one API and libraries for many languages, so an app can start without writing its own server.
useCases:
  - Mobile and web apps that need accounts and data
  - Prototypes that may later become products
features:
  - Accounts with many sign-in methods
  - Databases and file storage
  - Serverless functions
  - Live events
  - Web console
architecture: "Appwrite is a set of containers: an API written in PHP, workers for background jobs, a database, Redis and a proxy. Functions run in containers of their own."
requirements:
  - Docker with Docker Compose v2
  - A computer or server that meets the sizes in the self-hosting guide
dockerImage: appwrite/appwrite
languages:
  - php
  - typescript
technologies:
  - docker
  - redis
tags:
  - backend
  - authentication
  - storage
  - functions
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

The installer runs in a container and writes the Compose files to a new `appwrite` folder.

```bash
docker run -it --rm \
  --publish 127.0.0.1:20080:20080 \
  --volume /var/run/docker.sock:/var/run/docker.sock \
  --volume "$(pwd)"/appwrite:/usr/src/code/appwrite:rw \
  --entrypoint="install" \
  appwrite/appwrite:2.8.2
```

Open the address it prints and complete the setup. The console is then at `http://localhost`. On macOS and Windows, the first start can take a few minutes.
