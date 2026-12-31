---
title: Sonner
summary: Short messages that stack in a corner of the screen, called from anywhere in a React app.
category: frontend-development
subcategory: ui-utilities
publication: published
created: 2026-12-31
updated: 2026-12-31
status: active
license: MIT
version: 2.0.8
released: 2026-08-09
verified: 2026-12-31
supportedVersions: react ^18.0.0 || ^19.0.0 || ^19.0.0-rc, react-dom ^18.0.0 || ^19.0.0 || ^19.0.0-rc
repositoryUrl: https://github.com/emilkowalski/sonner
websiteUrl: https://sonner.emilkowal.ski/
documentationUrl: https://sonner.emilkowal.ski
purpose: Sonner shows toast notifications with one component and one function. It handles stacking, timing, swiping away and screen reader announcements.
solves:
  - Passing a notification function through components
  - Showing the progress of an action in one message
useCases:
  - Confirming that something was saved
  - Offering to undo a deletion
  - Reporting a failed upload
languages:
  - typescript
  - javascript
technologies:
  - react
tags:
  - notifications
  - toast
packages:
  - manager: npm
    name: sonner
installation:
  - label: npm
    command: npm install sonner
  - label: pnpm
    command: pnpm add sonner
  - label: Yarn
    command: yarn add sonner
  - label: Bun
    command: bun add sonner
---

## How it works

Render `Toaster` once near the root. `toast` can then be called from any code, including outside React. `toast.promise` shows one message that changes from loading to success or error. An action button is suited to undo, since the message disappears by itself; errors that need a decision belong in the page instead.

## Example

```tsx
import { Toaster, toast } from "sonner";

async function saveDraft(): Promise<{ title: string }> {
  const response = await fetch("/api/draft", { method: "POST" });
  if (!response.ok) throw new Error("The draft was not saved");
  return response.json() as Promise<{ title: string }>;
}

export function Editor({ restore }: { restore: () => void }) {
  return (
    <>
      <Toaster position="bottom-right" richColors />
      <button
        type="button"
        onClick={() =>
          toast.promise(saveDraft(), {
            loading: "Saving",
            success: ({ title }) => `Saved "${title}"`,
            error: (error: Error) => error.message,
          })
        }
      >
        Save
      </button>
      <button
        type="button"
        onClick={() => toast("Draft deleted", { action: { label: "Undo", onClick: restore } })}
      >
        Delete
      </button>
    </>
  );
}
```
