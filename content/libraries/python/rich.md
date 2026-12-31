---
title: Rich
summary: Colors, tables, progress bars and readable errors for Python programs in the terminal.
category: python-development
subcategory: cli-development
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 15.0.0
released: 2026-04-12
verified: 2026-12-31
supportedVersions: Python >=3.9.0
repositoryUrl: https://github.com/Textualize/rich
documentationUrl: https://rich.readthedocs.io/en/stable/
purpose: Rich prints structured output that adapts to the width and colors of the terminal. When output goes to a file, it leaves the styling out.
solves:
  - Output that is hard to scan
  - Long jobs that show no progress
  - Error traces that are hard to read
useCases:
  - Command-line tools
  - Readable logs while developing
  - Progress of downloads and data jobs
languages:
  - python
tags:
  - cli
  - terminal
  - formatting
packages:
  - manager: pip
    name: rich
installation:
  - label: pip
    command: python -m pip install rich
  - label: uv
    command: uv add rich
dependencies:
  - markdown-it-py
  - pygments
related:
  - libraries/typer
---

## How it works

A `Console` object prints everything and can also record output as HTML. Square brackets mark styles, as in `[bold]text[/bold]`, so escape text that comes from users. `track` wraps a loop with a progress bar.

## Example

```python
import time

from rich.console import Console
from rich.progress import track
from rich.table import Table

console = Console()
results = {"unit": (214, 0), "browser": (38, 2)}

for _ in track(range(20), description="Running checks", console=console):
    time.sleep(0.02)

table = Table(title="Test results")
table.add_column("Suite")
table.add_column("Passed", justify="right", style="green")
table.add_column("Failed", justify="right")
for suite, (passed, failed) in results.items():
    table.add_row(suite, str(passed), f"[bold red]{failed}[/]" if failed else "0")
console.print(table)
```
