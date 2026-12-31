---
title: HTTPX
summary: A Python HTTP client with the same API for normal and async code, plus HTTP/2.
category: python-development
subcategory: http-clients
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 0.29.0
released: 2026-11-26
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/encode/httpx
documentationUrl: https://www.python-httpx.org
purpose: HTTPX resembles Requests but adds async support, timeouts by default and the ability to call a Python web app directly in tests.
solves:
  - Many requests that wait for each other
  - Calls that hang because no timeout was set
useCases:
  - Calling several services at once
  - Testing FastAPI and Starlette apps
  - Streaming large downloads
languages:
  - python
technologies:
  - asyncio
tags:
  - http
  - networking
  - async
packages:
  - manager: pip
    name: httpx
installation:
  - label: pip
    command: python -m pip install httpx
  - label: uv
    command: uv add httpx
dependencies:
  - anyio
  - certifi
  - httpcore
  - idna
alternatives:
  - libraries/requests
  - libraries/aiohttp
---

## How it works

Create one client and reuse it, since it keeps connections open. Redirects aren't followed unless you ask. `raise_for_status` turns an error status into an exception. HTTP/2 needs the `http2` extra.

## Example

Three requests run together, with at most two open at a time.

```python
import asyncio

import httpx


async def sizes(urls: list[str]) -> dict[str, int]:
    limits = httpx.Limits(max_connections=2)
    async with httpx.AsyncClient(timeout=10, limits=limits, follow_redirects=True) as client:

        async def size(url: str) -> int:
            response = await client.get(url)
            response.raise_for_status()
            return len(response.content)

        results = await asyncio.gather(*(size(url) for url in urls), return_exceptions=True)

    for url, result in zip(urls, results):
        if isinstance(result, httpx.HTTPError):
            print(f"{url} failed: {result}")
    return {url: result for url, result in zip(urls, results) if isinstance(result, int)}


if __name__ == "__main__":
    pages = ["https://www.python.org", "https://pypi.org", "https://docs.python.org/3/"]
    print(asyncio.run(sizes(pages)))
```
