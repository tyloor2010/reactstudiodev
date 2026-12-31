---
title: Alembic
summary: Records changes to a database structure as Python files, for projects that use SQLAlchemy.
category: database-engineering
subcategory: migration-tools
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 1.20.1
released: 2026-10-22
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/sqlalchemy/alembic
websiteUrl: https://alembic.sqlalchemy.org
documentationUrl: https://alembic.sqlalchemy.org/en/latest/
purpose: Alembic keeps an ordered history of database changes. Each step can be applied or undone, and it can suggest changes by comparing your models with the database.
solves:
  - Databases that differ between machines
  - Changing a table without losing data
useCases:
  - Deploying database changes with the code
  - Reviewing changes before they run
languages:
  - python
technologies:
  - postgresql
  - mysql
  - sqlite
tags:
  - migrations
  - database
  - sql
packages:
  - manager: pip
    name: alembic
installation:
  - label: pip
    command: python -m pip install alembic
  - label: uv
    command: uv add alembic
dependencies:
  - SQLAlchemy
  - Mako
  - typing-extensions
related:
  - libraries/sqlalchemy
---

## How it works

`alembic init` creates the setup, `alembic revision --autogenerate -m "message"` drafts a step, and `alembic upgrade head` applies everything new. Read every generated file: a renamed column looks like one removed and one added. On SQLite, use batch mode for changes it can't make directly.

## Example

A migration that adds a required column to a table that already has rows.

```python
import sqlalchemy as sa
from alembic import op

revision = "b2f1c4d8e901"
down_revision = "a1c3e5f7a902"


def upgrade() -> None:
    op.add_column("orders", sa.Column("status", sa.String(20), nullable=True))
    orders = sa.table("orders", sa.column("status", sa.String), sa.column("paid_at", sa.DateTime))
    op.execute(
        orders.update().values(
            status=sa.case((orders.c.paid_at.is_not(None), "paid"), else_="open")
        )
    )
    op.alter_column("orders", "status", existing_type=sa.String(20), nullable=False)
    op.create_index("ix_orders_status", "orders", ["status"])


def downgrade() -> None:
    op.drop_index("ix_orders_status", table_name="orders")
    op.drop_column("orders", "status")
```
