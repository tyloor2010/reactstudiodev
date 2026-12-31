---
title: fzf
summary: A fuzzy finder for the terminal that filters any list as you type, from files to command history.
category: productivity
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://junegunn.github.io/fzf/
documentationUrl: https://github.com/junegunn/fzf#readme
repositoryUrl: https://github.com/junegunn/fzf
license: MIT
version: "0.77.0"
languages: [go]
technologies: [git]
tags: [command-line, search]
platforms: [Windows, macOS, Linux]
features: [Works with any list, Shell shortcuts, Preview window, Multiple selection]
pricing: free
installation:
  - label: Homebrew
    command: brew install fzf
related: [snippets/safe-bash-script, tools/git]
---
## First steps

Pipe a list in, type a few letters and press Enter. fzf prints the line you chose.

```bash
git switch "$(git branch --format='%(refname:short)' | fzf)"
```

With shell integration turned on, `Ctrl+R` searches your command history the same way.
