---
title: Binary search
summary: Finds the position of a value in a sorted list by halving the search range at each step.
category: algorithms
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: beginner
filename: binary_search.py
languages: [python]
tags: [algorithms, performance, search]
related: [knowledge/big-o-notation, knowledge/database-index]
references:
  - { label: "Python: bisect", url: "https://docs.python.org/3/library/bisect.html" }
---
```python
from collections.abc import Sequence


def binary_search(items: Sequence[int], target: int) -> int | None:
    """Return the index of target in a sorted sequence, or None."""
    low, high = 0, len(items) - 1
    while low <= high:
        middle = (low + high) // 2
        if items[middle] == target:
            return middle
        if items[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return None
```

## How it works

Compare the target with the middle item, then drop the half that cannot contain it. A list of one million items takes at most 20 steps.

The list must be sorted first. If it contains the target more than once, any of the matching positions may be returned.

## In real code

Python's own `bisect` module does the same job and handles more cases. Write your own version to learn how it works.
