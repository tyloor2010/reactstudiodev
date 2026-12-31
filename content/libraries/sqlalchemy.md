---
title: SQLAlchemy
summary: A Python toolkit for relational databases, with a SQL builder and an object-relational mapper.
category: databases
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "2.1.10"
supportedVersions: Python 3.11 and later
repositoryUrl: https://github.com/sqlalchemy/sqlalchemy
websiteUrl: https://www.sqlalchemy.org
documentationUrl: https://docs.sqlalchemy.org
languages: [python, sql]
technologies: [postgresql]
tags: [relational-database, sql, orm]
packages: [{ manager: pip, name: SQLAlchemy }]
installation: [{ label: pip, command: python -m pip install SQLAlchemy }]
dependencies: [typing-extensions]
platforms: [Python]
related: [knowledge/database-index]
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
