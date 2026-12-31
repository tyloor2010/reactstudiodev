import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";
import { CategoryLinks } from "@/components/site-header";
import { library } from "@/content/library";
import ownerPortrait from "@/assets/mohamed-nasser.webp";

export function SiteFooter() {
  const { repositoryUrl, name } = library.site;
  return (
    <footer className="mx-auto max-w-[90rem] px-5 pt-24 pb-8 sm:px-10 lg:px-[4.375rem]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.2fr_repeat(3,1fr)_0.8fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-56 text-sm leading-tight">
            A free, open-source library for people who build software
          </p>
        </div>
        <CategoryLinks type="libraries" limit={8} />
        <CategoryLinks type="tools" limit={8} />
        <CategoryLinks type="knowledge" limit={8} />
        <div className="flex flex-col items-start gap-1.5 text-sm">
          <Link to="/$type/" params={{ type: "projects" }} className="hover:underline">
            Projects
          </Link>
          <Link to="/$type/" params={{ type: "snippets" }} className="hover:underline">
            Snippets
          </Link>
          <Link to="/search/" className="hover:underline">
            Search
          </Link>
          <Link to="/" hash="questions" className="hover:underline">
            Questions
          </Link>
          {repositoryUrl && (
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
      <p className="mt-20 text-[0.8125rem]">{name} • Open source under the MIT license</p>
      <a
        href="https://moonasser.site"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-3 rounded-full text-sm outline-offset-4 hover:underline"
      >
        <img
          src={ownerPortrait}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          className="size-10 shrink-0 rounded-full object-cover"
        />
        <span>
          <span className="block">Developed by Mohamed Nasser</span>
          <span className="block text-xs text-muted-foreground">moonasser.site</span>
        </span>
      </a>
    </footer>
  );
}
