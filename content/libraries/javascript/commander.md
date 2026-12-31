---
title: Commander.js
summary: Defines the commands, options and help text of a Node.js command-line program.
category: systems-and-engineering
subcategory: cli-development
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 15.1.0
released: 2026-11-07
verified: 2026-12-31
supportedVersions: Node.js >=22.12.0
repositoryUrl: https://github.com/tj/commander.js
documentationUrl: https://github.com/tj/commander.js#readme
purpose: Commander reads command-line arguments into typed options, runs the matching command and writes the help screen from your descriptions.
solves:
  - Parsing process.argv by hand
  - Help text that no longer matches the options
useCases:
  - Project scripts with several commands
  - Published command-line tools
languages:
  - typescript
  - javascript
technologies:
  - nodejs
tags:
  - cli
  - terminal
packages:
  - manager: npm
    name: commander
installation:
  - label: npm
    command: npm install commander
  - label: pnpm
    command: pnpm add commander
  - label: Yarn
    command: yarn add commander
  - label: Bun
    command: bun add commander
platforms:
  - Node.js
related:
  - tools/fzf
  - snippets/safe-bash-script
---

## How it works

A program has options, arguments and subcommands, each with its own action. Options declared with angle brackets need a value, and square brackets make it optional. Commander exits with an error message when someone enters an unknown option or leaves out a required value.

## Usage

```javascript
import { Command } from "commander";

const program = new Command();

program
  .name("greet")
  .description("Greets someone by name")
  .argument("<name>", "who to greet")
  .option("-l, --loud", "use capital letters")
  .action((name, options) => {
    const message = `Hello, ${name}!`;
    console.log(options.loud ? message.toUpperCase() : message);
  });

program.parse();
```

Running the program with `--help` prints the description, the argument and the option.
