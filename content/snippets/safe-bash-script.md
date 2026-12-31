---
title: Safe Bash script template
summary: A starting point that stops at the first error, checks its arguments and removes its temporary files.
category: shell-scripts
publication: published
created: 2026-12-31
updated: 2026-12-31
license: MIT
difficulty: intermediate
filename: template.sh
languages: [bash]
tags: [command-line, reliability, automation]
related: [libraries/commander, tools/fzf]
references:
  - { label: ShellCheck, url: "https://www.shellcheck.net" }
---
```bash
#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $(basename "$0") <directory>" >&2
  exit 64
fi

directory=$1
if [[ ! -d $directory ]]; then
  echo "Not a directory: $directory" >&2
  exit 66
fi

workdir=$(mktemp -d)
trap 'rm -rf "$workdir"' EXIT

find "$directory" -type f -print0 > "$workdir/files"
echo "Files found: $(tr -cd '\0' < "$workdir/files" | wc -c | tr -d ' ')"
```

## How it works

- `set -e` stops the script when a command fails, `-u` rejects unset variables, and `pipefail` notices failures inside a pipeline.
- `trap … EXIT` cleans up whether the script succeeds or fails.
- The file list uses null characters between names, so spaces and line breaks in names cause no trouble.
