---
title: Grafana
summary: Turns metrics, logs and traces from many sources into dashboards and alerts.
category: monitoring-and-debugging
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://grafana.com
documentationUrl: https://grafana.com/docs/
repositoryUrl: https://github.com/grafana/grafana
license: AGPL-3.0
version: "13.4.1"
languages: [go, typescript]
technologies: [docker]
tags: [monitoring, self-hosted]
platforms: [Linux, macOS, Windows, Docker]
features: [Dashboards, Alerting, Many data sources, Plugins]
pricing: freemium
pricingNote: The self-hosted edition is free. Grafana Cloud has free and paid plans.
installation:
  - label: Docker
    command: docker run -d -p 3000:3000 --name=grafana grafana/grafana
related: [tools/docker, knowledge/continuous-integration]
---
## First steps

Start the container and open `http://localhost:3000`. The first sign-in is `admin` with the password `admin`, and Grafana asks you to change it.

Add a data source next. Grafana displays data that is stored elsewhere, such as in Prometheus or PostgreSQL, so an empty dashboard usually means no source is connected.
