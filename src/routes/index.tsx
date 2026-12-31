import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/home/closing";
import { ConceptCarousel } from "@/components/home/concept-carousel";
import { ContentsTable } from "@/components/home/contents-table";
import { FeaturedSlider, type FeaturedProject } from "@/components/home/featured-slider";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Questions } from "@/components/home/questions";
import { SectionsGrid } from "@/components/home/sections-grid";
import { TopicMarquee } from "@/components/home/topic-marquee";
import { library } from "@/content/library";
import { loadResource } from "@/content/resource";

const title = "ReactStudio | The open-source library for developers";

export const Route = createFileRoute("/")({
  loader: async (): Promise<FeaturedProject[]> => {
    const featured = library.highlights.projects.filter((project) => project.featured);
    return Promise.all(
      featured.map(async (summary) => {
        const detail = await loadResource(summary.type, summary.slug);
        return {
          ...summary,
          version: detail?.version ?? null,
          install: detail?.installation[0] ?? null,
          platforms: detail?.platforms ?? [],
        };
      }),
    );
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: library.site.description },
      { property: "og:title", content: title },
      { property: "og:description", content: library.site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <TopicMarquee />
      <FeaturedSlider projects={Route.useLoaderData()} />
      <HowItWorks />
      <ConceptCarousel />
      <SectionsGrid />
      <ContentsTable />
      <Questions />
      <Closing />
    </>
  );
}
