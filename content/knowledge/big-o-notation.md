---
title: Big O notation
summary: A way to describe how the work an algorithm does grows as its input gets larger.
category: data-structures-and-algorithms
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [python]
tags: [algorithms, performance]
related: [snippets/binary-search, snippets/lru-cache]
references:
  - { label: "Python wiki: time complexity", url: "https://wiki.python.org/moin/TimeComplexity" }
---
## Explanation

Big O keeps the part of the cost that dominates for large inputs and ignores constant factors. It compares approaches without depending on a particular computer.

| Growth | Name | Typical example |
| --- | --- | --- |
| O(1) | Constant | Reading an array element by position |
| O(log n) | Logarithmic | Binary search in a sorted list |
| O(n) | Linear | Checking every item once |
| O(n log n) | Linearithmic | Sorting with merge sort |
| O(n²) | Quadratic | Comparing every pair |

## Example

Looking for a value in a Python list checks the items one by one, which is O(n). Looking in a set is O(1) on average.

## Limits

For small inputs, constant factors matter more, and the simple approach often wins. Measure before you optimize.
