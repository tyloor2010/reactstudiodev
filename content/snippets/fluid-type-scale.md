---
title: Fluid type scale
summary: Text sizes that grow smoothly with the screen, without a list of breakpoints.
category: styling
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: beginner
filename: fluid-type.css
languages: [css]
tags: [styling, design-systems]
related: [libraries/tailwind-css, knowledge/responsive-design]
references:
  - { label: "MDN: clamp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp" }
---
```css
:root {
  --text-body: clamp(1rem, 0.93rem + 0.35vw, 1.25rem);
  --text-title: clamp(1.75rem, 1.4rem + 1.7vw, 3rem);
  --text-display: clamp(2.5rem, 1.7rem + 4vw, 5rem);
}

body {
  font-size: var(--text-body);
  line-height: 1.6;
}

h1 {
  font-size: var(--text-display);
  line-height: 1;
  text-wrap: balance;
}

h2 {
  font-size: var(--text-title);
  line-height: 1.1;
  text-wrap: balance;
}
```

## How it works

`clamp()` takes a minimum, a preferred size and a maximum. The preferred size mixes `rem` and `vw`. The `vw` part follows the width of the screen, and the `rem` part keeps the text responsive to the reader's own font size.
