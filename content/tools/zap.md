---
title: ZAP
summary: Scans web applications for security problems while you browse them or as an automated check.
category: security-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
websiteUrl: https://www.zaproxy.org
documentationUrl: https://www.zaproxy.org/docs/
repositoryUrl: https://github.com/zaproxy/zaproxy
license: Apache-2.0
version: "2.17.1"
languages: [java]
technologies: [docker]
tags: [security, testing, http]
platforms: [Windows, macOS, Linux, Docker]
features: [Intercepting proxy, Passive scan, Active scan, Automation for pipelines]
pricing: free
related: [knowledge/cross-site-scripting, libraries/helmet]
---
## First steps

The baseline scan looks at a site without attacking it, which suits a first run.

```bash
docker run -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t https://example.com
```

## Use it responsibly

An active scan sends real attacks. Run one only against sites you own or have written permission to test.
