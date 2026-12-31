import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found";

// GitHub Pages shows this page for every address that has no file.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: "Page not found | ReactStudio" }, { name: "robots", content: "noindex" }],
  }),
  component: NotFound,
});
