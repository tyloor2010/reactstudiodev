---
title: WordPress
summary: A content management system for websites of every kind, extended with themes and plugins.
category: business-and-web-applications
subcategory: content-management
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: GPL-2.0
verified: 2026-12-31
repositoryUrl: https://github.com/WordPress/WordPress
websiteUrl: https://wordpress.org
documentationUrl: https://wordpress.org/documentation/
purpose: WordPress lets people without programming skills write and arrange pages. Themes decide the look, and plugins add features such as shops and forms.
useCases:
  - Business websites and blogs
  - Online shops with WooCommerce
  - Editing content for a separate front end
features:
  - Block editor
  - Themes and plugins
  - Users with different roles
  - REST API
architecture: PHP builds each page from a theme and content in MySQL or MariaDB. Hooks let plugins change nearly every step.
requirements:
  - PHP 7.4 or later, with a newer version recommended
  - MySQL 8 or MariaDB 10.6 or later recommended
  - HTTPS
databases:
  - MySQL
  - MariaDB
dockerImage: wordpress
languages:
  - php
  - javascript
technologies:
  - mysql
  - docker
  - react
tags:
  - website
  - blog
  - publishing
  - cms
platforms:
  - Web
---

## Run it

Save this as `compose.yml` and change both passwords.

```yaml
services:
  wordpress:
    image: wordpress
    restart: always
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_USER: wordpress
      WORDPRESS_DB_PASSWORD: change-me
      WORDPRESS_DB_NAME: wordpress
    volumes:
      - wordpress:/var/www/html
    depends_on:
      - db

  db:
    image: mysql:8.4
    restart: always
    environment:
      MYSQL_DATABASE: wordpress
      MYSQL_USER: wordpress
      MYSQL_PASSWORD: change-me
      MYSQL_RANDOM_ROOT_PASSWORD: "1"
    volumes:
      - db:/var/lib/mysql

volumes:
  wordpress:
  db:
```

```bash
docker compose up -d
```

Open `http://localhost:8080` and follow the setup.

## Good to know

Keep WordPress, themes and plugins up to date, and install only plugins you need. Development happens in a separate repository; this one is a mirror.
