---
title: Medusa
summary: The server and admin of an online shop, for developers who build their own storefront.
category: business-and-web-applications
subcategory: e-commerce
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.25.8
released: 2026-12-30
verified: 2026-12-31
repositoryUrl: https://github.com/medusajs/medusa
websiteUrl: https://medusajs.com
documentationUrl: https://docs.medusajs.com
purpose: Medusa handles products, carts, orders, payments and shipping through an API. You connect any website or app as the storefront and change the server in TypeScript.
useCases:
  - Shops with a custom design or process
  - Selling in several countries and currencies
  - Business-to-business ordering
features:
  - Products, stock and orders
  - Several regions and currencies
  - Admin dashboard
  - Workflows with steps that can be undone
architecture: Each area, such as carts or orders, is a separate module with its own tables. Workflows connect modules and undo earlier steps after a failure. API routes and the admin page can be extended.
requirements:
  - A supported version of Node.js
  - PostgreSQL
  - Redis in production
  - Git
databases:
  - PostgreSQL
languages:
  - typescript
technologies:
  - nodejs
  - postgresql
  - redis
  - react
tags:
  - e-commerce
  - shop
  - headless
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

With PostgreSQL running, this creates a shop server and an admin user, and can add a Next.js storefront.

```bash
npx create-medusa-app@latest my-medusa-store
```

The admin page opens at `http://localhost:9000/app`. Payments and shipping need their own providers before the shop can take real orders.

## License

The main code is MIT licensed. Files listed as Enterprise Edition have a separate license.
