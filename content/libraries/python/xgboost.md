---
title: XGBoost
summary: Gradient-boosted decision trees that work well on tables of data.
category: ai-and-machine-learning
subcategory: machine-learning
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 3.5.0
released: 2026-12-21
verified: 2026-12-31
supportedVersions: Python >=3.12
repositoryUrl: https://github.com/dmlc/xgboost
documentationUrl: https://xgboost.readthedocs.io/en/stable/
purpose: XGBoost adds many small trees, each correcting the errors of the ones before. It handles missing values and runs on several cores, a GPU or a cluster.
solves:
  - Predictions from tabular data with complex patterns
  - Missing values in the input
  - Training that takes too long on one core
useCases:
  - Credit and fraud scoring
  - Demand forecasting
  - Ranking search results
languages:
  - python
technologies:
  - numpy
tags:
  - machine-learning
  - classification
  - regression
packages:
  - manager: pip
    name: xgboost
installation:
  - label: pip
    command: python -m pip install xgboost
  - label: uv
    command: uv add xgboost
dependencies:
  - numpy
  - scipy
alternatives:
  - libraries/scikit-learn
related:
  - libraries/scikit-learn
  - libraries/pandas
---

## How it works

The model follows scikit-learn's `fit` and `predict`. A low learning rate with early stopping is a sound starting point: training ends once the score on separate data stops improving. Keep a third set of data for the final score, because early stopping has already seen the second.

## Example

```python
# requires: scikit-learn
from sklearn.datasets import load_breast_cancer
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier

X, y = load_breast_cancer(return_X_y=True)
X_rest, X_test, y_rest, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_train, X_valid, y_train, y_valid = train_test_split(X_rest, y_rest, test_size=0.2, random_state=0)

model = XGBClassifier(
    n_estimators=1000,
    learning_rate=0.05,
    max_depth=4,
    subsample=0.8,
    eval_metric="auc",
    early_stopping_rounds=30,
)
model.fit(X_train, y_train, eval_set=[(X_valid, y_valid)], verbose=False)

score = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
print(f"Stopped after {model.best_iteration + 1} trees, test AUC {score:.3f}")
```
