---
title: Docusaurus
summary: A static site generator for documentation, with versioning, translations and pages written in Markdown or React.
category: self-hosted-applications
subcategory: documentation-platforms
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: MIT
version: "3.10.2"
repositoryUrl: https://github.com/facebook/docusaurus
websiteUrl: https://docusaurus.io
documentationUrl: https://docusaurus.io/docs
languages: [typescript]
technologies: [react, nodejs, markdown]
tags: [documentation, static-site]
platforms: [Web]
installation:
  - label: npx
    command: npx create-docusaurus@latest my-website classic
dependencies: [Node.js 20 or later]
related: [tools/github-pages, tools/storybook, knowledge/static-site-generation]
---
## Getting started

Create a site with the classic template, then start the development server.

```bash
npx create-docusaurus@latest my-website classic
cd my-website
npm start
```

## Usage example

Every Markdown file in the `docs` folder becomes a page. Its first heading is the title shown in the sidebar.

```bash
echo "# Hello" > docs/hello.md
```

Run `npm run build` to produce plain files in the `build` folder, ready for any static host.

## Contributing

The repository has a contributing guide that covers setup, tests and the pull request process.
