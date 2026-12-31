---
title: Static site generation
summary: Producing every page of a website ahead of time, so the host only has to send finished files.
category: web-development
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [javascript]
tags: [static-site, hosting]
related: [tools/github-pages, projects/docusaurus]
references:
  - { label: "MDN: static site generator", url: "https://developer.mozilla.org/en-US/docs/Glossary/SSG" }
---
## Explanation

A build step combines content and templates into HTML, CSS and JavaScript files. A visitor then receives a file that already exists, and no server has to assemble the page.

This makes pages fast and inexpensive to host, and leaves no database exposed to the internet.

## When it fits

It suits content that is the same for everyone, such as documentation, blogs and catalogs. ReactStudio is built this way.

## Trade-offs

- A content change appears only after the next build.
- Pages that depend on who is signed in need another approach.
- Search has to run in the browser or on a separate service.
