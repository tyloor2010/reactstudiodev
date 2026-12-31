import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import type { ReactNode } from "react";

import { CopyButton } from "@/components/copy-button";
import { NotFound } from "@/components/not-found";
import { PageTitle } from "@/components/page-title";
import { Prose } from "@/components/prose";
import { ResourceCard } from "@/components/resource-card";
import { Button } from "@/components/ui/button";
import { TYPE_INFO, categoryName, publicFile, subcategoryName, termName } from "@/content/library";
import { loadResource } from "@/content/resource";
import type { ResourceDetail } from "@/content/types";

export const Route = createFileRoute("/$type/$slug")({
  loader: async ({ params }) => {
    const resource = await loadResource(params.type, params.slug);
    if (!resource) throw notFound();
    return resource;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | ReactStudio" }] };
    const title = `${loaderData.title}: ${TYPE_INFO[loaderData.type].singular.toLowerCase()} | ReactStudio`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => <NotFound />,
  component: ResourcePage,
});

const STATUS = { active: "Active", maintenance: "Maintenance only", archived: "Archived" };
const PRICING = { free: "Free", freemium: "Free and paid plans", paid: "Paid" };

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
}

function outboundLinks(resource: ResourceDetail) {
  const links = [
    { label: "Repository", url: resource.repositoryUrl },
    { label: "Documentation", url: resource.documentationUrl },
    { label: "Website", url: resource.websiteUrl },
    { label: "Original source", url: resource.sourceUrl },
  ];
  // Some projects use one address for both their website and documentation.
  return links.filter(
    (link, index): link is { label: string; url: string } =>
      link.url !== null && links.findIndex((other) => other.url === link.url) === index,
  );
}

function facts(resource: ResourceDetail): { label: string; value: ReactNode }[] {
  const terms = (kind: "language" | "technology", ids: string[]) =>
    ids.map((id, index) => (
      <span key={id}>
        {index > 0 && ", "}
        <Link to="/search/" search={{ [kind]: id }} className="hover:underline">
          {termName(kind === "language" ? "languages" : "technologies", id)}
        </Link>
      </span>
    ));

  const all: { label: string; value: ReactNode; show: boolean }[] = [
    {
      label: "Category",
      show: true,
      value: (
        <Link
          to="/$type/"
          params={{ type: resource.type }}
          search={{ category: resource.category }}
          className="hover:underline"
        >
          {categoryName(resource.type, resource.category)}
        </Link>
      ),
    },
    {
      label: "Topic",
      show: resource.subcategory !== null,
      value: resource.subcategory && (
        <Link
          to="/$type/"
          params={{ type: resource.type }}
          search={{ category: resource.category, topic: resource.subcategory }}
          className="hover:underline"
        >
          {subcategoryName(resource.type, resource.category, resource.subcategory)}
        </Link>
      ),
    },
    {
      label: "Status",
      show: resource.status !== null,
      value: resource.status && STATUS[resource.status],
    },
    {
      label: "Pricing",
      show: resource.pricing !== null,
      value: resource.pricing && PRICING[resource.pricing],
    },
    {
      label: "Difficulty",
      show: resource.difficulty !== null,
      value: <span className="capitalize">{resource.difficulty}</span>,
    },
    {
      label: "License",
      show: resource.license !== null,
      value: resource.license && termName("licenses", resource.license),
    },
    {
      label: resource.verified ? "Latest version when checked" : "Version",
      show: resource.version !== null,
      value:
        resource.version &&
        `${resource.version}${resource.released ? `, released ${formatDate(resource.released)}` : ""}`,
    },
    {
      label: "Works with",
      show: resource.supportedVersions !== null,
      value: resource.supportedVersions,
    },
    {
      label: "Languages",
      show: resource.languages.length > 0,
      value: terms("language", resource.languages),
    },
    {
      label: "Technologies",
      show: resource.technologies.length > 0,
      value: terms("technology", resource.technologies),
    },
    {
      label: "Platforms",
      show: resource.platforms.length > 0,
      value: resource.platforms.join(", "),
    },
    {
      label: "Package",
      show: resource.packages.length > 0,
      value: resource.packages.map((item) => `${item.name} (${item.manager})`).join(", "),
    },
    {
      label: "Dependencies",
      show: resource.dependencies.length > 0,
      value: resource.dependencies.join(", "),
    },
    {
      label: "Databases",
      show: resource.databases.length > 0,
      value: resource.databases.join(", "),
    },
    {
      label: "Docker image",
      show: resource.dockerImage !== null,
      value: resource.dockerImage && (
        <code className="font-mono text-[0.8125rem] break-all">{resource.dockerImage}</code>
      ),
    },
    { label: "Updated here", show: true, value: formatDate(resource.updated) },
  ];
  return all.filter((fact) => fact.show);
}

function sectionId(title: string): string {
  return title.toLowerCase().replace(/[^a-z]+/g, "-");
}

/** The structured parts of a page that come before its written documentation. */
function overview(resource: ResourceDetail): { title: string; items: string[] }[] {
  const project = resource.type === "projects";
  return [
    { title: "Problems it solves", items: resource.solves },
    { title: "What people use it for", items: resource.useCases },
    { title: "Main features", items: project ? resource.features : [] },
    { title: "How it's built", items: resource.architecture ? [resource.architecture] : [] },
    { title: "What you need", items: resource.requirements },
  ].filter((part) => part.items.length > 0);
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={sectionId(title)} className="mt-11 scroll-mt-28 first:mt-0">
      <h2 className="text-[1.375rem] font-medium tracking-tight">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ResourcePage() {
  const resource = Route.useLoaderData();
  const { code, codeHtml } = resource;
  const [primary, ...others] = outboundLinks(resource);
  const parts = overview(resource);
  const headings = [
    ...parts.map(({ title }) => ({ id: sectionId(title), text: title })),
    ...resource.headings,
  ];

  return (
    <article>
      <PageTitle
        title={resource.title}
        description={resource.summary}
        above={
          <Link
            to="/$type/"
            params={{ type: resource.type }}
            className="eyebrow mb-6 underline-offset-4 hover:underline"
          >
            {TYPE_INFO[resource.type].plural}
          </Link>
        }
      >
        {(primary || code) && (
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {code && (
              <Button asChild>
                <a
                  href={publicFile(`downloads/snippets/${code.filename}`)}
                  download={code.filename}
                >
                  <Download aria-hidden="true" />
                  Download {code.filename}
                </a>
              </Button>
            )}
            {primary && (
              <Button asChild variant={code ? "outline" : "default"}>
                <a href={primary.url} target="_blank" rel="noopener noreferrer">
                  {primary.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            )}
            {others.map((link) => (
              <Button key={link.url} asChild variant="outline">
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        )}
      </PageTitle>

      <div className="mx-auto max-w-[45rem] px-5">
        {codeHtml && code && (
          <div className="mb-5">
            <div className="flex items-center justify-between gap-3 pb-3 pl-1">
              <p className="min-w-0 truncate font-mono text-[0.8125rem]">{code.filename}</p>
              <CopyButton text={code.text} label={code.filename} />
            </div>
            <div
              className="code-block [&_.shiki]:pr-5"
              dangerouslySetInnerHTML={{ __html: codeHtml }}
            />
          </div>
        )}

        <div className="rounded-[1.875rem] bg-muted p-6 sm:p-8">
          {resource.installation.length > 0 && (
            <div className="mb-8 space-y-4">
              {resource.installation.map((step) => (
                <div key={step.command}>
                  <p className="mb-2 text-sm font-medium">{step.label}</p>
                  <div className="flex items-center gap-3 rounded-2xl bg-background py-2 pr-2 pl-5">
                    <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[0.8125rem] whitespace-nowrap">
                      {step.command}
                    </code>
                    <CopyButton text={step.command} label={`the ${step.label} command`} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <dl className="grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
            {facts(resource).map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="text-muted-foreground">{fact.label}</dt>
                <dd className="mt-0.5 break-words">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {resource.pricingNote && <p className="mt-6 text-sm">{resource.pricingNote}</p>}
          {resource.verified && (
            <p className="mt-6 border-t pt-5 text-[0.8125rem] text-muted-foreground">
              Version, license and repository checked against{" "}
              {resource.packages.length > 0 ? "the package registry and GitHub" : "GitHub"} on{" "}
              {formatDate(resource.verified)}. These can change after that date.
            </p>
          )}
        </div>

        <div className="mx-auto max-w-[40rem] pt-14">
          {resource.purpose && <p className="mb-10 text-lg leading-relaxed">{resource.purpose}</p>}

          {headings.length > 2 && (
            <nav aria-label="On this page" className="mb-10 border-b pb-6 text-sm">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="underline-offset-4 hover:underline">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {parts.length > 0 && (
            <div className="mb-11">
              {parts.map(({ title, items }) => (
                <Block key={title} title={title}>
                  <div className="prose-doc">
                    {items.length === 1 ? (
                      <p>{items[0]}</p>
                    ) : (
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Block>
              ))}
            </div>
          )}

          <Prose html={resource.html} />

          {resource.alternatives.length > 0 && (
            <Block title="Alternatives">
              <ul className="text-sm">
                {resource.alternatives.map((item) => (
                  <li key={item.id} className="border-b">
                    <Link
                      to="/$type/$slug/"
                      params={{ type: item.type, slug: item.slug }}
                      className="group block py-3.5"
                    >
                      <span className="font-medium underline-offset-4 group-hover:underline">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-muted-foreground">{item.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {resource.features.length > 0 && resource.type !== "projects" && (
            <Block title="Features">
              <ul className="flex flex-wrap gap-2 text-sm">
                {resource.features.map((feature) => (
                  <li key={feature} className="rounded-full bg-muted px-4 py-2">
                    {feature}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {resource.media.length > 0 && (
            <Block title="Screenshots">
              <div className="space-y-5">
                {resource.media.map((image) => (
                  <img
                    key={image.src}
                    src={publicFile(image.src)}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full rounded-[1.875rem] border"
                  />
                ))}
              </div>
            </Block>
          )}

          {resource.downloads.length > 0 && (
            <Block title="Downloads">
              <ul className="space-y-2 text-sm">
                {resource.downloads.map((file) => (
                  <li key={file.file}>
                    <a
                      href={publicFile(file.file)}
                      download
                      className="flex items-center justify-between gap-3 rounded-2xl bg-muted px-5 py-4 hover:bg-accent"
                    >
                      {file.label}
                      <Download aria-hidden="true" className="size-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {resource.references.length > 0 && (
            <Block title="References">
              <ul className="text-sm">
                {resource.references.map((reference) => (
                  <li key={reference.url} className="border-b">
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3.5 underline-offset-4 hover:underline"
                    >
                      {reference.label}
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {resource.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-11 flex flex-wrap gap-2 text-[0.8125rem]">
              {resource.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    to="/search/"
                    search={{ tag }}
                    className="block rounded-full border px-3.5 py-1.5 transition-colors hover:bg-muted"
                  >
                    {tag.replace(/-/g, " ")}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {resource.related.length > 0 && (
        <section className="mx-auto mt-24 max-w-[82rem] px-5">
          <h2 className="display text-center text-[2.5rem] sm:text-5xl">Related</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resource.related.map((item) => (
              <ResourceCard key={item.id} resource={item} showType />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
