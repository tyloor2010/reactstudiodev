---
title: Scrapy
summary: A framework for crawling websites and exporting what is found as structured data.
category: python-development
subcategory: web-scraping
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 2.20.0
released: 2026-11-06
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/scrapy/scrapy
websiteUrl: https://scrapy.org/
documentationUrl: https://docs.scrapy.org/en/latest/
purpose: Scrapy schedules requests, follows links, retries failures and passes results through processing steps. A spider describes only where to go and what to extract.
solves:
  - Crawling many pages without overloading a site
  - Removing duplicates and exporting results
useCases:
  - Price and catalogue monitoring
  - Research datasets
  - Checking a large site for broken pages
languages:
  - python
tags:
  - scraping
  - crawling
  - async
packages:
  - manager: pip
    name: scrapy
installation:
  - label: pip
    command: python -m pip install scrapy
  - label: uv
    command: uv add scrapy
dependencies:
  - aiodns
  - aioftp
  - aiohttp
  - brotli
  - cryptography
  - cssselect
  - defusedxml
  - formerly
  - frostwork
  - itemadapter
  - itemloaders
  - lxml
alternatives:
  - libraries/beautiful-soup
related:
  - libraries/beautiful-soup
---

## How it works

A callback yields either data or further requests. Item pipelines clean and store results, and feed exports write JSON or CSV. `AUTOTHROTTLE_ENABLED` adjusts speed to the server. Read a site's terms and `robots.txt` before crawling it. Pages that build themselves with JavaScript need a browser integration.

## Example

`quotes.toscrape.com` is a practice site made for this purpose.

```python
import scrapy
from scrapy.crawler import CrawlerProcess


class QuotesSpider(scrapy.Spider):
    name = "quotes"
    start_urls = ["https://quotes.toscrape.com/"]
    custom_settings = {
        "ROBOTSTXT_OBEY": True,
        "AUTOTHROTTLE_ENABLED": True,
        "CLOSESPIDER_PAGECOUNT": 3,
        "FEEDS": {"quotes.json": {"format": "json", "overwrite": True}},
    }

    def parse(self, response):
        for quote in response.css("div.quote"):
            yield {
                "text": quote.css("span.text::text").get(),
                "author": quote.css("small.author::text").get(),
                "tags": quote.css("a.tag::text").getall(),
            }
        yield from response.follow_all(css="li.next a", callback=self.parse)


if __name__ == "__main__":
    process = CrawlerProcess()
    process.crawl(QuotesSpider)
    process.start()
```
