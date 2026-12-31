---
title: Keycloak
summary: One sign-in for all your apps, with users, roles, social sign-in and standard protocols.
category: developer-infrastructure
subcategory: authentication-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 26.8.4
released: 2026-12-21
verified: 2026-12-31
repositoryUrl: https://github.com/keycloak/keycloak
websiteUrl: https://www.keycloak.org
documentationUrl: https://www.keycloak.org/documentation
purpose: Keycloak handles sign-in, accounts and permissions so that each app doesn't have to. Apps connect through OpenID Connect, OAuth 2.0 or SAML.
useCases:
  - Single sign-on across company apps
  - Adding Google or a company directory to an app
  - Protecting APIs with tokens
features:
  - Single sign-on and sign-out
  - Two-factor sign-in and passkeys
  - Links to LDAP and Active Directory
  - Admin console and API
architecture: A Java server built on Quarkus stores its data in a relational database. A realm is a separate space with its own users and apps. Several servers can share the load.
requirements:
  - Docker, or a supported version of Java
  - A production database such as PostgreSQL
  - HTTPS and a fixed host name in production
databases:
  - PostgreSQL
  - MySQL
  - MariaDB
  - Microsoft SQL Server
  - Oracle
dockerImage: quay.io/keycloak/keycloak
languages:
  - java
technologies:
  - docker
  - postgresql
tags:
  - authentication
  - single-sign-on
  - security
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

This starts a development server on your computer.

```bash
docker run -p 127.0.0.1:8080:8080 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin \
  -e KC_BOOTSTRAP_ADMIN_PASSWORD=change-me \
  quay.io/keycloak/keycloak start-dev
```

Open `http://localhost:8080`, sign in, create a realm, and add a client for your app.

## Good to know

`start-dev` uses a temporary database and relaxed security. Production uses `start` with a real database, HTTPS and a host name; the server guides list each setting.
