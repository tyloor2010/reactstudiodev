import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import meadow from "@/assets/meadow.webp";
import { SectionTitle } from "@/components/page-title";
import { TYPE_INFO, library } from "@/content/library";
import type { ResourceType } from "@/content/types";
import { countByType } from "@/lib/search";
import { cn } from "@/lib/utils";

const toolNames = library.resources.filter((r) => r.type === "tools").map((tool) => tool.title);

function Tile({
  type,
  text,
  className,
  children,
}: {
  type: ResourceType;
  text: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <li
      className={cn(
        "relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.875rem] bg-background p-7 sm:p-9",
        className,
      )}
    >
      {children}
      <h3 className="display text-[2rem]">
        <Link
          to="/$type"
          params={{ type }}
          className="outline-none after:absolute after:inset-0 after:rounded-[1.875rem] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
        >
          {TYPE_INFO[type].title}
        </Link>
      </h3>
      <p className="mt-2.5 max-w-72 text-sm leading-snug">{text}</p>
      <p className="mt-3 text-sm font-medium">
        {countByType(library.resources, type)} {TYPE_INFO[type].plural.toLowerCase()}
      </p>
    </li>
  );
}

export function SectionsGrid() {
  return (
    <section className="wash pt-16 pb-24">
      <SectionTitle
        eyebrow="Inside the library"
        title="Everything a build needs, side by side"
        className="mx-auto max-w-[36rem] px-5 text-center"
      />
      <ul className="mx-auto mt-14 grid max-w-[90rem] gap-5 px-5 lg:grid-cols-3">
        <Tile
          type="libraries"
          text="Find a package by what it does, then see its install command, supported versions and a working example."
          className="lg:col-span-2"
        >
          <div
            aria-hidden="true"
            className="rings absolute inset-0 -z-10 opacity-70 [--rings-at:62%_38%] lg:[--rings-at:76%_45%]"
          />
        </Tile>
        <Tile
          type="projects"
          text="Study complete software: how to install it, how it's licensed and how to contribute."
          className="min-h-[30rem] text-primary-foreground lg:row-span-2"
        >
          <img
            src={meadow}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 size-full object-cover object-[38%_50%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-foreground/85 via-foreground/40 to-transparent"
          />
        </Tile>
        <Tile
          type="tools"
          text="Compare editors, clients and services by platform, features and price."
        >
          <ul aria-hidden="true" className="mb-auto flex flex-wrap gap-2 pb-8 text-[0.8125rem]">
            {toolNames.slice(0, 7).map((name) => (
              <li key={name} className="rounded-full bg-muted px-3.5 py-1.5">
                {name}
              </li>
            ))}
          </ul>
        </Tile>
        <Tile type="snippets" text="Copy a complete solution, or download it as a file.">
          <div
            aria-hidden="true"
            className="mb-auto w-fit rounded-2xl bg-muted px-5 py-4 font-mono text-[0.8125rem] leading-relaxed"
          >
            <p>
              <span className="text-leaf">const</span> query =
            </p>
            <p className="pl-4">useDebouncedValue(text);</p>
          </div>
        </Tile>
      </ul>
    </section>
  );
}
