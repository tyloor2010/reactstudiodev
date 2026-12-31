---
title: Middleware
summary: Code that runs between receiving a request and answering it, shared by many routes.
category: backend-development
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [javascript]
technologies: [nodejs]
tags: [http, web-server]
related: [libraries/fastify, libraries/helmet]
references:
  - { label: "Express: using middleware", url: "https://expressjs.com/en/guide/using-middleware.html" }
---
## Explanation

Many tasks apply to every request: logging, checking a session, setting headers. Middleware puts each task in one function and runs the functions in order. Each one can change the request, answer it, or pass it on.

## Example

```javascript
app.use((request, response, next) => {
  const started = Date.now();
  response.on("finish", () => {
    console.log(request.method, request.url, response.statusCode, `${Date.now() - started} ms`);
  });
  next();
});
```

## Order matters

Middleware that checks access must come before the routes it protects. In Express, error-handling middleware is added last, after everything else.
