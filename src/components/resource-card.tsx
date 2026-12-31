import { Link } from "@tanstack/react-router";

import { TypeIcon } from "@/components/type-icon";
import { TYPE_INFO, categoryName, subcategoryName, termName } from "@/content/library";
import type { ResourceSummary } from "@/content/types";
import { cn } from "@/lib/utils";

/** The short facts that fit under a title: language, license or difficulty. */
export function shortFacts(resource: ResourceSummary): string[] {
  const facts = resource.languages.slice(0, 2).map((id) => termName("languages", id));
  if (resource.difficulty) facts.push(resource.difficulty);
  else if (resource.license) facts.push(termName("licenses", resource.license));
  return facts;
}

export function ResourceCard({
  resource,
  showType = false,
  className,
}: {
  resource: ResourceSummary;
  showType?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex min-h-60 flex-col rounded-[1.875rem] bg-muted p-7 transition-colors duration-300 hover:bg-accent",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow min-w-0 truncate">
          {showType
            ? TYPE_INFO[resource.type].singular
            : resource.subcategory
              ? subcategoryName(resource.type, resource.category, resource.subcategory)
              : categoryName(resource.type, resource.category)}
        </p>
        <TypeIcon type={resource.type} className="size-[1.125rem] shrink-0" />
      </div>
      <h3 className="mt-auto pt-10 text-lg leading-tight font-medium tracking-tight">
        <Link
          to="/$type/$slug/"
          params={{ type: resource.type, slug: resource.slug }}
          className="outline-none after:absolute after:inset-0 after:rounded-[1.875rem] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
        >
          {resource.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-snug text-pretty">{resource.summary}</p>
      <p className="mt-4 text-[0.8125rem] text-muted-foreground first-letter:uppercase">
        {shortFacts(resource).join(" · ")}
      </p>
    </article>
  );
}
