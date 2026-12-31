---
title: LibreChat
summary: One chat page for many AI providers and local models, hosted by you.
category: ai-applications
subcategory: ai-chat-interfaces
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
verified: 2026-12-31
repositoryUrl: https://github.com/LibreChat-AI/LibreChat
websiteUrl: https://www.librechat.ai
documentationUrl: https://www.librechat.ai/docs
purpose: LibreChat joins several AI services in a single interface with accounts, saved conversations and shared settings, using your own API keys.
useCases:
  - One AI chat for a team
  - Comparing models from different providers
  - A chat page for models that run on Ollama
features:
  - Many providers in one place
  - Agents and tools
  - Questions about uploaded files
  - Search through old conversations
architecture: A React app talks to a Node.js server. MongoDB stores conversations, Meilisearch makes them searchable, and a separate service with a vector database answers questions about files.
requirements:
  - Docker with Docker Compose
  - At least 1 GB of memory for the containers, 2 GB recommended
  - An API key from a provider, or a local model
databases:
  - MongoDB
  - PostgreSQL
dockerImage: registry.librechat.ai/librechat-ai/librechat-dev
languages:
  - typescript
  - javascript
technologies:
  - react
  - nodejs
  - express
  - mongodb
  - docker
tags:
  - ai
  - chat
  - language-models
  - self-hosted
platforms:
  - Web
related:
  - projects/ollama
  - projects/meilisearch
---

## Run it

```bash
git clone https://github.com/LibreChat-AI/LibreChat.git
cd LibreChat
cp .env.example .env
docker compose up -d
```

Open `http://localhost:3080` and register. The first account becomes the administrator. Provider keys go in `.env`; replace the example secrets there before other people use it.
