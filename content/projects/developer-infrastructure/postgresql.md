---
title: PostgreSQL
summary: A relational database known for reliability, standard SQL and extensions for search, geography and more.
category: developer-infrastructure
subcategory: databases
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: PostgreSQL
verified: 2026-12-31
repositoryUrl: https://github.com/postgres/postgres
websiteUrl: https://www.postgresql.org
documentationUrl: https://www.postgresql.org/docs/current/
purpose: PostgreSQL stores data in tables and answers SQL queries from many programs at once. Transactions keep the data correct even when something fails.
useCases:
  - The main database of web and business apps
  - Geographic data with PostGIS
  - Vector search with pgvector
features:
  - Transactions and foreign keys
  - JSON columns with indexes
  - Full-text search
  - Replication
  - Extensions
architecture: One main process accepts connections and starts a process for each. Changes are written to a log before the data files, which makes recovery and replication possible.
requirements:
  - Linux, macOS, Windows or a BSD system, or Docker
  - Disk space for the data and its log
dockerImage: postgres
languages:
  - c
  - sql
technologies:
  - postgresql
  - docker
tags:
  - relational-database
  - sql
  - self-hosted
installation:
  - label: Docker
    command: docker run --name postgres -e POSTGRES_PASSWORD=change-me -p 5432:5432 -d postgres
platforms:
  - Linux
  - macOS
  - Windows
related:
  - knowledge/database-index
  - snippets/keyset-pagination
  - tools/dbeaver
  - libraries/sqlalchemy
---

## Getting started

The Docker command starts a server on port 5432. Replace `change-me` with a password of your own. Then open a session inside the container.

```bash
docker exec -it postgres psql -U postgres
```

Installers for each operating system are listed on the [download page](https://www.postgresql.org/download/).

## Usage example

```sql
CREATE TABLE books (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title text NOT NULL,
  published date
);

INSERT INTO books (title, published)
VALUES ('A first book', '2024-05-01');

SELECT title FROM books WHERE published > '2020-01-01';
```

## Contributing

Development happens on mailing lists, and the GitHub repository is a mirror. The [developer page](https://www.postgresql.org/developer/) explains how to submit a patch.
