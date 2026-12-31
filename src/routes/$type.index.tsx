import { createFileRoute, notFound, useHydrated } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found";
import { PageTitle } from "@/components/page-title";
import { ResourceBrowser } from "@/components/resource-browser";
import { TYPE_INFO, isResourceType } from "@/content/library";
import { cleanAddress, DEFAULT_PARAMS, searchParams } from "@/lib/search-params";

export const Route = createFileRoute("/$type/")({
  validateSearch: searchParams,
  search: { middlewares: [cleanAddress] },
  loader: ({ params }) => {
    if (!isResourceType(params.type)) throw notFound();
    return { type: params.type };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | ReactStudio" }] };
    const info = TYPE_INFO[loaderData.type];
    const title = `${info.title} | ReactStudio`;
    return {
      meta: [
        { title },
        { name: "description", content: info.description },
        { property: "og:title", content: title },
        { property: "og:description", content: info.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => <NotFound />,
  component: SectionPage,
});

function SectionPage() {
  const { type } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // The page file is made without a query, so the first render has to match it.
  const params = useHydrated() ? search : DEFAULT_PARAMS;

  return (
    <>
      <PageTitle title={TYPE_INFO[type].title} description={TYPE_INFO[type].description} />
      <ResourceBrowser
        key={type}
        type={type}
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
