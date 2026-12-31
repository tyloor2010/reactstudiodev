---
title: Apache Airflow
summary: Schedules and watches multi-step jobs written in Python.
category: developer-infrastructure
subcategory: workflow-automation
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 3.4.1
released: 2026-12-14
verified: 2026-12-31
repositoryUrl: https://github.com/apache/airflow
websiteUrl: https://airflow.apache.org
documentationUrl: https://airflow.apache.org/docs/apache-airflow/stable/
purpose: Airflow runs workflows whose steps depend on each other. Each workflow is a Python file, and the web interface shows every run, its logs and what failed.
useCases:
  - Nightly data loads
  - Training and refreshing models
  - Reports built from several sources
features:
  - Workflows as Python code
  - Retries and alerts
  - Running again for past dates
  - Connectors for many services
architecture: A scheduler decides what should run and workers do the work. An API server provides the web interface, a separate process reads workflow files, and a database records every state.
requirements:
  - Docker with Docker Compose v2.14 or later
  - At least 4 GB of memory for Docker, 8 GB recommended
databases:
  - PostgreSQL
  - MySQL
  - SQLite
dockerImage: apache/airflow
languages:
  - python
  - typescript
technologies:
  - docker
  - postgresql
  - redis
  - kubernetes
tags:
  - workflow
  - scheduling
  - data-pipelines
platforms:
  - Linux
  - macOS
---

## Run it

The project describes this setup as suitable for learning, not for production.

```bash
mkdir airflow && cd airflow
curl -LfO 'https://airflow.apache.org/docs/apache-airflow/3.4.1/docker-compose.yaml'
mkdir -p ./dags ./logs ./plugins ./config
echo -e "AIRFLOW_UID=$(id -u)" > .env
docker compose up airflow-init
docker compose up
```

Open `http://localhost:8080` and sign in with `airflow` and `airflow`.

## First workflow

Save this as `dags/prices.py`.

```python
from datetime import datetime

from airflow.sdk import dag, task


@dag(schedule="@daily", start_date=datetime(2026, 1, 1), catchup=False)
def prices():
    @task(retries=3)
    def download() -> list[float]:
        return [12.5, 9.0, 14.25]

    @task
    def average(values: list[float]) -> None:
        print(sum(values) / len(values))

    average(download())


prices()
```
