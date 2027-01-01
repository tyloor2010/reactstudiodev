# ReactStudio

A free, open-source library of projects, packages, tools, concepts and code for developers.

The website is made of plain files. It has no server, database or sign-in, and everything it shows is stored in this repository.

- **Add or change content:** read [content/README.md](content/README.md).
- **License:** [MIT](LICENSE). The projects, packages and tools described here belong to their authors and keep their own licenses.

## Publish on GitHub Pages

You do this once.

1. Make the repository public in **Settings → General → Change visibility**. GitHub Pages is free for public repositories, and private ones need a paid plan.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open **Actions → Publish website** and choose **Run workflow**.

After that, every change on the `main` branch is checked, built and published automatically.

### Use your own domain

1. In **Settings → Pages → Custom domain**, enter the domain and save.
2. At your domain provider, add the DNS records that [GitHub's guide](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site) lists for it.
3. Run **Publish website** once more, so the pages are built for the new address.
4. Turn on **Enforce HTTPS** when GitHub offers it.

## Data for other apps

The site publishes the content as JSON, for example for a future Android app:

- [The index](https://tyloor2010.github.io/reactstudiodev/data/v1/index.json) lists every resource, with categories and other terms.
- `https://tyloor2010.github.io/reactstudiodev/data/v1/<section>/<name>.json` holds one resource in full, with its text in Markdown.

## Work on the code

You need [Bun](https://bun.sh) and Node.js 24.

```sh
bun install
bun run dev          # open the site while you work
bun run test         # check the content and the search rules
bun run build:pages  # build the published files into dist/client
```

| Folder           | What it holds                                                 |
| ---------------- | ------------------------------------------------------------- |
| `content`        | The library itself                                            |
| `tools/content`  | Reads, checks and converts the content when the site is built |
| `src/routes`     | The pages                                                     |
| `src/components` | The parts pages are made of                                   |
| `src/lib`        | Search and filters                                            |

Built with React, TypeScript, Vite, TanStack Router and Tailwind CSS.
