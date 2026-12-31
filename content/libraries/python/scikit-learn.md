---
title: scikit-learn
summary: Classic machine learning in Python, covering classification, regression, clustering and model evaluation.
category: ai-and-machine-learning
publication: published
created: 2026-12-31
updated: 2026-12-31
license: BSD-3-Clause
version: "1.10.0"
supportedVersions: Python 3.12 and later
repositoryUrl: https://github.com/scikit-learn/scikit-learn
websiteUrl: https://scikit-learn.org
documentationUrl: https://scikit-learn.org/stable/user_guide.html
languages: [python]
tags: [machine-learning, ai]
packages: [{ manager: pip, name: scikit-learn }]
installation: [{ label: pip, command: python -m pip install scikit-learn }]
dependencies: [numpy, scipy, joblib, narwhals, threadpoolctl]
platforms: [Python]
related: [knowledge/overfitting]
---
## Usage

```python
from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=0, stratify=y
)

model = RandomForestClassifier(random_state=0)
model.fit(X_train, y_train)
print(f"Accuracy on unseen data: {model.score(X_test, y_test):.2f}")
```

## Good to know

Models follow the same pattern: `fit` learns from data and `predict` applies what was learned. Measure the result on data the model has not seen.
