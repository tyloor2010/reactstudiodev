---
title: Jinja
summary: A template language for Python that produces HTML, configuration files or any other text.
category: python-development
subcategory: templating
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 3.1.6
released: 2025-03-05
verified: 2026-12-31
supportedVersions: Python >=3.7
repositoryUrl: https://github.com/pallets/jinja
documentationUrl: https://jinja.palletsprojects.com/en/stable/
purpose: Jinja fills templates with values and supports loops, conditions, inheritance and filters. Flask and Ansible use it.
solves:
  - Building HTML by joining strings
  - Repeating one layout in many files
useCases:
  - Web pages and email
  - Generated configuration files
  - Reports
languages:
  - python
technologies:
  - flask
tags:
  - templates
  - html
packages:
  - manager: pip
    name: jinja2
installation:
  - label: pip
    command: python -m pip install jinja2
  - label: uv
    command: uv add jinja2
dependencies:
  - MarkupSafe
related:
  - libraries/flask
---

## How it works

A child template fills blocks defined by its parent. Turn on `autoescape` for HTML, because it is off by default outside Flask. `StrictUndefined` makes a missing value an error instead of empty text. Don't run templates written by strangers without the sandbox, since a template can run code.

## Example

```python
from jinja2 import DictLoader, Environment, StrictUndefined, select_autoescape

templates = {
    "base.html": "<title>{% block title %}{% endblock %}</title>\n{% block body %}{% endblock %}",
    "order.html": (
        "{% extends 'base.html' %}"
        "{% block title %}Order {{ order.id }}{% endblock %}"
        "{% block body %}<ul>"
        "{% for item in order['items'] %}"
        "<li>{{ item.name }}: {{ item.price | money }}</li>"
        "{% else %}<li>Nothing ordered</li>{% endfor %}"
        "</ul>{% endblock %}"
    ),
}

env = Environment(
    loader=DictLoader(templates),
    autoescape=select_autoescape(["html"]),
    undefined=StrictUndefined,
)
env.filters["money"] = lambda value: f"{value:,.2f} EGP"

order = {"id": 1042, "items": [{"name": "Coffee <beans>", "price": 1250}]}
print(env.get_template("order.html").render(order=order))
```
