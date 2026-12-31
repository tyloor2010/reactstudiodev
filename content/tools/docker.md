---
title: Docker
summary: Packages an app with everything it needs, so it runs the same way on every machine.
category: development-environments
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://www.docker.com
documentationUrl: https://docs.docker.com
technologies: [docker]
tags: [containers, self-hosted]
platforms: [Windows, macOS, Linux]
features: [Build images, Run containers, Compose several services, Share images through registries]
pricing: freemium
pricingNote: Docker Desktop needs a paid plan in larger companies. Check the current terms on the Docker website.
related: [knowledge/container, projects/postgresql]
---
## First steps

Check the installation by running a small test image.

```bash
docker run --rm hello-world
```

A `Dockerfile` describes how to build an image for your own app.

```docker
FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
```

Copying the package files first lets Docker reuse the installed dependencies when only your code changes.
