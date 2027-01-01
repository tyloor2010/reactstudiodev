# ReactStudio

A source-backed catalogue of open-source projects, packages, developer tools, engineering concepts and code snippets. Entries are stored in this repository and built into static pages and JSON.

[Open the library](https://tyloor2010.github.io/reactstudiodev/)

![React 19.2](https://img.shields.io/badge/React-19.2-149eca?style=flat-square&logo=react&logoColor=white)
![TanStack Start 1.168.61](https://img.shields.io/badge/TanStack_Start-1.168.61-ff4154?style=flat-square)
![TanStack Router 1.170.42](https://img.shields.io/badge/TanStack_Router-1.170.42-ff4154?style=flat-square)
![Vite 8.1.7](https://img.shields.io/badge/Vite-8.1.7-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript 5.8.3](https://img.shields.io/badge/TypeScript-5.8.3-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS 4.3.5](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Bun 1.4.5](https://img.shields.io/badge/Bun-1.4.5-000?style=flat-square&logo=bun&logoColor=white)
[![GitHub Pages](https://img.shields.io/github/actions/workflow/status/tyloor2010/reactstudiodev/deploy.yml?branch=main&style=flat-square&label=GitHub%20Pages&logo=github)](https://github.com/tyloor2010/reactstudiodev/actions/workflows/deploy.yml)

## What is here

- **Home:** featured projects, entry points into each section, and a search of the full library.
- **Search and sections:** query by name, topic or language; narrow results by section, category, topic, language, technology, license, difficulty or tag.
- **Resource pages:** source links, versions and status where available, installation commands, documentation, examples, alternatives and related entries.
- **Published data:** the same content is emitted as versioned JSON under `data/v1/`; code snippets with downloads are written under `downloads/snippets/`.

The site has no runtime API or database. The Markdown and JSON in `content/` are the source; the build validates them and prerenders every listed route.

## Stack and architecture

| Layer           | Tooling                                                                | Role                                                           |
| --------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------- |
| UI and routing  | React `^19.2.0`, TanStack Start `1.168.61`, TanStack Router `1.170.42` | File-based routes, validated search state and static rendering |
| Build           | Vite `8.1.7`, `@tailwindcss/vite` `^4.3.5`                             | Bundles the app and runs the content build plugin              |
| Language        | TypeScript `^5.8.3`                                                    | Application, route and content types                           |
| Styling         | Tailwind CSS `^4.3.5`                                                  | Utility styles and the site design tokens                      |
| Tests           | Vitest `^4.1.12`, JSDOM `^20.0.3`                                      | Routing, search and content rules                              |
| Local toolchain | Node.js 24, Bun 1.4.5                                                  | Bun installs packages and runs project scripts                 |
| Hosting         | GitHub Pages and GitHub Actions                                        | Publishes the prerendered files in `dist/client`               |

The content pipeline reads entries from `content/`, builds a small library index for every page, and loads full resource records only where they are needed. `tools/content/load.ts` supplies the route list and the JSON files; `tools/content/plugin.ts` exposes the content to Vite.

## Repository map

```text
.
├── .github/workflows/  Checks and Pages deployment
├── content/            Published resource records
├── public/             Favicon and crawler rules
├── src/
│   ├── assets/         Bundled site imagery
│   ├── components/
│   │   ├── home/       Home page sections
│   │   └── ui/         Primitives used by pages
│   ├── content/        Runtime content interfaces
│   ├── lib/            Search and browser helpers
│   ├── routes/         File-based page routes
│   └── test/           Search and content tests
├── tools/content/      Validation and build pipeline
├── vite.config.ts      Vite and Pages base path
└── package.json        Scripts and dependencies
```

## Develop

Use Node.js 24 and Bun 1.4.5, matching the deployment workflow.

```sh
bun install
bun run dev
```

The app runs locally at the Vite development address. Before opening a change, run:

```sh
bun run typecheck
bun run test
bun run lint
bun run build:pages
```

`build:pages` writes the publishable site to `dist/client`. The deployment workflow runs on pushes to `main` and on manual dispatch, then uploads that directory to GitHub Pages. `actions/configure-pages` supplies the base path, so project pages use `/reactstudiodev/` and a configured custom domain uses `/`.

### Scripts

| Command                    | Purpose                                     |
| -------------------------- | ------------------------------------------- |
| `bun run dev`              | Start the Vite development server           |
| `bun run typecheck`        | Check TypeScript without emitting files     |
| `bun run test`             | Run the Vitest suite once                   |
| `bun run test:watch`       | Run Vitest in watch mode                    |
| `bun run lint`             | Run ESLint and Prettier checks              |
| `bun run build`            | Create the standard Vite build              |
| `bun run build:dev`        | Build with development mode enabled         |
| `bun run build:pages`      | Build and finish the GitHub Pages output    |
| `bun run preview`          | Preview a Vite build locally                |
| `bun run content:examples` | Type-check published code examples          |
| `bun run content:verify`   | Compare selected records with their sources |
| `bun run content:report`   | Report entry completeness                   |
| `bun run format`           | Format repository files with Prettier       |

## Author

**Mohamed Nasser ([@tyloor2010](https://github.com/tyloor2010))**
