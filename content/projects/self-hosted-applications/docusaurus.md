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
version: 3.10.2
released: 2026-07-10
verified: 2026-12-31
repositoryUrl: https://github.com/meta/docusaurus
websiteUrl: https://docusaurus.io
documentationUrl: https://docusaurus.io/docs
purpose: Docusaurus turns a folder of Markdown files into a documentation site with navigation, a blog and search integration. The result is plain files that any static host can serve.
useCases:
  - Product and API documentation
  - Documentation for several versions of one product
  - Project sites with a blog
features:
  - Versioned documentation
  - Translations
  - Markdown pages that can contain React components
  - Themes and plugins
architecture: A Node.js build reads the Markdown files and renders every page to HTML with React. In the browser, React takes over and later pages load without a full reload.
requirements:
  - Node.js 20 or later
  - Any static web host for the finished site
languages:
  - typescript
technologies:
  - react
  - nodejs
  - markdown
tags:
  - documentation
  - static-site
installation:
  - label: npx
    command: npx create-docusaurus@latest my-website classic
platforms:
  - Web
related:
  - tools/github-pages
  - tools/storybook
  - knowledge/static-site-generation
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
