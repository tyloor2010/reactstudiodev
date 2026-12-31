---
title: Microservices
summary: Building an application as small services that are deployed separately and talk over the network.
category: software-architecture
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: advanced
technologies: [docker]
tags: [scaling, containers]
related: [knowledge/container, knowledge/rest-api]
references:
  - { label: "Martin Fowler: Microservices", url: "https://martinfowler.com/articles/microservices.html" }
---
## Explanation

Each service covers one part of the business, owns its data and can be released on its own. Teams depend less on each other's schedules, and a busy part can be scaled alone.

## The cost

- A function call becomes a network call, which can be slow or fail.
- One action may touch several services, so keeping data consistent is harder.
- Following a problem requires logs and traces from all of them.

## Where to start

One common starting point is a **modular monolith**: one application with clear internal boundaries. Splitting out a part later is easier when those boundaries already exist.
