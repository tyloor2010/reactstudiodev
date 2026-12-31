---
title: Pydantic
summary: Checks and converts data in Python using ordinary type hints.
category: python-development
subcategory: data-validation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.14.4
released: 2026-11-19
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/pydantic/pydantic
documentationUrl: https://pydantic.dev/docs/validation/latest/
purpose: Pydantic turns a class with type hints into a validator. It converts compatible values, reports every error with its location, and produces JSON Schema.
solves:
  - Unchecked dictionaries passed through a program
  - Error messages that don't say which field is wrong
useCases:
  - API requests and responses
  - Configuration files
  - Structured output from language models
languages:
  - python
tags:
  - validation
  - types
  - schema
packages:
  - manager: pip
    name: pydantic
installation:
  - label: pip
    command: python -m pip install pydantic
  - label: uv
    command: uv add pydantic
dependencies:
  - annotated-types
  - pydantic-core
  - typing-extensions
  - typing-inspection
related:
  - libraries/fastapi
  - libraries/zod
---

## How it works

By default, compatible values are converted, so `"42"` becomes `42`; strict mode refuses that. `model_validate` accepts Python data and `model_validate_json` reads JSON directly. Validators written with a decorator add rules for one field or the whole model. Settings from environment variables moved to the `pydantic-settings` package.

## Example

```python
from datetime import date
from typing import Self

from pydantic import BaseModel, Field, ValidationError, model_validator


class Booking(BaseModel):
    guest: str = Field(min_length=1)
    arrival: date
    departure: date
    rooms: int = Field(default=1, ge=1, le=5)

    @model_validator(mode="after")
    def check_dates(self) -> Self:
        if self.departure <= self.arrival:
            raise ValueError("the departure must be after the arrival")
        return self


booking = Booking.model_validate(
    {"guest": "Mona", "arrival": "2026-05-01", "departure": "2026-05-04", "rooms": "2"}
)
print((booking.departure - booking.arrival).days, "nights,", booking.rooms, "rooms")

try:
    Booking.model_validate({"guest": "", "arrival": "tomorrow", "departure": "2026-05-04"})
except ValidationError as error:
    for problem in error.errors():
        print(problem["loc"], problem["msg"])
```
