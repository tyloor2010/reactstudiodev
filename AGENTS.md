## Project rules

- The site is static files on GitHub Pages. Add no server functions, API routes, database, sign-in or runtime API calls: nothing runs on the host.
- `content/` is the only source of published content, and `tools/content/schema.ts` defines its fields. Change the schema, `src/content/types.ts` and `content/README.md` together, so the owner's guide stays true.
- `virtual:library-index` is downloaded on every page, so keep out anything that grows with the library. Lists import `virtual:library-resources` only from the search and section page components; one resource loads through `loadResource`.
- Add entries with `tools/content/import-batch.ts`: versions, licenses, dates and status come from the registry and GitHub, never from memory. Then run `content:examples` (type-checks examples against the real packages), `content:verify` and `content:report`, so nothing invented is published.
- Only entries that pass `tools/content/completeness.ts` count toward the owner's targets.
- Every address must be listed by `listPages` in `tools/content/load.ts`, or it has no file and returns 404 on GitHub Pages.
- Prefix files from `public/` with `publicFile()`: without a custom domain the site lives under `/<repository>/`.
- Page files are built without a query string, so read search params only after `useHydrated()`; otherwise a shared search link mismatches on load.
- `/data/v1/*.json` is read by other apps, such as the planned Android app. Add fields freely, and publish a new version folder for a breaking change.
- Images the site needs live in `src/assets` as repository files, not on an asset CDN, to keep the project portable.
- Builds read the current files; preview the built output when checking generated content.
