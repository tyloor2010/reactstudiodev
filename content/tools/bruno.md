---
title: Bruno
summary: An API client that keeps your requests as plain files, so they live in Git beside your code.
category: api-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://www.usebruno.com
documentationUrl: https://docs.usebruno.com
repositoryUrl: https://github.com/usebruno/bruno
license: MIT
version: "4.4.0"
languages: [javascript]
technologies: [git]
tags: [http, testing, local-first]
platforms: [Windows, macOS, Linux]
features: [Offline by design, Collections stored as files, Scripts and assertions, Command-line runner]
pricing: freemium
pricingNote: The open-source edition is free, and paid editions add features.
installation:
  - label: Command-line runner
    command: npm install -g @usebruno/cli
related: [knowledge/rest-api, tools/git]
---
## First steps

Create a collection inside your repository, add a request and commit the files. Teammates get the same requests when they pull, and changes show up in code review.

Run a collection from the terminal, for example in continuous integration.

```bash
bru run
```
