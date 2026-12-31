---
title: Type system
summary: A set of rules that gives every value a type and rejects operations that make no sense for it.
category: programming-fundamentals
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [typescript, python]
tags: [types, validation]
related: [libraries/zod]
references:
  - { label: TypeScript handbook, url: "https://www.typescriptlang.org/docs/handbook/intro.html" }
  - { label: Python typing documentation, url: "https://docs.python.org/3/library/typing.html" }
---
## Explanation

A type says what a value is and what you can do with it. Numbers can be multiplied, and text can be split into words. A type system catches a mix-up between them.

- **Static** typing checks the code before it runs, as in TypeScript, Go and Java.
- **Dynamic** typing checks each operation while the program runs, as in Python and JavaScript.

## Example

```typescript
function area(width: number, height: number): number {
  return width * height;
}

area(3, 4); // 12
area("3", 4); // rejected before the program runs
```

## Limits

Static types describe the code, and TypeScript removes them when it compiles. Data that arrives while the program runs, such as an API response, still has to be checked.
