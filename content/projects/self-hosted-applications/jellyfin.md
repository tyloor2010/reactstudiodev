---
title: Jellyfin
summary: A media server that streams your own films, series and music to any device.
category: self-hosted-applications
subcategory: media-servers
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: GPL-2.0
version: "12.4"
released: 2026-10-26
verified: 2026-12-31
repositoryUrl: https://github.com/jellyfin/jellyfin
websiteUrl: https://jellyfin.org
documentationUrl: https://jellyfin.org/docs/
purpose: Jellyfin organizes media files on your server, adds covers and descriptions, and streams them to browsers, phones and televisions. No feature needs payment or an outside account.
useCases:
  - A home media library
  - Watching recordings on any screen
  - Music and audiobooks
features:
  - Separate profiles for each person
  - Conversion for devices that can't play a file
  - Subtitles
  - Live television with a tuner
architecture: A .NET server holds the library and offers an API, and separate apps connect to it. FFmpeg converts video while it plays when a device needs another format.
requirements:
  - Docker, or a package for Windows, macOS or Linux
  - Enough disk space for your media
  - A GPU with video support if several people need conversion
databases:
  - SQLite
dockerImage: jellyfin/jellyfin
languages:
  - csharp
technologies:
  - docker
  - sqlite
tags:
  - self-hosted
  - media
  - streaming
platforms:
  - Windows
  - macOS
  - Linux
  - Web
  - Android
  - iOS
---

## Run it

Replace the media path with your own folder.

```bash
docker run -d \
  --name jellyfin \
  -p 8096:8096/tcp \
  -p 7359:7359/udp \
  --volume jellyfin-config:/config \
  --volume jellyfin-cache:/cache \
  --mount type=bind,source=/path/to/media,target=/media \
  --restart=unless-stopped \
  jellyfin/jellyfin
```

Open `http://localhost:8096` and follow the setup, adding `/media` as a library. Files named in the way the documentation describes are recognized most reliably.
