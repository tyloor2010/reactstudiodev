---
title: Gitea
summary: Git hosting on your own server, with issues, reviews, packages and automated builds.
category: developer-infrastructure
subcategory: code-hosting-and-ci-cd
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 29.0.0
released: 2026-12-28
verified: 2026-12-31
repositoryUrl: https://github.com/go-gitea/gitea
websiteUrl: https://about.gitea.com
documentationUrl: https://docs.gitea.com
purpose: Gitea offers what a team needs around Git repositories in one light program that runs well on a small server.
useCases:
  - Private code hosting for a team
  - Copies of repositories from other services
  - Building and testing on your own machines
features:
  - Pull requests and code review
  - Issues and project boards
  - Package registry
  - Builds with a format close to GitHub Actions
architecture: One Go program serves the website, the API and Git over HTTP and SSH. Repositories are files on disk, and a database stores everything else. Builds run on separate runners.
requirements:
  - Docker, or the program with Git installed
  - A database; SQLite is enough for a small team
  - A separate runner for automated builds
databases:
  - SQLite
  - PostgreSQL
  - MySQL
  - MariaDB
  - Microsoft SQL Server
dockerImage: docker.gitea.com/gitea
languages:
  - go
  - typescript
technologies:
  - git
  - docker
  - vue
  - sqlite
  - postgresql
tags:
  - git
  - code-hosting
  - ci-cd
  - self-hosted
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

Save this as `compose.yml`.

```yaml
services:
  server:
    image: docker.gitea.com/gitea:29.0.0
    environment:
      - USER_UID=1000
      - USER_GID=1000
    restart: always
    volumes:
      - ./gitea:/data
      - /etc/timezone:/etc/timezone:ro
      - /etc/localtime:/etc/localtime:ro
    ports:
      - "3000:3000"
      - "222:22"
```

```bash
docker compose up -d
```

Open `http://localhost:3000`, keep SQLite for a small installation and create the administrator account on the setup page. Finish the setup right away, because until then anyone who can reach the page can do it.
