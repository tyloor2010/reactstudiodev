---
title: Serverless computing
summary: Running code on demand while the cloud provider manages the servers and scales them up or down to zero.
category: cloud-computing
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [javascript]
tags: [hosting, scaling]
related: [knowledge/container, knowledge/middleware]
references:
  - { label: "CNCF glossary: serverless", url: "https://glossary.cncf.io/serverless/" }
---
## Explanation

You upload a function and choose what triggers it, such as a web request or a new file. The provider starts copies as requests arrive and stops them afterwards. You usually pay for the time your code runs.

## What to plan for

- **Cold starts.** The first request after a quiet period may wait while a copy starts.
- **No lasting memory.** Any copy can be stopped at any time, so data belongs in a database or in file storage.
- **Time limits.** Providers cap how long one run may take.

## When it fits

It suits uneven traffic and short tasks. Steady, heavy work is often cheaper on servers that run all the time.
