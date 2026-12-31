---
title: Domain Name System (DNS)
summary: The internet's directory, which turns a name such as example.com into the address of a server.
category: networking
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [bash]
tags: [networking, hosting]
related: [tools/github-pages]
references:
  - { label: "MDN: what is a domain name?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name" }
---
## Explanation

Your computer asks a **resolver** for a name. The resolver finds the server responsible for that domain and gets the answer. It then keeps the answer for a while so the next request is faster.

## Common records

- **A** and **AAAA** point a name to an IPv4 or IPv6 address.
- **CNAME** makes a name an alias of another name.
- **MX** says where mail for the domain goes.
- **TXT** holds text, often used to prove that you own the domain.

## Example

```bash
dig +short example.com A
```

## Why changes take time

Each record has a time to live. Resolvers may keep the old answer until it runs out, so lower that value before you plan to move a site.
