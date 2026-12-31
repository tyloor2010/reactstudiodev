---
title: Aider
summary: Edits code in your repository from the terminal by talking to a language model of your choice.
category: ai-development
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://aider.chat
documentationUrl: https://aider.chat/docs/
repositoryUrl: https://github.com/Aider-AI/aider
license: Apache-2.0
version: "0.86.2"
languages: [python]
technologies: [git]
tags: [ai, command-line, language-models]
platforms: [Windows, macOS, Linux]
features: [Works in an existing repository, Commits its changes to Git, Supports cloud and local models]
pricing: free
pricingNote: Aider is free. The model provider you connect may charge for use.
installation:
  - label: pip
    command: python -m pip install aider-install && aider-install
related: [projects/ollama, knowledge/large-language-model, tools/git]
---
## First steps

Run `aider` inside a Git repository and name the files it may change. Each edit becomes a commit, so you can review it or undo it like any other change.

Read what it writes before you keep it. Small, specific requests give changes that are easier to check.
