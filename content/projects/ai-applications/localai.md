---
title: LocalAI
summary: A local replacement for the OpenAI API that runs text, image and speech models on your hardware.
category: ai-applications
subcategory: local-inference
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 5.3.1
released: 2026-12-23
verified: 2026-12-31
repositoryUrl: https://github.com/mudler/LocalAI
websiteUrl: https://localai.io
documentationUrl: https://localai.io/docs/
purpose: LocalAI answers the same requests as the OpenAI API with models on your own machine, so existing programs only need a different address.
useCases:
  - Moving an app from a paid API to local models
  - Speech and image generation without a cloud service
  - Private document search
features:
  - Compatible with OpenAI's API
  - Text, images, speech and embeddings
  - Works without a GPU
  - Gallery of models
architecture: A Go server receives the requests and starts a separate backend for each kind of model, such as llama.cpp or Whisper.
requirements:
  - Docker
  - Free memory larger than the model you choose
  - An optional NVIDIA, AMD or Intel GPU for speed
dockerImage: localai/localai
languages:
  - go
  - cpp
  - python
technologies:
  - docker
  - openai
tags:
  - language-models
  - ai
  - api
  - self-hosted
installation:
  - label: Docker
    command: docker run -ti --name local-ai -p 127.0.0.1:8080:8080 -v localai-models:/models localai/localai:latest
platforms:
  - Linux
  - macOS
alternatives:
  - projects/ollama
---

## Run it

Start it with the command above, open `http://localhost:8080` and install a model from the gallery. Then call it like the OpenAI API, using the name of the model you installed.

```bash
curl http://localhost:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{ "model": "your-model-name", "messages": [{ "role": "user", "content": "Hello" }] }'
```

## Good to know

Images for each type of GPU have their own tags, listed in the documentation. Set an API key before other machines can reach the port. Every model also has its own license.
