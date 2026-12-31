---
title: Django
summary: A complete Python web framework with a database layer, forms, sign-in and an admin site.
category: python-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 6.1.4
released: 2026-12-02
verified: 2026-12-31
supportedVersions: Python >=3.12
repositoryUrl: https://github.com/django/django
websiteUrl: https://www.djangoproject.com/
documentationUrl: https://docs.djangoproject.com/en/stable/
purpose: Django includes what most database-backed websites need and gives projects a familiar structure. Protections against common attacks are on by default.
solves:
  - Choosing and joining separate packages for each need
  - Building an admin area by hand
  - Tracking database changes
useCases:
  - Content sites and shops
  - Internal business systems
  - APIs with Django REST framework
languages:
  - python
technologies:
  - django
  - postgresql
  - sqlite
tags:
  - http
  - web-server
  - orm
  - admin
packages:
  - manager: pip
    name: django
installation:
  - label: pip
    command: python -m pip install django
  - label: uv
    command: uv add django
dependencies:
  - asgiref
  - sqlparse
alternatives:
  - libraries/flask
  - libraries/fastapi
related:
  - libraries/celery
---

## How it works

A project contains apps. Models describe tables, migrations record changes to them, views answer requests and templates produce HTML. Queries run only when their results are needed; use `select_related` or `prefetch_related` to avoid one query for every row in a list.

## Example

Start a project with `python -m django startproject shop .` and `python manage.py startapp catalog`, then put this in `catalog/models.py`.

```python
from django.db import models


class Category(models.Model):
    name = models.CharField(max_length=80, unique=True)


class ProductQuerySet(models.QuerySet["Product"]):
    def available(self):
        return self.filter(stock__gt=0).select_related("category")


class Product(models.Model):
    name = models.CharField(max_length=120)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")

    objects = ProductQuerySet.as_manager()

    class Meta:
        ordering = ["name"]
        indexes = [models.Index(fields=["category", "price"])]

    def __str__(self) -> str:
        return self.name
```
