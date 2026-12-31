---
title: Cross-site scripting (XSS)
summary: An attack that makes a trusted website run someone else's script in a visitor's browser.
category: cybersecurity
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [javascript]
technologies: [react]
tags: [security, http]
related: [libraries/helmet, tools/zap]
references:
  - { label: "OWASP: cross site scripting prevention", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" }
---
## Explanation

The attack works when a site places text from a user into a page as if it were code. The script then runs with the visitor's access, and can read the page or act in their name.

## Example

```javascript
const comment = "<img src=x onerror=alert(1)>";

element.innerHTML = comment; // runs the attacker's code
element.textContent = comment; // shows it as harmless text
```

## Prevention

- Let your framework insert text. React escapes values in JSX by default.
- Avoid `innerHTML` and `dangerouslySetInnerHTML`. When you must show HTML from a user, clean it with a maintained sanitizer.
- Add a Content Security Policy as a second line of defense.
