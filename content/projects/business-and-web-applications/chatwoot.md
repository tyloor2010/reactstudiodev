---
title: Chatwoot
summary: A shared inbox for customer messages from your website, email and social channels.
category: business-and-web-applications
subcategory: customer-support
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.21.0
released: 2026-12-17
verified: 2026-12-31
repositoryUrl: https://github.com/chatwoot/chatwoot
websiteUrl: https://www.chatwoot.com
documentationUrl: https://developers.chatwoot.com/self-hosted
purpose: Chatwoot collects conversations from several channels in one place, where a team can assign, answer and follow them.
useCases:
  - Live chat on a website
  - A support mailbox shared by a team
  - Answering messages from several social channels
features:
  - Website chat widget
  - Email and social channels
  - Saved replies and automation
  - Help center articles
architecture: A Rails app with a Vue interface stores conversations in PostgreSQL. Sidekiq workers handle incoming and outgoing messages through Redis.
requirements:
  - Docker with Docker Compose, or a Linux server
  - PostgreSQL with the pgvector extension and Redis, both included in the Compose file
  - An SMTP server for email
databases:
  - PostgreSQL
dockerImage: chatwoot/chatwoot
languages:
  - ruby
  - typescript
technologies:
  - rails
  - vue
  - postgresql
  - redis
  - docker
tags:
  - customer-support
  - live-chat
  - helpdesk
platforms:
  - Web
  - Android
  - iOS
---

## Run it

```bash
mkdir chatwoot && cd chatwoot
curl -o .env https://raw.githubusercontent.com/chatwoot/chatwoot/develop/.env.example
curl -o docker-compose.yaml https://raw.githubusercontent.com/chatwoot/chatwoot/develop/docker-compose.production.yaml
```

Edit `.env` and set `SECRET_KEY_BASE`, `FRONTEND_URL` and the PostgreSQL and Redis passwords, using the same PostgreSQL password in the Compose file. Then prepare the database and start it.

```bash
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d
```

Open `http://localhost:3000` and create the first account.

## License

The main code is MIT licensed. The `enterprise` folder has a separate license.
