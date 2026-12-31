---
title: NetBox
summary: Records the devices, cables and IP addresses of a network as it should be.
category: practical-engineering
subcategory: network-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 4.7.8
released: 2026-12-22
verified: 2026-12-31
repositoryUrl: https://github.com/netbox-community/netbox
websiteUrl: https://netboxlabs.com
documentationUrl: https://netboxlabs.com/docs/netbox/
purpose: "NetBox is the reference for a network: what is in each rack, how it is connected and which addresses are in use. Automation tools read it to configure real equipment."
useCases:
  - Data center and office network documentation
  - Finding free IP addresses
  - Generating device configuration
features:
  - IP addresses and VLANs
  - Racks, devices and cables
  - REST and GraphQL APIs
  - Record of every change
architecture: A Django app stores its data in PostgreSQL and uses Redis for cache and background jobs. Plugins can add new kinds of data.
requirements:
  - Docker with Docker Compose, or Python on Linux
  - PostgreSQL and Redis, included in the Compose setup
databases:
  - PostgreSQL
dockerImage: netboxcommunity/netbox
languages:
  - python
  - typescript
technologies:
  - django
  - postgresql
  - redis
  - docker
tags:
  - networking
  - inventory
  - ip-addresses
  - automation
platforms:
  - Web
---

## Run it

These steps come from the community's Docker repository.

```bash
git clone -b release https://github.com/netbox-community/netbox-docker.git
cd netbox-docker
cp docker-compose.override.yml.example docker-compose.override.yml
docker compose pull
docker compose up -d
```

Wait a few minutes, open `http://localhost:8000` and create the first user:

```bash
docker compose exec netbox /opt/netbox/netbox/manage.py createsuperuser
```

## Good to know

NetBox describes the intended network and doesn't discover or monitor equipment. Replace the example secrets in the `env` folder before real use.
