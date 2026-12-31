---
title: aiohttp
summary: An asynchronous HTTP client and web server for Python, with WebSockets on both sides.
category: python-development
subcategory: async-programming
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 3.14.5
released: 2026-10-11
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/aio-libs/aiohttp
documentationUrl: https://docs.aiohttp.org/en/stable/
purpose: aiohttp lets one Python process handle many network connections at once. Its client and server share the same foundation.
solves:
  - Waiting for one response before sending the next request
  - Holding many open connections in one process
useCases:
  - Crawlers and data collectors
  - Chat bots and WebSocket clients
  - Small async services
languages:
  - python
technologies:
  - asyncio
  - websocket
tags:
  - http
  - async
  - networking
  - web-server
packages:
  - manager: pip
    name: aiohttp
installation:
  - label: pip
    command: python -m pip install aiohttp
  - label: uv
    command: uv add aiohttp
dependencies:
  - aiohappyeyeballs
  - aiosignal
  - attrs
  - frozenlist
  - multidict
  - propcache
  - yarl
alternatives:
  - libraries/httpx
  - libraries/fastapi
---

## How it works

Keep one `ClientSession` for the life of the program, because creating one for each request loses open connections. Both the session and each response are used with `async with`, which releases them. A semaphore keeps a crawler from overloading a site.

## Example

```python
import asyncio

import aiohttp


async def check(session: aiohttp.ClientSession, gate: asyncio.Semaphore, url: str) -> str:
    async with gate:
        try:
            async with session.get(url, allow_redirects=True) as response:
                return f"{response.status} {url}"
        except (aiohttp.ClientError, asyncio.TimeoutError) as error:
            return f"failed {url} ({type(error).__name__})"


async def main(urls: list[str]) -> None:
    gate = asyncio.Semaphore(5)
    timeout = aiohttp.ClientTimeout(total=10)
    async with aiohttp.ClientSession(timeout=timeout) as session:
        checks = [asyncio.create_task(check(session, gate, url)) for url in urls]
        for finished in asyncio.as_completed(checks):
            print(await finished)


if __name__ == "__main__":
    asyncio.run(main(["https://www.python.org", "https://example.com", "https://example.invalid"]))
```
