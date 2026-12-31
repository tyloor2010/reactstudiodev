---
title: Coolify
summary: Puts apps, databases and ready-made services on your own servers from a web page.
category: developer-infrastructure
subcategory: container-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 4.7.13
released: 2026-12-19
verified: 2026-12-31
repositoryUrl: https://github.com/coollabsio/coolify
websiteUrl: https://coolify.io
documentationUrl: https://coolify.io/docs/
purpose: Coolify works like a hosting service that you run yourself. It builds from a Git repository, sets up HTTPS and restarts apps, and it connects to servers over SSH.
useCases:
  - Hosting side projects on one server
  - Previews for pull requests
  - Installing other self-hosted apps
features:
  - Deployment from Git
  - Automatic certificates
  - Databases with scheduled backups
  - Many ready-made services
architecture: A Laravel app stores its state in PostgreSQL and controls Docker on each server over SSH. A proxy in front handles domains and certificates.
requirements:
  - A fresh Linux server with root access
  - At least 2 processor cores, 2 GB of memory and 10 GB of disk space, plus what your apps need
databases:
  - PostgreSQL
dockerImage: ghcr.io/coollabsio/coolify
languages:
  - php
technologies:
  - laravel
  - docker
  - postgresql
  - redis
tags:
  - deployment
  - hosting
  - self-hosted
platforms:
  - Linux
---

## Run it

Run the official script as root on a new server. Read it first at the same address.

```bash
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash
```

Open the address it prints and create the first account immediately, because the first person to register becomes the administrator.

## Good to know

Building apps needs memory. On a small server, build elsewhere or use a second server for builds.
