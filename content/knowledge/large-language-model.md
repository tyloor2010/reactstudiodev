---
title: Large language model
summary: A neural network trained on a large amount of text to predict what comes next, used to write, summarize and code.
category: artificial-intelligence
publication: published
created: 2026-12-31
updated: 2026-12-31
difficulty: beginner
languages: [python]
tags: [ai, language-models]
related: [projects/ollama, tools/aider]
references:
  - { label: "Attention Is All You Need (paper)", url: "https://arxiv.org/abs/1706.03762" }
---
## Explanation

The model reads text as **tokens**, which are words or pieces of words. It assigns a probability to each possible next token, one is chosen, and the process repeats. Many current models use the transformer design, which weighs how each token relates to the others.

## Terms you will meet

- **Prompt:** the text you give the model.
- **Context window:** how many tokens it can consider at once.
- **Temperature:** how much variety is allowed when choosing a token.

## Limits

A model produces likely text, which is not always true. Check facts, names, links and code before you rely on them.
