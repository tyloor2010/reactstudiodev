---
title: Helmet
summary: Sets security-related HTTP response headers for Express apps with one line of setup.
category: security
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "9.0.0"
supportedVersions: Node.js 22 and later
repositoryUrl: https://github.com/helmetjs/helmet
websiteUrl: https://helmet.js.org
documentationUrl: https://helmet.js.org
languages: [javascript, typescript]
technologies: [nodejs]
tags: [security, http, web-server]
packages: [{ manager: npm, name: helmet }]
installation: [{ label: npm, command: npm install helmet }]
platforms: [Node.js]
related: [knowledge/cross-site-scripting, knowledge/middleware, tools/zap]
---
## Usage

```javascript
import express from "express";
import helmet from "helmet";

const app = express();

app.use(helmet());

app.get("/", (request, response) => {
  response.send("Hello");
});

app.listen(3000);
```

## Good to know

One of the headers is a Content Security Policy, which limits where scripts and images can load from. If something on your page stops loading after you add Helmet, look at that policy first.
