---
title: Requests
summary: A simple HTTP client for Python that handles query strings, JSON, sessions and TLS verification.
category: python-development
subcategory: http-clients
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 2.34.2
released: 2026-05-14
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/psf/requests
documentationUrl: https://requests.readthedocs.io
purpose: Requests makes an HTTP call in one line and returns an object with the status, headers and body. Sessions keep cookies and reuse connections.
solves:
  - The low-level details of urllib
  - Repeating headers and cookies in each call
useCases:
  - Scripts that call an API
  - Downloading files
  - Quick checks of a web service
languages:
  - python
tags:
  - http
  - networking
packages:
  - manager: pip
    name: requests
installation:
  - label: pip
    command: python -m pip install requests
  - label: uv
    command: uv add requests
dependencies:
  - charset_normalizer
  - idna
  - urllib3
  - certifi
alternatives:
  - libraries/httpx
  - libraries/aiohttp
related:
  - knowledge/rest-api
  - knowledge/dns
---

## Usage

```python
import requests

response = requests.get(
    "https://api.github.com/repos/psf/requests",
    timeout=10,
)
response.raise_for_status()
print(response.json()["description"])
```

## Good to know

Requests can wait forever unless you set `timeout`. Pass one on every call, and call `raise_for_status()` so that a 404 or a 500 does not pass unnoticed.
