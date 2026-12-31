---
title: FastAPI
summary: A Python web framework that turns type hints into validation, conversion and API documentation.
category: python-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.170.8
released: 2026-12-30
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/fastapi/fastapi
documentationUrl: https://fastapi.tiangolo.com
purpose: FastAPI reads the types of a function's parameters to check requests, convert values and describe the API in the OpenAPI format, with an interactive page at /docs.
solves:
  - Writing validation and documentation separately
  - Slow synchronous code while waiting for other services
useCases:
  - JSON APIs
  - Serving machine learning models
  - Back ends for web and mobile apps
languages:
  - python
technologies:
  - fastapi
  - asyncio
tags:
  - http
  - api
  - validation
  - web-server
packages:
  - manager: pip
    name: fastapi
installation:
  - label: pip
    command: python -m pip install "fastapi[standard]"
  - label: uv
    command: uv add "fastapi[standard]"
dependencies:
  - starlette
  - anyio
  - pydantic
  - typing-extensions
  - typing-inspection
  - annotated-doc
  - opentelemetry-api
alternatives:
  - libraries/flask
  - libraries/django
related:
  - libraries/pydantic
  - libraries/uvicorn
  - knowledge/rest-api
---

## How it works

Pydantic models describe request and response bodies. `Depends` supplies shared parts such as a database session or the current user, and tests can replace them. Use `async def` for code that awaits; a normal `def` handler runs in a thread, so blocking libraries still work.

## Example

Run it with `fastapi dev main.py`, then open `http://127.0.0.1:8000/docs`.

```python
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException, Query, status
from pydantic import BaseModel, Field

app = FastAPI(title="Notes")
notes: dict[int, "Note"] = {}


class NoteInput(BaseModel):
    text: str = Field(min_length=1, max_length=500)
    tags: list[str] = []


class Note(NoteInput):
    id: int


def require_key(x_api_key: Annotated[str | None, Header()] = None) -> None:
    if x_api_key != "change-me":
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Missing or wrong API key")


@app.post("/notes", status_code=201, dependencies=[Depends(require_key)])
async def create_note(data: NoteInput) -> Note:
    note = Note(id=len(notes) + 1, **data.model_dump())
    notes[note.id] = note
    return note


@app.get("/notes")
async def list_notes(
    tag: str | None = None, limit: Annotated[int, Query(ge=1, le=100)] = 20
) -> list[Note]:
    return [note for note in notes.values() if tag is None or tag in note.tags][:limit]
```
