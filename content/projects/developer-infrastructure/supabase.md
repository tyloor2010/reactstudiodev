---
title: Supabase
summary: A back end built around PostgreSQL, with sign-in, file storage, live updates and automatic APIs.
category: developer-infrastructure
subcategory: backend-as-a-service
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: Apache-2.0
version: 1.26.08
released: 2026-08-07
verified: 2026-12-31
repositoryUrl: https://github.com/supabase/supabase
websiteUrl: https://supabase.com
documentationUrl: https://supabase.com/docs/guides/self-hosting/docker
purpose: Supabase adds the services an app usually needs to a PostgreSQL database, so a website or mobile app can use it directly.
useCases:
  - The back end of a web or mobile app
  - Projects that want standard SQL and no lock-in
  - Live features such as chat
features:
  - REST API generated from your tables
  - Sign-in with email and other providers
  - File storage
  - Live database updates
  - Admin dashboard
architecture: "Several open-source services sit behind an API gateway: PostgREST for the API, plus separate services for sign-in, live updates and storage. All of them use one PostgreSQL database, where row-level rules control access."
requirements:
  - Docker and Git
  - At least 4 GB of memory, 8 GB recommended
  - At least 2 processor cores
  - At least 40 GB of disk space
databases:
  - PostgreSQL
dockerImage: supabase/studio
languages:
  - typescript
technologies:
  - postgresql
  - docker
  - nextjs
tags:
  - backend
  - database
  - authentication
  - realtime
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

The Compose setup starts more than ten services and must not run with its example passwords. The project keeps tested steps for each version in its guide, so follow those:

1. Open the [self-hosting guide](https://supabase.com/docs/guides/self-hosting/docker).
2. Download the release named there and copy its `docker` folder.
3. Generate new keys and passwords in `.env`.
4. Start the services and open the dashboard.

For development, the command-line tool runs the same services on your computer:

```bash
npx supabase init
npx supabase start
```
