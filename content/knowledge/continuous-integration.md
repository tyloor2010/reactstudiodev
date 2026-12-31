---
title: Continuous integration
summary: Merging small changes often, with an automatic build and test run for each one.
category: devops
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [yaml]
technologies: [github-actions, git]
tags: [automation, testing]
related: [snippets/deploy-to-github-pages, tools/vitest, knowledge/version-control]
references:
  - { label: "Martin Fowler: Continuous Integration", url: "https://martinfowler.com/articles/continuousIntegration.html" }
  - { label: GitHub Actions documentation, url: "https://docs.github.com/actions" }
---
## Explanation

Work that stays apart for weeks is hard to combine. With continuous integration, everyone merges into the main branch frequently, and a server builds and tests each change. A mistake is then found while it is still small.

**Continuous delivery** goes one step further and keeps the main branch ready to release at any moment.

## Example

```yaml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test
```

## Keep it useful

Aim for a run of a few minutes, and fix a failing main branch before anything else. A check that people learn to ignore stops protecting the project.
