---
title: Declarative UI
summary: Describing what the interface should look like for the current data, and letting the framework work out the changes.
category: frontend-development
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [typescript, javascript]
technologies: [react, react-native]
tags: [user-interface, state]
related: [libraries/tanstack-query, libraries/react-native, snippets/use-debounced-value]
references:
  - { label: "React: reacting to input with state", url: "https://react.dev/learn/reacting-to-input-with-state" }
---
## Explanation

Imperative code lists the steps: find this element, change its text, hide that button. Declarative code states the result for a given state, and the framework updates the screen to match.

## Example

```tsx
function Cart({ items }: { items: string[] }) {
  if (items.length === 0) return <p>Your cart is empty.</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
```

Nothing here removes the "empty" message when an item is added. The message is no longer part of the result, so it goes away.

## Why it helps

The screen depends only on the data. That gives you one place to look when something appears wrong.
