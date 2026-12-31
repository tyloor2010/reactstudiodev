---
title: Hypothesis
summary: Generates test inputs for Python and searches for the simplest one that breaks your code.
category: testing-and-quality
subcategory: property-based-testing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MPL-2.0
version: 6.179.0
released: 2026-12-25
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/HypothesisWorks/hypothesis
websiteUrl: https://hypothesis.works
documentationUrl: https://hypothesis.readthedocs.io/en/latest/
purpose: With Hypothesis, a test describes which inputs are allowed and what must be true for all of them. The library looks for an input that proves it wrong.
solves:
  - Edge cases missing from hand-written tests
  - Failures that are hard to reproduce
useCases:
  - Parsers, encoders and calculations
  - Comparing a fast version with a simple one
languages:
  - python
tags:
  - testing
  - property-based-testing
packages:
  - manager: pip
    name: hypothesis
installation:
  - label: pip
    command: python -m pip install hypothesis
  - label: uv
    command: uv add hypothesis
dependencies:
  - sortedcontainers
related:
  - libraries/pytest
  - libraries/fast-check
---

## How it works

A strategy describes values, and strategies can be combined into complex objects. When a test fails, the input is reduced to a minimal case and saved, so the next run tries it first. It works with pytest or any other test runner.

## Example

Encoding a list and decoding it again must return the original.

```python
from hypothesis import example, given
from hypothesis import strategies as st


def encode(text: str) -> list[tuple[str, int]]:
    runs: list[tuple[str, int]] = []
    for letter in text:
        if runs and runs[-1][0] == letter:
            runs[-1] = (letter, runs[-1][1] + 1)
        else:
            runs.append((letter, 1))
    return runs


def decode(runs: list[tuple[str, int]]) -> str:
    return "".join(letter * count for letter, count in runs)


@given(st.text(alphabet="ab ", max_size=50))
@example("")
def test_decoding_returns_the_original(text: str):
    runs = encode(text)
    assert decode(runs) == text
    assert all(left[0] != right[0] for left, right in zip(runs, runs[1:]))


if __name__ == "__main__":
    test_decoding_returns_the_original()
    print("No counterexample found")
```
