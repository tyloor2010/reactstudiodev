---
title: NumPy
summary: Fast arrays with many dimensions for Python, and the mathematics to work on them.
category: data-and-analytics
subcategory: scientific-computing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 2.6.0
released: 2026-12-28
verified: 2026-12-31
supportedVersions: Python >=3.12
repositoryUrl: https://github.com/numpy/numpy
websiteUrl: https://numpy.org
documentationUrl: https://numpy.org/doc/stable/
purpose: NumPy stores numbers in compact arrays and runs operations on whole arrays in compiled code. Most of Python's scientific libraries exchange data as NumPy arrays.
solves:
  - Slow Python loops over numbers
  - Linear algebra and statistics without extra tools
  - Exchanging data between scientific libraries
useCases:
  - Simulations and signal processing
  - Preparing data for machine learning
  - Image data as arrays of pixels
languages:
  - python
technologies:
  - numpy
tags:
  - arrays
  - mathematics
  - data-science
packages:
  - manager: pip
    name: numpy
installation:
  - label: pip
    command: python -m pip install numpy
  - label: uv
    command: uv add numpy
related:
  - libraries/pandas
  - libraries/scipy
  - libraries/matplotlib
---

## How it works

An array has a shape and one data type. Operations apply to every element, and broadcasting stretches a smaller array to match a larger one when their shapes allow it. Slicing gives a view of the same memory, so changing a slice changes the original; call `copy` when that isn't wanted.

## Example

```python
import numpy as np

rng = np.random.default_rng(seed=7)
readings = rng.normal(loc=20, scale=3, size=(4, 24))  # 4 sensors, 24 hours

per_sensor = readings.mean(axis=1, keepdims=True)
deviation = readings - per_sensor  # broadcasting: (4, 24) - (4, 1)
unusual = np.abs(deviation) > 2 * readings.std(axis=1, keepdims=True)

print(readings.shape, per_sensor.round(1).ravel())
print("Unusual readings per sensor:", unusual.sum(axis=1))
```
