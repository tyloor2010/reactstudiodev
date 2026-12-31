---
title: Responsive design
summary: Building pages that adapt to the space they are given, from a phone to a wide screen.
category: frontend-development
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [css]
tags: [styling, user-interface]
related: [libraries/tailwind-css, snippets/fluid-type-scale]
references:
  - { label: "MDN: responsive web design", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design" }
---
## Explanation

A responsive page uses one set of HTML and lets CSS decide the layout. Flexible grids and images do most of the work, and media queries handle the points where the layout has to change.

## Example

```css
.cards {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
```

The grid fits as many columns as there is room for, and drops to one on a phone, with no media query.

## Good habits

- Start with the narrow layout and add columns as space allows.
- Test with real content, long words included.
- Make touch targets large enough to press comfortably.
