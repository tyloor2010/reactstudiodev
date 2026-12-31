---
title: Celery
summary: Runs Python functions in background workers, now, later or on a schedule.
category: python-development
subcategory: automation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: 5.7.0
released: 2026-11-05
verified: 2026-12-31
supportedVersions: Python >=3.10
repositoryUrl: https://github.com/celery/celery
websiteUrl: https://docs.celeryq.dev/
documentationUrl: https://docs.celeryq.dev/en/stable/
purpose: Celery sends tasks through a message broker such as RabbitMQ or Redis to worker processes, which can run on other machines.
solves:
  - Web requests that wait for slow work
  - Spreading work over several machines
  - Repeating a task after a temporary failure
useCases:
  - Email and report generation
  - Processing uploads
  - Periodic jobs
languages:
  - python
technologies:
  - redis
  - django
tags:
  - queue
  - jobs
  - scheduling
packages:
  - manager: pip
    name: celery
installation:
  - label: pip
    command: python -m pip install celery
  - label: uv
    command: uv add celery
dependencies:
  - billiard
  - kombu
  - vine
  - click
  - click-didyoumean
  - click-repl
  - click-plugins
  - python-dateutil
  - tzlocal
related:
  - libraries/bullmq
  - libraries/django
---

## How it works

Calling `delay` or `apply_async` puts a task in the queue and returns at once. Pass simple values such as an ID, not whole objects, since they travel as JSON. A task can run twice, so make it safe to repeat. The separate `beat` process sends scheduled tasks; run only one of it.

## Example

Save it as `tasks.py` and start a worker with `celery -A tasks worker`.

```python
from celery import Celery
from celery.schedules import crontab

app = Celery("tasks", broker="redis://localhost:6379/0", backend="redis://localhost:6379/1")
app.conf.timezone = "Africa/Cairo"
app.conf.beat_schedule = {
    "nightly-cleanup": {"task": "tasks.remove_old_files", "schedule": crontab(hour=3, minute=0)},
}


@app.task(
    autoretry_for=(ConnectionError,),
    retry_backoff=True,
    retry_kwargs={"max_retries": 5},
    acks_late=True,
)
def send_invoice(order_id: int) -> str:
    print(f"Sending the invoice for order {order_id}")
    return f"invoice-{order_id}"


@app.task
def remove_old_files() -> None:
    print("Removing files older than 30 days")


if __name__ == "__main__":
    send_invoice.delay(1042)
```
