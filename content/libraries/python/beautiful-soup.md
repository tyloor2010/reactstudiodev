---
title: Beautiful Soup
summary: Finds and extracts information from HTML and XML, even when the markup is untidy.
category: python-development
subcategory: web-scraping
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 4.15.0
released: 2026-06-07
verified: 2026-12-31
supportedVersions: Python >=3.7.0
repositoryUrl: https://code.launchpad.net/beautifulsoup
websiteUrl: https://www.crummy.com/software/BeautifulSoup/bs4/
documentationUrl: https://www.crummy.com/software/BeautifulSoup/bs4/doc/
purpose: Beautiful Soup turns a page into a tree of Python objects that can be searched by tag, class, text or CSS selector.
solves:
  - Extracting data from badly formed HTML
  - Regular expressions that break when a page changes slightly
useCases:
  - Collecting data from public pages
  - Cleaning HTML from old systems
languages:
  - python
tags:
  - html
  - parsing
  - scraping
packages:
  - manager: pip
    name: beautifulsoup4
installation:
  - label: pip
    command: python -m pip install beautifulsoup4
  - label: uv
    command: uv add beautifulsoup4
dependencies:
  - soupsieve
  - typing-extensions
related:
  - libraries/requests
  - libraries/scrapy
---

## How it works

Name the parser, because each one repairs broken HTML in its own way; `html.parser` comes with Python and `lxml` is faster. `select` accepts CSS selectors. Missing elements return `None`, so check before reading. The library only parses: it doesn't download pages or run their JavaScript.

## Example

```python
from bs4 import BeautifulSoup

page = """
<table id="prices">
  <tr><th>Item<th>Price
  <tr><td><a href="/lamp">Lamp</a><td>450 EGP
  <tr><td><a href="/desk">Desk</a><td>3,200 EGP
</table>
"""

soup = BeautifulSoup(page, "html.parser")
products = []
for link in soup.select("#prices a[href]"):
    price = link.find_next(string=lambda text: bool(text) and "EGP" in text)
    if price is None:
        continue
    products.append(
        {
            "name": link.get_text(strip=True),
            "path": link["href"],
            "price": int(str(price).replace("EGP", "").replace(",", "").strip()),
        }
    )
print(products)
```
