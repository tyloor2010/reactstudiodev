---
title: Pillow
summary: Opens, edits and saves images in Python in many formats.
category: python-development
subcategory: image-processing
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT-CMU
version: 13.0.0
released: 2026-10-16
verified: 2026-12-31
supportedVersions: Python >=3.11
repositoryUrl: https://github.com/python-pillow/Pillow
websiteUrl: https://python-pillow.org
documentationUrl: https://pillow.readthedocs.io/en/stable/
purpose: Pillow continues the original Python Imaging Library. It covers resizing, cropping, color changes, drawing text and converting between formats.
solves:
  - Converting images in bulk
  - Adding a watermark or caption
  - Reading image size and metadata
useCases:
  - Thumbnails for a website
  - Preparing pictures for machine learning
  - Generated share images
languages:
  - python
tags:
  - images
  - processing
packages:
  - manager: pip
    name: pillow
installation:
  - label: pip
    command: python -m pip install pillow
  - label: uv
    command: uv add pillow
related:
  - libraries/sharp
  - libraries/numpy
---

## How it works

Opening a file reads only its header; pixels load when needed, so use `with` to close the file. Phone photos store their rotation separately, and `exif_transpose` applies it. Very large images raise a warning that protects against files made to exhaust memory; keep that protection for uploads.

## Example

```python
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps


def make_card(source: Path, target: Path, caption: str) -> None:
    with Image.open(source) as image:
        card = ImageOps.exif_transpose(image).convert("RGB")
        card = ImageOps.fit(card, (1200, 630), method=Image.Resampling.LANCZOS)

    shade = Image.new("RGBA", card.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(shade)
    draw.rectangle((0, 510, 1200, 630), fill=(0, 0, 0, 150))
    draw.text((40, 545), caption, fill="white", font_size=40)

    result = Image.alpha_composite(card.convert("RGBA"), shade).convert("RGB")
    result.save(target, quality=82, optimize=True)


if __name__ == "__main__":
    Image.new("RGB", (1600, 1200), "seagreen").save("photo.png")
    make_card(Path("photo.png"), Path("card.jpg"), "Spring in the Delta")
```
