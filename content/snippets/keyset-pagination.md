---
title: Keyset pagination
summary: Loads the next page of rows by continuing from the last one seen, which stays fast on large tables.
category: databases
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: intermediate
filename: keyset-pagination.sql
languages: [sql]
technologies: [postgresql]
tags: [sql, performance, relational-database]
related: [knowledge/database-index, projects/postgresql]
references:
  - { label: "Use The Index, Luke: no offset", url: "https://use-the-index-luke.com/no-offset" }
---
```sql
CREATE INDEX articles_created_id ON articles (created_at DESC, id DESC);

-- First page
SELECT id, title, created_at
FROM articles
ORDER BY created_at DESC, id DESC
LIMIT 20;

-- Next page: pass created_at and id from the last row of the previous page
SELECT id, title, created_at
FROM articles
WHERE (created_at, id) < (:last_created_at, :last_id)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

## How it works

`OFFSET 10000` makes the database read ten thousand rows and throw them away. Here the index leads directly to the row after the last one, so page 500 costs about as much as page 1.

The `id` breaks ties between rows created at the same moment. Without it, some rows could be skipped or repeated.

## Trade-off

Visitors can go to the next page but cannot jump to page 37. That suits feeds and "Load more" buttons.
