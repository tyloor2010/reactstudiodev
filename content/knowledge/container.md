---
title: Container
summary: A packaged app with its files and settings, isolated from the rest of the system while sharing its kernel.
category: cloud-computing
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
technologies: [docker]
tags: [containers, hosting]
related: [tools/docker, knowledge/serverless-computing]
references:
  - { label: "Docker: what is a container?", url: "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/" }
---
## Explanation

An **image** is a read-only package that holds an app and what it depends on. A **container** is a running copy of an image. The same image runs on a laptop and on a server, which removes most differences between the two.

## Compared with a virtual machine

A virtual machine includes a whole operating system. Containers share the kernel of the host, so they start faster and take less space, with weaker isolation in exchange.

## Good to know

Changes made inside a container disappear when it is removed. Keep data that must last in a volume or in a database.
