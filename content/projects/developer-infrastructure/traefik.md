---
title: Traefik Proxy
summary: A reverse proxy that finds your containers by itself and gets their HTTPS certificates.
category: developer-infrastructure
subcategory: api-gateways-and-proxies
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.8.3
released: 2026-12-17
verified: 2026-12-31
repositoryUrl: https://github.com/traefik/traefik
websiteUrl: https://traefik.io/traefik/
documentationUrl: https://doc.traefik.io/traefik/
purpose: Traefik receives web traffic and sends it to the right service. It watches Docker, Kubernetes or files for changes and updates its routes without a restart.
useCases:
  - Several sites on one server
  - Automatic HTTPS for self-hosted apps
  - Entry point of a Kubernetes cluster
features:
  - Automatic discovery of services
  - Certificates from Let's Encrypt
  - Load balancing and health checks
  - Middleware for sign-in, limits and redirects
architecture: Entry points listen on ports, routers match requests by host or path, middleware changes them, and services forward them. Providers such as Docker supply this configuration.
requirements:
  - Docker, Kubernetes or a server for the program
  - A domain and open ports 80 and 443 for certificates
dockerImage: traefik
languages:
  - go
technologies:
  - docker
  - kubernetes
tags:
  - reverse-proxy
  - load-balancing
  - https
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

Save this as `compose.yml`. It serves one example app at `http://whoami.localhost`.

```yaml
services:
  traefik:
    image: traefik:v3.8
    command:
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.web.address=:80
    ports:
      - "80:80"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro

  whoami:
    image: traefik/whoami
    labels:
      - traefik.enable=true
      - traefik.http.routers.whoami.rule=Host(`whoami.localhost`)
      - traefik.http.routers.whoami.entrypoints=web
```

```bash
docker compose up -d
curl -H "Host: whoami.localhost" http://localhost
```

## Good to know

Access to the Docker socket is powerful even when it is read-only. On a public server, put a restricted socket proxy in between.
