---
title: Typer
summary: Builds command-line programs from Python functions and their type hints.
category: python-development
subcategory: cli-development
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 0.35.0
released: 2026-12-31
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/fastapi/typer
documentationUrl: https://typer.tiangolo.com
purpose: Typer reads a function's parameters to create arguments, options, checks and help text. It also offers shell completion.
solves:
  - Repeating every option in argparse code
  - Checking types and paths by hand
useCases:
  - Tools for a team
  - Scripts with several commands
languages:
  - python
tags:
  - cli
  - terminal
  - types
packages:
  - manager: pip
    name: typer
installation:
  - label: pip
    command: python -m pip install typer
  - label: uv
    command: uv add typer
dependencies:
  - pydantic
  - shellingham
  - rich
  - annotated-doc
related:
  - libraries/rich
  - libraries/commander
---

## How it works

A parameter without a default becomes a required argument, and one with a default becomes an option. A `bool` creates a pair such as `--dry-run` and `--no-dry-run`. `Annotated` adds help text and rules. Raise `typer.Exit` with a code to tell the shell that something failed.

## Example

Try `python rename.py photos trip --dry-run`.

```python
from pathlib import Path
from typing import Annotated

import typer


def rename(
    folder: Annotated[Path, typer.Argument(exists=True, file_okay=False, help="Folder of images")],
    prefix: Annotated[str, typer.Argument(help="Start of every new name")],
    dry_run: Annotated[bool, typer.Option(help="Show the names without changing them")] = False,
) -> None:
    """Rename the images in a folder to prefix-001, prefix-002 and so on."""
    images = sorted(path for path in folder.iterdir() if path.suffix.lower() in {".jpg", ".png"})
    if not images:
        typer.secho("There are no images in this folder", fg=typer.colors.RED, err=True)
        raise typer.Exit(code=1)
    for number, image in enumerate(images, start=1):
        target = image.with_name(f"{prefix}-{number:03}{image.suffix.lower()}")
        typer.echo(f"{image.name} -> {target.name}")
        if not dry_run and not target.exists():
            image.rename(target)


if __name__ == "__main__":
    typer.run(rename)
```
