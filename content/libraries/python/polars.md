---
title: Polars
summary: A DataFrame library written in Rust that uses all processor cores and optimizes queries before running them.
category: data-and-analytics
subcategory: data-science
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.2.0
released: 2026-11-24
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/pola-rs/polars
websiteUrl: https://www.pola.rs/
documentationUrl: https://docs.pola.rs
purpose: Polars describes work as expressions, which it can reorder and run in parallel. Lazy queries read only the columns and rows they need.
solves:
  - Data work that is too slow on one core
  - Files larger than memory
useCases:
  - Large CSV and Parquet files
  - Data pipelines
  - Faster versions of existing pandas scripts
languages:
  - python
tags:
  - dataframe
  - data-science
  - performance
packages:
  - manager: pip
    name: polars
installation:
  - label: pip
    command: python -m pip install polars
  - label: uv
    command: uv add polars
dependencies:
  - polars-runtime-32
alternatives:
  - libraries/pandas
  - libraries/duckdb
---

## How it works

Expressions such as `pl.col("amount").sum()` describe a calculation and run inside a context like `select` or `group_by`. There is no row index. Starting with `scan_csv` or `lazy` builds a plan, and `collect` runs it after unused columns and rows have been removed.

## Example

```python
import polars as pl

orders = pl.DataFrame(
    {
        "customer": ["mona", "omar", "mona", "sara"],
        "amount": [120.0, 80.0, 45.5, 300.0],
        "refunded": [False, True, False, False],
    }
)

report = (
    orders.lazy()
    .filter(~pl.col("refunded"))
    .group_by("customer")
    .agg(pl.col("amount").sum().alias("spent"), pl.len().alias("orders"))
    .with_columns((pl.col("spent") / pl.col("orders")).alias("average"))
    .sort("spent", descending=True)
    .collect()
)
print(report)
```
