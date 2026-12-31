---
title: SQLAlchemy
summary: A SQL toolkit for Python with a query language and an optional object mapper.
category: database-engineering
subcategory: orms
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.1.10
released: 2026-12-04
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/sqlalchemy/sqlalchemy
websiteUrl: https://www.sqlalchemy.org
documentationUrl: https://docs.sqlalchemy.org
purpose: SQLAlchemy writes SQL from Python expressions and maps rows to classes. Both layers can be used separately, and the same code runs on several databases.
solves:
  - Building SQL from strings
  - Moving between database systems
  - Keeping objects and rows in step
useCases:
  - Web apps with a relational database
  - Reports built from reusable queries
languages:
  - python
technologies:
  - postgresql
  - mysql
  - sqlite
tags:
  - orm
  - sql
  - database
packages:
  - manager: pip
    name: sqlalchemy
installation:
  - label: pip
    command: python -m pip install sqlalchemy
  - label: uv
    command: uv add sqlalchemy
dependencies:
  - typing-extensions
related:
  - knowledge/database-index
  - libraries/alembic
  - libraries/psycopg
---

## Usage

```python
from sqlalchemy import create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class Book(Base):
    __tablename__ = "books"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str]


engine = create_engine("sqlite:///:memory:")
Base.metadata.create_all(engine)

with Session(engine) as session:
    session.add(Book(title="A first book"))
    session.commit()
    print(session.scalars(select(Book.title)).all())
```

The example uses an in-memory SQLite database, so it runs without a server. Change the address in `create_engine` to connect to PostgreSQL or another database.
