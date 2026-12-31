---
title: Overfitting
summary: When a model learns its training data too closely and performs poorly on data it has not seen.
category: machine-learning
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [python]
tags: [machine-learning, ai]
related: [libraries/scikit-learn]
references:
  - { label: "scikit-learn: underfitting vs. overfitting", url: "https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html" }
---
## Explanation

Training data contains real patterns and random noise. A model that is flexible enough can memorize both. It then scores well on examples it has seen and badly on new ones.

## Spotting it

Hold some data back and compare the two scores.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)

for depth in (2, None):
    model = DecisionTreeClassifier(max_depth=depth, random_state=0)
    model.fit(X_train, y_train)
    print(depth, model.score(X_train, y_train), model.score(X_test, y_test))
```

The tree with no depth limit fits its training data perfectly. The gap between its two scores is the warning sign.

## Reducing it

Use more data, a simpler model, or regularization, which penalizes complexity.
