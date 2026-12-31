---
title: Process and thread
summary: A process is a running program with its own memory, and threads are the lines of work inside it that share that memory.
category: operating-systems
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: intermediate
languages: [python]
tags: [concurrency, performance]
related: [knowledge/container]
references:
  - { label: "Python: threading", url: "https://docs.python.org/3/library/threading.html" }
---
## Explanation

The operating system keeps processes apart, so one that crashes does not normally damage another. Threads in one process share memory. They can exchange data quickly, and they can also interfere with each other.

## Example

A **race condition** appears when two threads change the same value at once. A lock lets one through at a time.

```python
from threading import Lock, Thread

total = 0
lock = Lock()


def add_many():
    global total
    for _ in range(100_000):
        with lock:
            total += 1


threads = [Thread(target=add_many) for _ in range(4)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

print(total)  # 400000
```

## Choosing between them

Use processes for isolation, and threads for tasks that share data or mostly wait for the network or the disk.
