---
title: Commander.js
summary: Builds command-line programs in Node.js, with options, subcommands and generated help text.
category: node-js
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
version: "15.1.0"
supportedVersions: Node.js 22.12 and later
repositoryUrl: https://github.com/tj/commander.js
documentationUrl: https://github.com/tj/commander.js#readme
languages: [javascript, typescript]
technologies: [nodejs]
tags: [command-line, developer-experience]
packages: [{ manager: npm, name: commander }]
installation: [{ label: npm, command: npm install commander }]
platforms: [Node.js]
related: [tools/fzf, snippets/safe-bash-script]
---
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
