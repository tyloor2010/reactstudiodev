---
title: Penpot
summary: A design and prototyping platform built on web standards, which you can use online or host yourself.
category: self-hosted-applications
subcategory: collaboration
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MPL-2.0
version: 2.19.6
released: 2026-12-29
verified: 2026-12-31
repositoryUrl: https://github.com/penpot/penpot
websiteUrl: https://penpot.app
documentationUrl: https://help.penpot.app
purpose: Penpot lets designers and developers work on interfaces in the browser. Designs are stored as SVG and CSS concepts, so what developers inspect is close to what they write.
useCases:
  - Designing websites and apps
  - Shared design systems
  - Keeping design files on your own server
features:
  - Layouts based on CSS Flexbox and Grid
  - Components and design tokens
  - Interactive prototypes
  - Plugins and an API
architecture: A ClojureScript front end talks to a Clojure back end. PostgreSQL stores the data, Valkey or Redis passes live updates, and a separate exporter makes image files.
requirements:
  - Docker with Docker Compose
  - PostgreSQL and Valkey, both included in the Compose file
databases:
  - PostgreSQL
dockerImage: penpotapp/frontend
languages:
  - clojure
technologies:
  - docker
  - postgresql
tags:
  - design-tools
  - collaboration
  - self-hosted
platforms:
  - Web
related:
  - projects/excalidraw
  - knowledge/container
---

## Getting started

Open [design.penpot.app](https://design.penpot.app) to use the hosted version, or follow the [self-hosting guide](https://penpot.app/self-host) to run it on your own server.

## What it offers

- Layouts based on CSS Grid and Flexbox.
- An inspect mode that shows the SVG, CSS and HTML behind a design.
- Design tokens, components and variants for shared design systems.
- Plugins, webhooks and an API for connecting other tools.

## Contributing

The project accepts code, translations and bug reports. Its [contributing guide](https://help.penpot.app/contributing-guide/) explains each one.
