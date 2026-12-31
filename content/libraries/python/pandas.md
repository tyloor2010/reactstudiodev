---
title: pandas
summary: Labelled tables for Python, with tools to clean, join, group and summarize data.
category: data-and-analytics
subcategory: data-science
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 3.1.2
released: 2026-11-30
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/pandas-dev/pandas
websiteUrl: https://pandas.pydata.org
documentationUrl: https://pandas.pydata.org/docs/
purpose: pandas works with rows and columns in memory, much like a spreadsheet controlled by code. It reads and writes common formats and understands dates and missing values.
solves:
  - Cleaning inconsistent data
  - Joining tables from different sources
  - Totals and averages for each group or month
useCases:
  - Analysing exports from business systems
  - Preparing data for charts or models
  - Reports that run every month
languages:
  - python
technologies:
  - pandas
  - numpy
tags:
  - dataframe
  - data-science
  - csv
packages:
  - manager: pip
    name: pandas
installation:
  - label: pip
    command: python -m pip install pandas
  - label: uv
    command: uv add pandas
dependencies:
  - python-dateutil
alternatives:
  - libraries/polars
  - libraries/duckdb
related:
  - libraries/numpy
  - libraries/matplotlib
---

## How it works

A `DataFrame` is a set of columns that share an index. Operations line rows up by that index. Work on whole columns instead of looping over rows. Everything must fit in memory; for larger files, consider Polars or DuckDB.

## Example

```python
import io

import pandas as pd

csv = io.StringIO(
    """date,branch,amount
2026-01-04,Cairo,120
2026-01-19,Giza,80
2026-02-02,Cairo,
2026-02-20,Cairo,200
"""
)
sales = pd.read_csv(csv, parse_dates=["date"])
sales["amount"] = sales["amount"].fillna(0)

monthly = (
    sales.assign(month=sales["date"].dt.strftime("%Y-%m"))
    .pivot_table(index="month", columns="branch", values="amount", aggfunc="sum", fill_value=0)
)
print(monthly)
```
