---
title: Requests
summary: A simple HTTP client for Python that handles query strings, JSON, sessions and TLS verification.
category: python
publication: published
created: 2026-12-31
updated: 2026-12-31
license: Apache-2.0
version: "2.34.2"
supportedVersions: Python 3.10 and later
repositoryUrl: https://github.com/psf/requests
documentationUrl: https://requests.readthedocs.io
languages: [python]
tags: [http, networking]
packages: [{ manager: pip, name: requests }]
installation: [{ label: pip, command: python -m pip install requests }]
dependencies: [charset_normalizer, idna, urllib3, certifi]
platforms: [Python]
related: [knowledge/rest-api, knowledge/dns]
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
