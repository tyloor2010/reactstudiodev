---
title: Deploy a static site to GitHub Pages
summary: A GitHub Actions workflow that builds a Node.js site and publishes it on every push to main.
category: automation
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: intermediate
filename: deploy.yml
languages: [yaml]
technologies: [github-actions, nodejs]
tags: [automation, hosting, static-site]
related: [tools/github-pages, knowledge/continuous-integration]
references:
  - { label: "GitHub: custom workflows for Pages", url: "https://docs.github.com/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages" }
---
```yaml
name: Deploy
on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## How to use it

Save the file as `.github/workflows/deploy.yml`, then open **Settings → Pages** and set the source to **GitHub Actions**. Change `path` if your build writes to a folder other than `dist`.

## How it works

The build output is uploaded as one artifact, and the last step publishes it. The `pages` and `id-token` permissions are what allow that step to deploy.
