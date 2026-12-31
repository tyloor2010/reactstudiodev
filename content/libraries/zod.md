---
title: Zod live test
summary: Describe the shape of your data once, then check it while the app runs and get the TypeScript type for free.
category: javascript-and-typescript
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "4.6.7"
repositoryUrl: https://github.com/colinhacks/zod
websiteUrl: https://zod.dev
documentationUrl: https://zod.dev
languages: [typescript, javascript]
tags: [validation, types]
packages: [{ manager: npm, name: zod }]
installation: [{ label: npm, command: npm install zod }]
platforms: [Browser, Node.js]
related: [knowledge/type-system, knowledge/rest-api]
---
## Usage

Define a schema, then parse data that comes from outside your code.

```typescript
import { z } from "zod";

const User = z.object({
  name: z.string().min(1),
  age: z.number().int().positive(),
});

type User = z.infer<typeof User>;

const result = User.safeParse({ name: "Mona", age: 31 });
if (result.success) {
  console.log(result.data.name);
} else {
  console.error(result.error.issues);
}
```

## When to use it

Use it wherever data enters your program: form values, API responses, environment variables and files. TypeScript checks your own code but knows nothing about data that arrives later.
