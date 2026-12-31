---
title: Flask
summary: A small Python web framework that starts with routes and templates and grows with extensions.
category: python-development
subcategory: web-frameworks
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 3.1.3
released: 2026-02-19
verified: 2026-12-31
supportedVersions: Python >=3.9
repositoryUrl: https://github.com/pallets/flask
documentationUrl: https://flask.palletsprojects.com
purpose: Flask handles requests, routing and HTML templates. Database access, forms and sign-in come from separate packages that you choose.
solves:
  - Putting a web page or API on top of a Python script
  - Frameworks that decide too much for a small project
useCases:
  - Small sites and internal tools
  - Simple APIs
  - Prototypes
languages:
  - python
technologies:
  - flask
tags:
  - http
  - web-server
  - lightweight
packages:
  - manager: pip
    name: flask
installation:
  - label: pip
    command: python -m pip install flask
  - label: uv
    command: uv add flask
dependencies:
  - blinker
  - click
  - itsdangerous
  - jinja2
  - markupsafe
  - werkzeug
alternatives:
  - libraries/fastapi
  - libraries/django
related:
  - libraries/jinja2
---

## How it works

Creating the app inside a function, called an application factory, makes it easy to test with other settings. Blueprints group routes. The built-in server is only for development; use a server such as Gunicorn or Waitress in production.

## Example

```python
from flask import Flask, jsonify, request


def create_app() -> Flask:
    app = Flask(__name__)
    links: dict[str, str] = {}

    @app.post("/links")
    def add_link():
        data = request.get_json()
        name, url = data.get("name"), data.get("url", "")
        if not name or not url.startswith("https://"):
            return jsonify(error="Send a name and an https address"), 422
        links[name] = url
        return jsonify(name=name, url=url), 201

    @app.get("/links/<name>")
    def get_link(name: str):
        if name not in links:
            return jsonify(error="No link has this name"), 404
        return jsonify(name=name, url=links[name])

    return app


if __name__ == "__main__":
    client = create_app().test_client()
    client.post("/links", json={"name": "docs", "url": "https://flask.palletsprojects.com"})
    print(client.get("/links/docs").get_json())
```
