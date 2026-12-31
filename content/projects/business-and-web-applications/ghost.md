---
title: Ghost
summary: A publishing platform for blogs and newsletters, with members and paid subscriptions.
category: business-and-web-applications
subcategory: content-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 6.85.2
released: 2026-12-27
verified: 2026-12-31
repositoryUrl: https://github.com/TryGhost/Ghost
websiteUrl: https://ghost.org
documentationUrl: https://docs.ghost.org
purpose: Ghost combines a website, an email newsletter and reader accounts. Writers use its editor, and readers can subscribe for free or pay.
useCases:
  - Independent publications
  - Company blogs with a newsletter
  - A content source for another website
features:
  - Focused editor
  - Newsletters
  - Free and paid memberships
  - Themes and a content API
architecture: A Node.js server renders the site with Handlebars themes and offers content and admin APIs. The admin app is separate, and MySQL stores the content.
requirements:
  - A Linux server with a domain
  - MySQL 8
  - A Mailgun account for newsletters
  - At least 1 GB of memory
databases:
  - MySQL
dockerImage: ghost
languages:
  - javascript
  - typescript
technologies:
  - nodejs
  - react
  - mysql
  - docker
tags:
  - publishing
  - newsletter
  - blog
  - self-hosted
platforms:
  - Web
---

## Try it

This starts a local copy with a temporary setup, without email or MySQL.

```bash
docker run -d --name ghost \
  -e NODE_ENV=development \
  -e url=http://localhost:2368 \
  -p 127.0.0.1:2368:2368 \
  -v ghost-content:/var/lib/ghost/content \
  ghost
```

Open `http://localhost:2368/ghost` to create the owner account.

## For real use

Follow the [official Docker guide](https://docs.ghost.org/install/docker), which sets up MySQL, HTTPS and email.
