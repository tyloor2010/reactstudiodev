---
title: NetworkX
summary: Graphs in Python, with algorithms for paths, centrality, communities and flow.
category: data-and-analytics
subcategory: graph-analysis
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: BSD-3-Clause
version: "3.7"
released: 2026-09-21
verified: 2026-12-31
supportedVersions: Python !=3.14.1,>=3.12
repositoryUrl: https://github.com/networkx/networkx
websiteUrl: https://networkx.org/
documentationUrl: https://networkx.org/documentation/stable/
purpose: NetworkX stores nodes and edges with any attributes and offers a large set of standard graph algorithms.
solves:
  - Shortest routes through a network
  - Finding the most connected parts of a system
  - Checking dependencies for cycles
useCases:
  - Transport and supply networks
  - Social network analysis
  - Ordering tasks by dependency
languages:
  - python
tags:
  - graphs
  - algorithms
  - networks
packages:
  - manager: pip
    name: networkx
installation:
  - label: pip
    command: python -m pip install networkx
  - label: uv
    command: uv add networkx
---

## How it works

Any hashable value can be a node. Choose `Graph` for links without direction and `DiGraph` for links with one. The code is mostly Python, which keeps it easy to read but slow for graphs with many millions of edges.

## Example

```python
import networkx as nx

roads = nx.Graph()
roads.add_weighted_edges_from(
    [
        ("Cairo", "Tanta", 94),
        ("Tanta", "Alexandria", 125),
        ("Cairo", "Suez", 134),
        ("Suez", "Ismailia", 88),
        ("Cairo", "Ismailia", 120),
    ],
    weight="km",
)

route = nx.shortest_path(roads, "Alexandria", "Ismailia", weight="km")
length = nx.shortest_path_length(roads, "Alexandria", "Ismailia", weight="km")
print(" → ".join(route), f"({length} km)")

steps = nx.DiGraph([("install", "test"), ("install", "lint"), ("test", "deploy"), ("lint", "deploy")])
print(list(nx.topological_sort(steps)))
```
