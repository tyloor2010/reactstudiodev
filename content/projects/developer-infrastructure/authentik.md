---
title: authentik
summary: A self-hosted identity provider with sign-in steps you arrange yourself.
category: developer-infrastructure
subcategory: authentication-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: version/2026.11.1
released: 2026-12-17
verified: 2026-12-31
repositoryUrl: https://github.com/goauthentik/authentik
websiteUrl: https://goauthentik.io
documentationUrl: https://docs.goauthentik.io
purpose: authentik gives people one account for all your services. Sign-in, registration and recovery are built from steps that can be changed in the admin interface.
useCases:
  - One sign-in for self-hosted services
  - Protecting an app that has no sign-in of its own
  - Company accounts for internal tools
features:
  - OAuth 2.0, OpenID Connect, SAML and LDAP
  - Editable sign-in steps
  - A proxy that adds sign-in to other apps
  - Two-factor sign-in
architecture: A Django server and a worker share a PostgreSQL database. Outposts are small extra services that speak LDAP or protect apps as a proxy.
requirements:
  - Docker with Docker Compose v2, or Kubernetes
  - At least 2 processor cores and 2 GB of memory
  - PostgreSQL, included in the Compose file
databases:
  - PostgreSQL
dockerImage: ghcr.io/goauthentik/server
languages:
  - python
  - go
  - typescript
technologies:
  - django
  - postgresql
  - docker
  - kubernetes
tags:
  - authentication
  - single-sign-on
  - self-hosted
platforms:
  - Web
---

## Run it

```bash
curl -O https://docs.goauthentik.io/compose.yml
echo "PG_PASS=$(openssl rand -base64 36 | tr -d '\n')" >> .env
echo "AUTHENTIK_SECRET_KEY=$(openssl rand -base64 60 | tr -d '\n')" >> .env
docker compose pull
docker compose up -d
```

Wait a few minutes for the first start, then open `http://localhost:9000/if/flow/initial-setup/` and set the administrator's password.

## License

Most of the code is MIT licensed. The enterprise folder has its own commercial license.
