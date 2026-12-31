---
title: REST API
summary: A web interface where each address names a resource and standard HTTP methods say what to do with it.
category: apis-and-integrations
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [javascript]
tags: [http, networking]
related: [libraries/fastify, tools/bruno, snippets/fetch-with-timeout]
references:
  - { label: "MDN: HTTP request methods", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods" }
  - { label: "RFC 9110: HTTP semantics", url: "https://www.rfc-editor.org/rfc/rfc9110" }
---
## Explanation

Resources are things, such as books or orders, and each has an address. The method describes the action.

| Request | Meaning |
| --- | --- |
| `GET /books` | List books |
| `GET /books/7` | Read one book |
| `POST /books` | Create a book |
| `PATCH /books/7` | Change part of a book |
| `DELETE /books/7` | Remove a book |

## Status codes

The answer starts with a number: **2xx** for success, **4xx** for a problem with the request, and **5xx** for a problem on the server. Return the matching code so that clients do not have to read the text to learn what happened.

## Safe to repeat

`GET`, `PUT` and `DELETE` should have the same effect when they are sent twice. `POST` usually does not, so retry it with care.
