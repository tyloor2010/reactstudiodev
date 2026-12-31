---
title: Version control
summary: A way to record the history of files, so people can work in parallel and return to any earlier state.
category: software-engineering
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
technologies: [git]
tags: [collaboration]
related: [tools/git, knowledge/continuous-integration]
references:
  - { label: Pro Git book, url: "https://git-scm.com/book/en/v2" }
---
## Explanation

A version control system stores a series of snapshots. Each one has an author, a date and a message that says why the change was made. In Git, a snapshot is called a **commit**.

A **branch** is a separate line of work. You can try an idea on a branch and merge it once it is ready, while the main version stays usable.

## A useful habit

Keep each commit to one purpose. Small commits are easier to review, and easier to undo without losing unrelated work.
