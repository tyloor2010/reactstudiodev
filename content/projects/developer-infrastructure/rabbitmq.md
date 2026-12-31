---
title: RabbitMQ
summary: Passes messages between programs through queues, so they don't have to run at the same time.
category: developer-infrastructure
subcategory: message-brokers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MPL-2.0
version: 4.4.2
released: 2026-12-14
verified: 2026-12-31
repositoryUrl: https://github.com/rabbitmq/rabbitmq-server
websiteUrl: https://www.rabbitmq.com
documentationUrl: https://www.rabbitmq.com/docs
purpose: RabbitMQ receives messages, decides which queues they belong to and holds them until a consumer confirms they were handled.
useCases:
  - Background jobs
  - Connecting services written in different languages
  - Collecting messages from devices over MQTT
features:
  - Flexible routing
  - Confirmed delivery
  - Replicated queues and streams
  - AMQP, MQTT and STOMP
  - Management page
architecture: Producers send to an exchange, which routes copies to queues by rules. The server is written in Erlang, and several nodes can form a cluster that keeps copies of a queue.
requirements:
  - Docker, or a supported version of Erlang
  - Free memory and disk space, since it pauses producers when either runs low
dockerImage: rabbitmq
languages:
  - erlang
technologies:
  - docker
  - mqtt
tags:
  - messaging
  - queue
  - infrastructure
installation:
  - label: Docker
    command: docker run -d --name rabbitmq -p 127.0.0.1:5672:5672 -p 127.0.0.1:15672:15672 -v rabbitmq-data:/var/lib/rabbitmq --hostname rabbit rabbitmq:4-management
platforms:
  - Linux
  - macOS
  - Windows
---

## Run it

The command above starts the server with its management page. Open `http://localhost:15672` and sign in with `guest` and `guest`, an account that only works from the same machine. Programs connect to port 5672.

## First message

```python
# python -m pip install pika
import pika

connection = pika.BlockingConnection(pika.ConnectionParameters("localhost"))
channel = connection.channel()
channel.queue_declare(queue="reports", durable=True)
channel.basic_publish(
    exchange="",
    routing_key="reports",
    body=b"monthly-report",
    properties=pika.BasicProperties(delivery_mode=pika.DeliveryMode.Persistent),
)
connection.close()
```
