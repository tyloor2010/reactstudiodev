---
title: Temporal
summary: Runs long processes in ordinary code and continues them after crashes.
category: developer-infrastructure
subcategory: workflow-automation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.33.0
released: 2026-12-17
verified: 2026-12-31
repositoryUrl: https://github.com/temporalio/temporal
websiteUrl: https://temporal.io
documentationUrl: https://docs.temporal.io
purpose: Temporal records each step of a workflow. When a server or network fails, the workflow continues from the last recorded step instead of starting again.
useCases:
  - Payments and orders with several steps
  - Setting up accounts across services
  - Processes that wait for days or for a person
features:
  - Workflows in several programming languages
  - Automatic retries
  - Timers that last for months
  - Full history of every run
architecture: The Temporal service stores the history of events and hands out tasks. Your own workers run the workflow code and report back, so your code never runs inside the service.
requirements:
  - The Temporal command-line tool for development
  - PostgreSQL, MySQL or Cassandra in production
  - A worker written with one of the SDKs
databases:
  - PostgreSQL
  - MySQL
  - SQLite
  - Cassandra
dockerImage: temporalio/server
languages:
  - go
technologies:
  - postgresql
  - mysql
  - kubernetes
tags:
  - workflow
  - reliability
  - microservices
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

On macOS or Linux with Homebrew:

```bash
brew install temporal
temporal server start-dev
```

The web interface is at `http://localhost:8233`, and workers connect to `localhost:7233`. This server keeps its data in memory; add `--db-filename temporal.db` to keep it.

## Good to know

Workflow code must give the same result when it is replayed. Put network calls, random values and anything that changes into activities.
