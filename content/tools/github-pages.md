---
title: GitHub Pages
summary: Hosts static websites straight from a GitHub repository, with HTTPS and custom domains.
category: deployment-and-hosting
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://pages.github.com
documentationUrl: https://docs.github.com/pages
technologies: [git, github-actions]
tags: [static-site, hosting]
platforms: [Web]
features: [Deploys from a branch or a workflow, Custom domains, HTTPS certificates]
pricing: freemium
pricingNote: Free for public repositories. Private repositories need a paid GitHub plan.
related: [snippets/deploy-to-github-pages, knowledge/static-site-generation, projects/docusaurus]
---
## First steps

1. Open the repository's **Settings**, then **Pages**.
2. Under **Source**, choose **GitHub Actions** to publish with a workflow, or choose a branch to publish its files directly.
3. Push a change. The address of the site appears on the same page.

## What it cannot do

Pages serves files and runs no code on a server. Anything that needs a database or a secret key has to live somewhere else.
