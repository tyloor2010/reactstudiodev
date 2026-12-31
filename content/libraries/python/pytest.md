---
title: pytest
summary: A Python test framework where tests are plain functions with plain assert statements.
category: testing-and-quality
subcategory: unit-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 9.2.0
released: 2026-10-27
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/pytest-dev/pytest
websiteUrl: https://docs.pytest.org/en/latest/
documentationUrl: https://docs.pytest.org/en/stable/
purpose: pytest finds and runs tests, explains failed assertions in detail, and supplies test data and resources through fixtures.
solves:
  - Test classes full of setup code
  - Failures that don't show the values involved
  - Repeating one test for many inputs
useCases:
  - Unit and integration tests
  - Running the same check on many inputs
languages:
  - python
tags:
  - testing
  - fixtures
packages:
  - manager: pip
    name: pytest
installation:
  - label: pip
    command: python -m pip install pytest
  - label: uv
    command: uv add pytest
dependencies:
  - iniconfig
  - packaging
  - pluggy
  - pygments
related:
  - libraries/hypothesis
---

## How it works

Files named `test_*.py` and functions named `test_*` are found by themselves. A fixture is requested by naming it as a parameter; code after `yield` cleans up. `parametrize` creates one test for each set of values. Built-in fixtures include `tmp_path` for files and `monkeypatch` for temporary changes.

## Example

Save it as `test_settings.py` and run `pytest`.

```python
import json
from pathlib import Path

import pytest


def load_port(path: Path) -> int:
    port = json.loads(path.read_text())["port"]
    if not 1 <= port <= 65535:
        raise ValueError(f"{port} is not a valid port")
    return port


@pytest.fixture
def settings(tmp_path: Path) -> Path:
    path = tmp_path / "settings.json"
    path.write_text('{"port": 8080}')
    return path


def test_reads_the_port(settings: Path):
    assert load_port(settings) == 8080


@pytest.mark.parametrize("port", [0, -1, 70000])
def test_refuses_impossible_ports(settings: Path, port: int):
    settings.write_text(json.dumps({"port": port}))
    with pytest.raises(ValueError, match="not a valid port"):
        load_port(settings)
```
