import { CheckCheck, Search } from "lucide-react";
import type { ReactNode } from "react";

import { CopyButton } from "@/components/copy-button";
import { SectionTitle } from "@/components/page-title";
import { TypeIcon } from "@/components/type-icon";
import { TYPE_INFO, library, searchText } from "@/content/library";
import type { ResourceType } from "@/content/types";
import { NO_FILTERS, searchResources } from "@/lib/search";

const EXAMPLE_QUERY = "react";
const exampleResults = searchResources(
  Object.values(library.highlights).flat(),
  { ...NO_FILTERS, q: EXAMPLE_QUERY },
  searchText,
).slice(0, 3);
const EXAMPLE_COMMAND = "npm install zod";
const CHAIN: ResourceType[] = ["projects", "libraries", "knowledge", "snippets"];

function Step({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <li className="flex w-[17.5rem] shrink-0 snap-center flex-col rounded-[1.875rem] bg-background p-5 text-center sm:w-auto">
      <div className="grid min-h-52 flex-1 place-items-center">{children}</div>
      <h3 className="mt-5 text-lg font-medium tracking-tight">{title}</h3>
      <p className="mx-auto mt-2 max-w-64 pb-3 text-sm leading-snug">{text}</p>
    </li>
  );
}

const PROMISES = [
  {
    title: "No account needed",
    text: "Everything is open to read, copy and download without signing in.",
  },
  {
    title: "Kept as plain files",
    text: "Each entry is a text file in a repository, so every change stays on record.",
  },
  {
    title: "Checked before it's live",
    text: "Licenses, categories, link formats and duplicates are checked on every update.",
  },
];

export function HowItWorks() {
  return (
    <section className="wash pt-16 pb-24">
      <SectionTitle
        eyebrow="How it works"
        title="Search, read, and build"
        className="px-5 text-center"
      />
      <ol className="no-scrollbar mx-auto mt-14 flex max-w-[90rem] snap-x gap-5 overflow-x-auto px-5 sm:grid sm:grid-cols-2 xl:grid-cols-4">
        <Step
          title="Search everything"
          text="One search covers projects, packages, tools, concepts and code."
        >
          <div className="w-full max-w-60 rounded-2xl bg-muted p-3 text-left text-sm">
            <p className="flex items-center gap-2 rounded-full bg-background px-3.5 py-2">
              <Search aria-hidden="true" className="size-3.5" />
              {EXAMPLE_QUERY}
            </p>
            <ul className="mt-2.5 space-y-1.5 px-2">
              {exampleResults.map((result) => (
                <li key={result.id} className="flex items-center gap-2">
                  <TypeIcon type={result.type} className="size-3.5 shrink-0" />
                  <span className="truncate">{result.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </Step>
        <Step
          title="Read what it is"
          text="Each page explains what something does and how to start using it."
        >
          <div className="w-full max-w-60 rounded-2xl bg-muted p-5 text-left">
            <p className="display text-3xl">Middleware</p>
            <div aria-hidden="true" className="mt-4 space-y-2">
              <span className="block h-2 rounded-full bg-input" />
              <span className="block h-2 rounded-full bg-input" />
              <span className="block h-2 w-2/3 rounded-full bg-input" />
            </div>
            <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-[0.8125rem]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ember" />
              Intermediate
            </p>
          </div>
        </Step>
        <Step
          title="Copy the code"
          text="Take the command or the snippet with one click. This button works."
        >
          <div className="flex w-full max-w-60 flex-col items-center gap-4">
            <code className="w-full rounded-2xl bg-muted px-4 py-4 font-mono text-[0.8125rem]">
              {EXAMPLE_COMMAND}
            </code>
            <CopyButton text={EXAMPLE_COMMAND} label="the Zod install command" size="default" />
          </div>
        </Step>
        <Step
          title="Follow the links"
          text="Move from a project to its packages, the ideas behind it and code to try."
        >
          <div className="flex flex-col items-center">
            {CHAIN.map((type, index) => (
              <div key={type} className="flex flex-col items-center">
                {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-foreground/25" />}
                <p className="flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm">
                  <TypeIcon type={type} className="size-3.5" />
                  {TYPE_INFO[type].singular}
                </p>
              </div>
            ))}
          </div>
        </Step>
      </ol>
      <ul className="mx-auto mt-16 grid max-w-[54rem] gap-10 px-5 text-center sm:grid-cols-3">
        {PROMISES.map((promise) => (
          <li key={promise.title}>
            <h3 className="flex items-center justify-center gap-2 text-lg font-medium tracking-tight">
              <CheckCheck aria-hidden="true" className="size-4 shrink-0" />
              {promise.title}
            </h3>
            <p className="mx-auto mt-3 max-w-64 text-sm leading-snug">{promise.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
