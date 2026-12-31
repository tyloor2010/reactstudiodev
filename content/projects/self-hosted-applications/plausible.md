---
title: Plausible Community Edition
summary: Privacy-friendly website statistics that you can host yourself.
category: self-hosted-applications
subcategory: analytics-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
verified: 2026-12-31
repositoryUrl: https://github.com/plausible/community-edition
websiteUrl: https://plausible.io
documentationUrl: https://github.com/plausible/community-edition/wiki
purpose: Plausible shows visits, sources, pages and goals on one page, without cookies. The Community Edition is the self-hosted version of the paid service.
useCases:
  - Statistics for sites that avoid cookies
  - Measuring campaigns and goals
  - Replacing a larger analytics product
features:
  - One-page dashboard
  - Goals and custom events
  - Email reports
  - Automatic HTTPS certificate
architecture: An Elixir app receives events. ClickHouse stores the visits for fast counting, and PostgreSQL stores accounts and settings.
requirements:
  - Docker with Docker Compose
  - At least 2 GB of memory recommended
  - A processor with SSE 4.2 or NEON
  - A domain name for public use
databases:
  - PostgreSQL
  - ClickHouse
dockerImage: ghcr.io/plausible/community-edition
languages:
  - elixir
technologies:
  - docker
  - clickhouse
  - postgresql
tags:
  - self-hosted
  - analytics
  - privacy
platforms:
  - Web
---

## Run it

These steps try it on your own computer. The official guide continues with a domain and HTTPS.

```bash
git clone -b v3.2.2 --single-branch https://github.com/plausible/community-edition plausible-ce
cd plausible-ce
echo "BASE_URL=http://localhost:8000" >> .env
echo "SECRET_KEY_BASE=$(openssl rand -base64 48)" >> .env
echo "HTTP_PORT=80" >> .env
cat > compose.override.yml << EOF
services:
  plausible:
    ports:
      - 8000:80
EOF
docker compose up -d
```

Open `http://localhost:8000` and create the first account.

## License

The setup files in this repository are MIT licensed. The Plausible app they start is a separate repository under the AGPL.
