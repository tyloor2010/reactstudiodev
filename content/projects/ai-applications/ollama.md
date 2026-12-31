---
title: Ollama
summary: Run open language models on your own computer, from the terminal or through a local HTTP API.
category: ai-applications
subcategory: local-inference
publication: published
created: 2026-12-31
updated: 2026-12-31
featured: true
status: active
license: MIT
version: "0.40.26"
repositoryUrl: https://github.com/ollama/ollama
websiteUrl: https://ollama.com
documentationUrl: https://docs.ollama.com
languages: [go]
technologies: [docker]
tags: [language-models, local-first, ai]
platforms: [macOS, Windows, Linux]
installation:
  - label: macOS and Linux
    command: curl -fsSL https://ollama.com/install.sh | sh
  - label: Windows
    command: irm https://ollama.com/install.ps1 | iex
related: [knowledge/large-language-model, tools/aider, knowledge/rest-api]
---
## Getting started

Install Ollama, then run a model by name. It downloads the first time you use it.

```bash
ollama run gemma4
```

## Usage example

Ollama also answers requests on your machine at port 11434.

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "gemma4",
  "messages": [{ "role": "user", "content": "Why is the sky blue?" }],
  "stream": false
}'
```

## Before you choose a model

A model has to fit in memory. Compare its download size with the memory your computer has free. Check the model's own license too, because it is separate from Ollama's.

## Contributing

Bug reports and pull requests are handled on GitHub, where the repository explains how to build Ollama from source.
