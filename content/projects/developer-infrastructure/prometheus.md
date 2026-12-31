---
title: Prometheus
summary: Collects numbers from your systems over time, answers questions about them and raises alerts.
category: developer-infrastructure
subcategory: observability
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: Apache-2.0
version: 3.17.0
released: 2026-12-11
verified: 2026-12-31
repositoryUrl: https://github.com/prometheus/prometheus
websiteUrl: https://prometheus.io
documentationUrl: https://prometheus.io/docs/introduction/overview/
purpose: Prometheus reads metrics from programs at regular intervals and stores them as time series. Its query language turns them into rates, percentiles and alerts.
useCases:
  - Watching servers and Kubernetes clusters
  - Alerts on error rates and slow responses
  - Data for Grafana dashboards
features:
  - Time series with labels
  - PromQL query language
  - Automatic discovery of targets
  - Alert rules
architecture: The server fetches metrics over HTTP from each target and stores them on local disk. Exporters translate for systems without metrics of their own, and Alertmanager groups and sends alerts.
requirements:
  - Docker, or the program for your system
  - Local disk space, which depends on the number of series and how long you keep them
dockerImage: prom/prometheus
languages:
  - go
  - typescript
technologies:
  - docker
  - kubernetes
tags:
  - monitoring
  - metrics
  - alerting
platforms:
  - Linux
  - macOS
  - Windows
related:
  - tools/grafana
---

## Run it

Save this as `prometheus.yml`. Prometheus watches itself.

```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ["localhost:9090"]
```

```bash
docker run -d --name prometheus \
  -p 127.0.0.1:9090:9090 \
  -v "$(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml" \
  -v prometheus-data:/prometheus \
  prom/prometheus
```

Open `http://localhost:9090` and try `rate(prometheus_http_requests_total[5m])`.

## Good to know

Every combination of labels is a separate series. Never use a user ID or full address as a label, or memory use grows without limit.
