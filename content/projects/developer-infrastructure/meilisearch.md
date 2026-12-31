---
title: Meilisearch
summary: A search engine for apps and websites that answers as people type and forgives spelling mistakes.
category: developer-infrastructure
subcategory: search-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.60.2
released: 2026-12-17
verified: 2026-12-31
repositoryUrl: https://github.com/meilisearch/meilisearch
websiteUrl: https://www.meilisearch.com
documentationUrl: https://www.meilisearch.com/docs
purpose: Meilisearch indexes JSON documents and answers searches over an HTTP API. Useful results need little configuration.
useCases:
  - Search in a shop or documentation site
  - Search inside an app
  - Combining keyword search with meaning
features:
  - Typo tolerance
  - Filters and facets
  - Search in many languages
  - Combined keyword and vector search
architecture: One Rust program stores its indexes in LMDB files on disk. Added documents are processed in the background as tasks, while searches continue.
requirements:
  - Docker, or the program for your system
  - A fast disk with several times the size of your data
  - A master key in production
dockerImage: getmeili/meilisearch
languages:
  - rust
technologies:
  - docker
tags:
  - search
  - api
  - self-hosted
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

```bash
docker run -it --rm \
  -p 7700:7700 \
  -e MEILI_ENV='development' \
  -v $(pwd)/meili_data:/meili_data \
  getmeili/meilisearch:v1.60
```

## First search

Add two films, then search with a spelling mistake.

```bash
curl -X POST 'http://localhost:7700/indexes/films/documents' \
  -H 'Content-Type: application/json' \
  --data '[{ "id": 1, "title": "Cairo Station" }, { "id": 2, "title": "The Night of Counting the Years" }]'

curl 'http://localhost:7700/indexes/films/search?q=statoin'
```

## License

The main code is MIT licensed. Files marked as Enterprise Edition use the Business Source License.
