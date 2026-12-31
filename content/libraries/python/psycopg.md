---
title: Psycopg
summary: The PostgreSQL driver for Python, with async support, bulk loading and typed rows.
category: database-engineering
subcategory: database-drivers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: LGPL-3.0
version: 3.3.11
released: 2026-12-23
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/psycopg/psycopg
websiteUrl: https://psycopg.org/
documentationUrl: https://www.psycopg.org/psycopg3/docs/
purpose: Psycopg sends SQL to PostgreSQL and converts values between the two. Version 3 is the successor to the widely used psycopg2.
solves:
  - SQL injection through joined strings
  - Loading many rows quickly
  - Using PostgreSQL from async code
useCases:
  - Scripts and services with plain SQL
  - The driver under SQLAlchemy or Django
languages:
  - python
technologies:
  - postgresql
  - asyncio
tags:
  - postgresql
  - database
  - sql
packages:
  - manager: pip
    name: psycopg
installation:
  - label: pip
    command: python -m pip install "psycopg[binary]"
  - label: uv
    command: uv add "psycopg[binary]"
related:
  - libraries/sqlalchemy
---

## How it works

The connection's `with` block commits when it ends normally and undoes everything after an error. Values go in a separate argument and are never put into the string by Python. `row_factory` decides what a row becomes. `COPY` is by far the fastest way to load data. For a server, use the `psycopg_pool` package.

## Example

```python
import os
from dataclasses import dataclass

import psycopg
from psycopg.rows import class_row


@dataclass
class Product:
    id: int
    name: str
    stock: int


def import_and_list(items: list[tuple[str, int]]) -> list[Product]:
    with psycopg.connect(os.environ["DATABASE_URL"]) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS products (
                id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                name text NOT NULL,
                stock integer NOT NULL CHECK (stock >= 0)
            )
            """
        )
        with connection.cursor() as cursor:
            with cursor.copy("COPY products (name, stock) FROM STDIN") as copy:
                for item in items:
                    copy.write_row(item)
        with connection.cursor(row_factory=class_row(Product)) as cursor:
            cursor.execute("SELECT id, name, stock FROM products WHERE stock < %s", (10,))
            return cursor.fetchall()


if __name__ == "__main__":
    for product in import_and_list([("Lamp", 4), ("Desk", 25)]):
        print(product)
```
