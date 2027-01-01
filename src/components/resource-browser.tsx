import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import resources from "virtual:library-resources";

import { ResourceCard } from "@/components/resource-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TYPE_INFO, isResourceType, library, searchText, usedCategories } from "@/content/library";
import { DIFFICULTIES, RESOURCE_TYPES, type ResourceType, type Term } from "@/content/types";
import { searchResources, termsInUse, type SearchFilters } from "@/lib/search";
import { DEFAULT_PARAMS, type SearchParams } from "@/lib/search-params";
import { cn } from "@/lib/utils";

const PER_PAGE = 24;
/** Radix does not allow an empty value, so "no filter" needs a name. */
const ANY = "any";

type FilterName = Exclude<keyof SearchFilters, "q">;

function FilterSelect({
  label,
  anyLabel,
  value,
  options,
  onChange,
}: {
  label: string;
  anyLabel: string;
  value: string;
  options: Term[];
  onChange: (value: string) => void;
}) {
  const chosen = options.find((option) => option.id === value);
  return (
    <Select value={chosen?.id ?? ANY} onValueChange={(next) => onChange(next === ANY ? "" : next)}>
      <SelectTrigger
        aria-label={label}
        className={cn("w-auto shrink-0", chosen && "bg-primary text-primary-foreground")}
      >
        <SelectValue>{chosen?.name ?? anyLabel}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ANY}>{anyLabel}</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.id} value={option.id}>
            {option.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  const [text, setText] = useState(value);
  const sent = useRef(value);

  // Follow the address when it changes from elsewhere, such as the Back button.
  useEffect(() => {
    if (value === sent.current) return;
    sent.current = value;
    setText(value);
  }, [value]);

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        Search the library
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-5 size-[1.125rem] -translate-y-1/2"
      />
      <input
        id={id}
        type="search"
        autoComplete="off"
        placeholder="Search by name, topic or language"
        value={text}
        onChange={(event) => {
          sent.current = event.target.value;
          setText(event.target.value);
          onChange(event.target.value);
        }}
        className="h-14 w-full rounded-full bg-muted pr-5 pl-13 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}

export function ResourceBrowser({
  type,
  params,
  onChange,
}: {
  /** Set on the page of one section. Left out on the search page, which covers all of them. */
  type?: ResourceType;
  params: SearchParams;
  onChange: (patch: Partial<SearchParams>) => void;
}) {
  const results = useRef<HTMLDivElement>(null);
  const section = type ?? (isResourceType(params.type) ? params.type : undefined);
  const inSection = section ? resources.filter((r) => r.type === section) : resources;
  const category = section && library.categories[section].find((c) => c.id === params.category);
  // Filters offer only what the chosen category holds, so no choice leads nowhere.
  const pool = category ? inSection.filter((r) => r.category === category.id) : inSection;
  const tags = [...new Set(pool.flatMap((resource) => resource.tags))];

  const filters: { name: FilterName; label: string; any: string; options: Term[] }[] = [
    {
      name: "category",
      label: "Category",
      any: "All categories",
      options: section ? usedCategories(section) : [],
    },
    {
      name: "topic",
      label: "Topic",
      any: "All topics",
      options: category
        ? termsInUse(pool, (r) => [r.subcategory], category.subcategories ?? [])
        : [],
    },
    {
      name: "language",
      label: "Programming language",
      any: "Any language",
      options: termsInUse(pool, (r) => r.languages, library.languages),
    },
    {
      name: "technology",
      label: "Technology",
      any: "Any technology",
      options: termsInUse(pool, (r) => r.technologies, library.technologies),
    },
    {
      name: "license",
      label: "License",
      any: "Any license",
      options: termsInUse(pool, (r) => [r.license], library.licenses),
    },
    {
      name: "difficulty",
      label: "Difficulty",
      any: "Any difficulty",
      options: DIFFICULTIES.filter((level) => pool.some((r) => r.difficulty === level)).map(
        (level) => ({ id: level, name: level[0]?.toUpperCase() + level.slice(1) }),
      ),
    },
    {
      name: "tag",
      label: "Tag",
      any: "Any tag",
      options: termsInUse(
        pool,
        (r) => r.tags,
        tags.map((tag) => ({ id: tag, name: tag.replace(/-/g, " ") })),
      ),
    },
  ];

  const found = searchResources(resources, { ...params, type: section ?? "" }, searchText);
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Math.trunc(params.page)));
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const filtered = filters.some(({ name }) => params[name]) || (!type && Boolean(params.type));

  const goTo = (next: number) => {
    onChange({ page: next });
    results.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="mx-auto max-w-[82rem] px-5">
      <div className="mx-auto max-w-[43rem]">
        <SearchField value={params.q} onChange={(q) => onChange({ q, page: 1 })} />
      </div>

      <div
        role="group"
        aria-label="Filters"
        className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 py-1 sm:flex-wrap sm:justify-center"
      >
        {!type && (
          <FilterSelect
            label="Section"
            anyLabel="Everything"
            value={params.type}
            options={RESOURCE_TYPES.map((id) => ({ id, name: TYPE_INFO[id].plural }))}
            onChange={(value) => onChange({ type: value, category: "", topic: "", page: 1 })}
          />
        )}
        {filters
          .filter(({ name, options }) => options.length > 1 || params[name])
          .map(({ name, label, any, options }) => (
            <FilterSelect
              key={name}
              label={label}
              anyLabel={any}
              value={params[name]}
              options={options}
              onChange={(value) =>
                onChange({ [name]: value, page: 1, ...(name === "category" && { topic: "" }) })
              }
            />
          ))}
      </div>

      <div
        ref={results}
        className="mt-10 flex min-h-9 scroll-mt-28 items-center justify-between gap-3"
      >
        <p aria-live="polite" className="text-sm">
          {found.length === 1 ? "1 result" : `${found.length} results`}
          {filtered && (
            <>
              {" · "}
              <button
                type="button"
                className="underline underline-offset-4"
                onClick={() => onChange({ ...DEFAULT_PARAMS, q: params.q, sort: params.sort })}
              >
                Clear filters
              </button>
            </>
          )}
        </p>
        <FilterSelect
          label="Order"
          anyLabel={params.q ? "Best match" : "Recently added"}
          value={params.sort}
          options={[
            ...(params.q ? [{ id: "recent", name: "Recently added" }] : []),
            { id: "az", name: "A to Z" },
          ]}
          onChange={(sort) => onChange({ sort, page: 1 })}
        />
      </div>

      {shown.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} showType={!section} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[1.875rem] bg-muted px-7 py-20 text-center">
          <h2 className="display text-4xl">Nothing matches yet</h2>
          <p className="mx-auto mt-4 max-w-80 text-sm">
            Try a shorter word, or clear the filters to search the whole{" "}
            {section ? "section" : "library"}.
          </p>
          <Button className="mt-6" onClick={() => onChange(DEFAULT_PARAMS)}>
            Start over
          </Button>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-3 text-sm">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => goTo(page - 1)}
          >
            <ArrowLeft />
          </Button>
          Page {page} of {pages}
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={page === pages}
            onClick={() => goTo(page + 1)}
          >
            <ArrowRight />
          </Button>
        </nav>
      )}
    </div>
  );
}
