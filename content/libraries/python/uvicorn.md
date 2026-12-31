---
title: Uvicorn
summary: A web server for asynchronous Python apps such as FastAPI and Starlette.
category: python-development
subcategory: web-servers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 0.58.0
released: 2026-12-16
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/Kludex/uvicorn
websiteUrl: https://uvicorn.dev/
documentationUrl: https://uvicorn.dev
purpose: Uvicorn accepts HTTP and WebSocket connections and passes them to an app through ASGI, the standard interface for async Python web apps.
solves:
  - Running an async app outside development
  - WebSockets, which older WSGI servers can't handle
useCases:
  - Serving FastAPI, Starlette or async Django
  - Local development with automatic reload
languages:
  - python
technologies:
  - asyncio
  - fastapi
tags:
  - web-server
  - http
  - websocket
packages:
  - manager: pip
    name: uvicorn
installation:
  - label: pip
    command: python -m pip install uvicorn
  - label: uv
    command: uv add uvicorn
dependencies:
  - click
  - h11
related:
  - libraries/fastapi
---

## How it works

`--reload` restarts the server when code changes and is meant for development. `--workers` starts several processes to use more processor cores. Behind a proxy, `--proxy-headers` and `--forwarded-allow-ips` decide whose headers to trust for the visitor's address.

## Example

An app written directly against the ASGI interface, without a framework.

```python
import uvicorn


async def app(scope, receive, send):
    if scope["type"] != "http":
        return
    body = f"You asked for {scope['path']}\n".encode()
    await send(
        {
            "type": "http.response.start",
            "status": 200,
            "headers": [(b"content-type", b"text/plain; charset=utf-8")],
        }
    )
    await send({"type": "http.response.body", "body": body})


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")
```
