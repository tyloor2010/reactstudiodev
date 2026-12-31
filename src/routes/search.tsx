import { createFileRoute, useHydrated } from "@tanstack/react-router";

import { PageTitle } from "@/components/page-title";
import { ResourceBrowser } from "@/components/resource-browser";
import { cleanAddress, DEFAULT_PARAMS, searchParams } from "@/lib/search-params";

const title = "Search the library | ReactStudio";
const description =
  "Search open-source projects, packages, tools, concepts and code, and filter by language, technology, license or difficulty.";

export const Route = createFileRoute("/search")({
  validateSearch: searchParams,
  search: { middlewares: [cleanAddress] },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // The page file is made without a query, so the first render has to match it.
  const params = useHydrated() ? search : DEFAULT_PARAMS;

  return (
    <>
      <PageTitle
        title="Search the library"
        description="Projects, packages, tools, concepts and code in one place."
      />
      <ResourceBrowser
        params={params}
        onChange={(patch) =>
          void navigate({
            to: "./",
            search: (previous) => ({ ...previous, ...patch }),
            replace: true,
            resetScroll: false,
          })
        }
      />
    </>
  );
}
