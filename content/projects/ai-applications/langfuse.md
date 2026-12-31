---
title: Langfuse
summary: Shows what your AI app sent, received, cost and got wrong.
category: ai-applications
subcategory: llm-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.107.0
released: 2026-12-29
verified: 2026-12-31
repositoryUrl: https://github.com/langfuse/langfuse
websiteUrl: https://langfuse.com
documentationUrl: https://langfuse.com/docs
purpose: Langfuse records each step of a request to a language model, so developers can find slow, costly or poor answers and test changes to prompts.
useCases:
  - Finding out why an answer was wrong
  - Following the cost of each customer or feature
  - Testing a prompt before release
features:
  - Traces of every step
  - Prompt versions
  - Scores from people and models
  - Test datasets
architecture: A Next.js app receives events and a worker processes them. ClickHouse stores the traces, PostgreSQL the accounts and settings, Redis the queue, and S3-compatible storage the raw data.
requirements:
  - Docker with Docker Compose
  - PostgreSQL, ClickHouse, Redis and S3-compatible storage, all included in the Compose file
  - New passwords in place of the example ones
databases:
  - PostgreSQL
  - ClickHouse
dockerImage: docker.langfuse.com/langfuse/langfuse
languages:
  - typescript
technologies:
  - nextjs
  - postgresql
  - clickhouse
  - redis
  - docker
tags:
  - language-models
  - observability
  - evaluation
platforms:
  - Web
---

## Run it

```bash
git clone https://github.com/langfuse/langfuse.git
cd langfuse
docker compose up
```

Open `http://localhost:3000`, create an account and a project, and copy its keys into your app. Before real use, change every line marked `CHANGEME` in `docker-compose.yml`.

## License

The main code is MIT licensed. The `ee` folders have a separate commercial license.
