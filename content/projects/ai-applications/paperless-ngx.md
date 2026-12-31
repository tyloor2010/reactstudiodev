---
title: Paperless-ngx
summary: Turns scanned paper into a searchable archive that files documents by itself.
category: ai-applications
subcategory: document-processing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: GPL-3.0
version: 3.6.3
released: 2026-12-21
verified: 2026-12-31
repositoryUrl: https://github.com/paperless-ngx/paperless-ngx
documentationUrl: https://docs.paperless-ngx.com
purpose: Paperless-ngx reads text from scans and PDF files, stores the originals and lets you find any document by its content, sender, type or date.
useCases:
  - Household letters and invoices
  - Paper archives of a small office
  - Finding a receipt years later
features:
  - Text recognition in many languages
  - Automatic tags learned from your choices
  - Import from a folder or mailbox
  - Full-text search
architecture: A Django back end stores documents and serves an Angular site. A worker takes files from the import folder, recognizes the text with Tesseract and updates the search index. Redis passes the jobs.
requirements:
  - Docker with Docker Compose
  - A folder for documents and another for imports
  - Regular backups of the media folder
databases:
  - SQLite
  - PostgreSQL
  - MariaDB
dockerImage: ghcr.io/paperless-ngx/paperless-ngx
languages:
  - python
  - typescript
technologies:
  - django
  - angular
  - docker
  - redis
  - postgresql
tags:
  - self-hosted
  - documents
  - ocr
platforms:
  - Web
---

## Run it

The project's script asks a few questions, writes a Compose setup and starts it. Read a script before you run it.

```bash
curl -L -o install-paperless-ngx.sh https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh
less install-paperless-ngx.sh
bash install-paperless-ngx.sh
```

Open `http://localhost:8000`, sign in and put a PDF file in the import folder. It appears in the archive after a moment.

## Good to know

Documents are stored without encryption. Run it on a machine you trust, and don't open it to the internet without protection in front.
