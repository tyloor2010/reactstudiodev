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
version: 0.40.26
released: 2026-12-24
verified: 2026-12-31
repositoryUrl: https://github.com/ollama/ollama
websiteUrl: https://ollama.com
documentationUrl: https://docs.ollama.com
purpose: Ollama downloads open language models, runs them on your own hardware and offers them to other programs through an HTTP API.
useCases:
  - Trying language models without sending data away
  - A local back end for chat interfaces and editors
  - Development without a paid API
features:
  - Command line and HTTP API
  - Library of ready-to-run models
  - Model settings kept in a Modelfile
  - GPU support
architecture: A background server written in Go loads models and answers requests on port 11434. Inference runs in native code on the GPU or processor.
requirements:
  - Free memory larger than the model you choose
  - Several gigabytes of disk space for each model
  - A supported GPU for faster answers, which is optional
dockerImage: ollama/ollama
languages:
  - go
technologies:
  - docker
tags:
  - language-models
  - local-first
  - ai
platforms:
  - macOS
  - Windows
  - Linux
related:
  - knowledge/large-language-model
  - tools/aider
  - knowledge/rest-api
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
