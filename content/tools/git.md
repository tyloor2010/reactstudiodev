---
title: Git
summary: Records every change to your files, so you can work in branches, compare versions and go back.
category: version-control
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://git-scm.com
documentationUrl: https://git-scm.com/doc
repositoryUrl: https://github.com/git/git
license: GPL-2.0
languages: [c]
technologies: [git]
tags: [collaboration, command-line]
platforms: [Windows, macOS, Linux]
features: [Branches and merging, Full history on every copy, Works offline, Signed commits]
pricing: free
related: [knowledge/version-control, tools/github-pages]
---
## Everyday commands

```bash
git switch -c fix-title   # start a branch
git add index.html        # choose what to record
git commit -m "Fix title" # record it
git switch main           # go back to the main branch
git merge fix-title       # bring the change in
```

## Undoing things safely

`git restore <file>` discards changes you have not committed. `git revert <commit>` adds a new commit that undoes an earlier one, which is the safe choice for work you have already shared.
