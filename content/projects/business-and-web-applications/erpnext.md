---
title: ERPNext
summary: Accounting, stock, sales, purchasing and manufacturing in one business system.
category: business-and-web-applications
subcategory: erp-and-inventory
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: GPL-3.0
version: 16.64.2
released: 2026-12-30
verified: 2026-12-31
repositoryUrl: https://github.com/frappe/erpnext
websiteUrl: https://frappe.io/erpnext
documentationUrl: https://docs.frappe.io/erpnext
purpose: ERPNext joins the records of a business, so a sale updates stock and accounts without entering it again. Forms and processes can be changed without programming.
useCases:
  - Small and medium trading companies
  - Workshops and manufacturers
  - Replacing separate spreadsheets for stock and accounts
features:
  - Accounting and invoices
  - Stock across several warehouses
  - Purchasing and sales
  - Manufacturing and projects
architecture: ERPNext is an app on the Frappe framework, where most screens are generated from descriptions of the data. MariaDB stores the records, Redis handles cache and queues, and workers run background jobs.
requirements:
  - Docker with Docker Compose
  - Roughly 4 GB of memory for a comfortable trial
  - Someone who knows your accounting rules for the real setup
databases:
  - MariaDB
  - PostgreSQL
dockerImage: frappe/erpnext
languages:
  - python
  - javascript
technologies:
  - docker
  - redis
  - mysql
tags:
  - erp
  - accounting
  - inventory
  - business
platforms:
  - Web
---

## Try it

This demo is for trying it out, not for real data.

```bash
git clone https://github.com/frappe/frappe_docker
cd frappe_docker
docker compose -f pwd.yml up -d
```

Wait a few minutes for the site to be created, then open `http://localhost:8080` and sign in as `Administrator` with the password `admin`.

## For real use

The same repository documents production setups with your own domain, passwords and backups.
