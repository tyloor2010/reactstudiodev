---
title: Database index
summary: An extra, sorted structure that lets a database find rows without reading the whole table.
category: database-engineering
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [sql]
technologies: [postgresql]
tags: [relational-database, sql, performance]
related: [projects/postgresql, snippets/keyset-pagination, snippets/binary-search]
references:
  - { label: "PostgreSQL: indexes", url: "https://www.postgresql.org/docs/current/indexes.html" }
  - { label: "Use The Index, Luke", url: "https://use-the-index-luke.com" }
---
## Explanation

Without an index, the database reads every row to find the ones you asked for. The most common kind of index keeps chosen columns in order with a pointer to each row, much like the index at the back of a book.

## Example

```sql
CREATE INDEX orders_customer_created
  ON orders (customer_id, created_at DESC);

EXPLAIN ANALYZE
SELECT id, total
FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 20;
```

`EXPLAIN ANALYZE` shows whether the query used the index and how long each step took.

## Trade-offs

Every index takes space and has to be kept up to date on writes. Add one for a query you actually run, and check that it helps.
