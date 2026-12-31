---
title: Strapi
summary: A headless content management system that creates an API from the content types you design.
category: business-and-web-applications
subcategory: content-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.68.0
released: 2026-12-23
verified: 2026-12-31
repositoryUrl: https://github.com/strapi/strapi
websiteUrl: https://strapi.io
documentationUrl: https://docs.strapi.io
purpose: Strapi gives editors an admin page and developers a REST and GraphQL API. You define the content types, and any website or app can read them.
useCases:
  - Content for a website and an app together
  - Product and marketing content
  - A quick API with an admin page
features:
  - Visual builder for content types
  - REST and GraphQL
  - Media library
  - Roles and permissions
architecture: A Node.js server built on Koa creates routes and tables from content types saved as files in your project. The admin page is a React app.
requirements:
  - A supported LTS version of Node.js
  - SQLite for development, PostgreSQL or MySQL in production
  - Python to build SQLite on some systems
databases:
  - SQLite
  - PostgreSQL
  - MySQL
  - MariaDB
languages:
  - typescript
  - javascript
technologies:
  - nodejs
  - react
  - postgresql
  - sqlite
tags:
  - cms
  - headless
  - api
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

```bash
npx create-strapi@latest my-strapi-project
cd my-strapi-project
npm run develop
```

Open `http://localhost:1337/admin`, create the administrator and add a content type. New content is private: allow access under **Settings → Roles → Public** before calling the API.

## License

The main code is MIT licensed. The `ee` folders have a separate commercial license.
