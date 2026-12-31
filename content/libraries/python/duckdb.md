---
title: DuckDB for Python
summary: An analytical SQL database that runs inside a Python program and queries files directly.
category: database-engineering
subcategory: embedded-databases
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.0.1
released: 2026-11-20
verified: 2026-12-31
supportedVersions: Python >=3.11.0
repositoryUrl: https://github.com/duckdb/duckdb-python
documentationUrl: https://duckdb.org/docs/stable/clients/python/overview
purpose: DuckDB runs SQL over local tables, CSV, Parquet and JSON files, and over pandas or Polars tables in memory. There is no server to install.
solves:
  - Loading files into a database before asking a question
  - Joins and window functions that are awkward in DataFrame code
useCases:
  - Exploring large files on a laptop
  - Analytics inside a script
  - Converting CSV to Parquet
languages:
  - python
technologies:
  - pandas
tags:
  - sql
  - analytics
  - database
packages:
  - manager: pip
    name: duckdb
installation:
  - label: pip
    command: python -m pip install duckdb
  - label: uv
    command: uv add duckdb
alternatives:
  - libraries/polars
  - libraries/pandas
---

## How it works

DuckDB stores and processes data by column, which suits totals over many rows; for many small writes, SQLite or a server database fits better. A query can name a file or a DataFrame variable in place of a table. Pass values as parameters instead of joining strings.

## Example

```python
import duckdb

with duckdb.connect() as db:
    db.execute("CREATE TABLE visits (page TEXT, seconds INTEGER, day DATE)")
    db.executemany(
        "INSERT INTO visits VALUES (?, ?, ?)",
        [("/", 12, "2026-03-01"), ("/docs", 90, "2026-03-01"), ("/docs", 40, "2026-03-02")],
    )
    rows = db.execute(
        """
        SELECT page, count(*) AS visits, median(seconds) AS typical_seconds
        FROM visits
        WHERE day >= ?
        GROUP BY page
        ORDER BY visits DESC
        """,
        ["2026-03-01"],
    ).fetchall()

for page, visits, seconds in rows:
    print(f"{page}: {visits} visits, usually {seconds} seconds")
```
