---
title: Umami
summary: Website statistics on your own server, without cookies.
category: self-hosted-applications
subcategory: analytics-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 3.5.1
released: 2026-12-02
verified: 2026-12-31
repositoryUrl: https://github.com/umami-software/umami
websiteUrl: https://umami.is
documentationUrl: https://docs.umami.is
purpose: Umami counts visits, pages, sources and custom events for any number of websites, and shows them on a simple dashboard.
useCases:
  - Statistics for company and personal sites
  - Measuring sign-ups and other events
  - Sharing a public report
features:
  - Several websites in one installation
  - Custom events
  - Small tracking script
  - Shared report links
architecture: A Next.js app receives visits from the tracking script, stores them in PostgreSQL and shows the dashboard.
requirements:
  - Docker with Docker Compose
  - PostgreSQL, included in the Compose file
  - Two random secrets you generate once
databases:
  - PostgreSQL
dockerImage: ghcr.io/umami-software/umami
languages:
  - typescript
technologies:
  - nextjs
  - react
  - postgresql
  - docker
tags:
  - self-hosted
  - analytics
  - privacy
platforms:
  - Web
---

## Run it

```bash
git clone https://github.com/umami-software/umami.git
cd umami
echo "APP_SECRET=$(openssl rand -hex 32)" > .env
docker compose up -d
```

Before using it for real, open `docker-compose.yml` and replace the example `TWO_FACTOR_ENCRYPTION_KEY` with your own output of `openssl rand -hex 32`. The dashboard is on port 3000. Change the default password from the documentation at your first sign-in, then add a website to get its tracking script.
