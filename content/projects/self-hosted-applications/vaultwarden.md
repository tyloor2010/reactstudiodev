---
title: Vaultwarden
summary: A light server for the Bitwarden password apps, written in Rust.
category: self-hosted-applications
subcategory: password-managers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: AGPL-3.0
version: 1.38.0
released: 2026-12-20
verified: 2026-12-31
repositoryUrl: https://github.com/dani-garcia/vaultwarden
documentationUrl: https://github.com/dani-garcia/vaultwarden/wiki
purpose: Vaultwarden implements the Bitwarden server API in one small program. The official Bitwarden apps and browser extensions connect to it, while the encrypted vault stays on your server.
useCases:
  - Passwords for a family or small team
  - Running a password manager on a small home server
features:
  - Works with Bitwarden's own apps
  - Shared collections for organizations
  - Two-factor sign-in
  - File attachments
architecture: A Rust web server offers the API and the web vault. Passwords are encrypted in the app before they are sent, so the server stores only encrypted data.
requirements:
  - Docker or another container runtime
  - HTTPS through a reverse proxy, because browsers refuse the needed encryption functions without it
  - A backup of the data folder
databases:
  - SQLite
  - MySQL
  - PostgreSQL
dockerImage: vaultwarden/server
languages:
  - rust
technologies:
  - docker
  - sqlite
  - mysql
  - postgresql
tags:
  - self-hosted
  - passwords
  - security
platforms:
  - Web
  - Windows
  - macOS
  - Linux
  - Android
  - iOS
---

## Run it

Replace the address with your own. The port is only opened locally, for a reverse proxy to use.

```bash
docker run --detach --name vaultwarden \
  --env DOMAIN="https://vault.example.com" \
  --volume /vw-data/:/data/ \
  --restart unless-stopped \
  --publish 127.0.0.1:8000:80 \
  vaultwarden/server:latest
```

Point a reverse proxy such as Traefik at port 8000, open the site and create your account. Then turn off new sign-ups with `SIGNUPS_ALLOWED=false`.

## Good to know

This is an independent project and isn't affiliated with Bitwarden. Back up `/vw-data` regularly, since it holds every password.
