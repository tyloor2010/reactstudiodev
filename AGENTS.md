<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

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
- After editing `content/`, restart the Lovable dev server before checking the preview: it keeps serving the old text until then. Builds always read the current files.
