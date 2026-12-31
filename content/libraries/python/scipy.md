---
title: SciPy
summary: "Scientific algorithms for Python: optimization, statistics, integration, signals and sparse matrices."
category: data-and-analytics
subcategory: scientific-computing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 1.18.1
released: 2026-08-21
verified: 2026-12-31
supportedVersions: Python >=3.12
repositoryUrl: https://github.com/scipy/scipy
websiteUrl: https://scipy.org/
documentationUrl: https://docs.scipy.org/doc/scipy/
purpose: SciPy builds on NumPy arrays and provides well-tested routines for problems that appear across science and engineering.
solves:
  - Fitting a curve to measurements
  - Testing whether a difference is more than chance
  - Finding the minimum of a function
useCases:
  - Engineering calculations
  - Analysing experiments
  - Filtering signals
languages:
  - python
technologies:
  - numpy
tags:
  - mathematics
  - statistics
  - science
packages:
  - manager: pip
    name: scipy
installation:
  - label: pip
    command: python -m pip install scipy
  - label: uv
    command: uv add scipy
dependencies:
  - numpy
related:
  - libraries/numpy
  - libraries/scikit-learn
---

## How it works

The library is divided into modules such as `optimize`, `stats` and `signal`, each imported by name. Many functions return a result object with extra information, such as whether a search succeeded, which is worth checking before using the answer.

## Example

Fitting the cooling of a cup of coffee to find how fast it loses heat.

```python
import numpy as np
from scipy.optimize import curve_fit


def temperature(minutes, room, start, rate):
    return room + (start - room) * np.exp(-rate * minutes)


minutes = np.array([0, 5, 10, 15, 20, 30, 45, 60])
measured = np.array([90.2, 74.8, 63.1, 54.0, 47.6, 37.9, 30.3, 26.6])

values, covariance = curve_fit(temperature, minutes, measured, p0=(22, 90, 0.05))
room, start, rate = values
errors = np.sqrt(np.diag(covariance))

print(f"Room temperature: {room:.1f} ± {errors[0]:.1f} °C")
print(f"Half of the difference is gone after {np.log(2) / rate:.1f} minutes")
```
