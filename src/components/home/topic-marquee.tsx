import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { library } from "@/content/library";
import { termsInUse } from "@/lib/search";
import { cn } from "@/lib/utils";

const topics = [
  ...termsInUse(library.resources, (r) => r.technologies, library.technologies).map((term) => ({
    ...term,
    search: { technology: term.id },
  })),
  ...termsInUse(library.resources, (r) => r.languages, library.languages).map((term) => ({
    ...term,
    search: { language: term.id },
  })),
];

export function TopicMarquee() {
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    setMoving(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section aria-label="Languages and technologies" className="relative pb-24">
      <div className="flex items-center justify-center gap-2">
        <h2 className="eyebrow">What it covers</h2>
        <button
          type="button"
          onClick={() => setMoving((value) => !value)}
          aria-label={moving ? "Pause the moving list" : "Move the list"}
          className="grid size-6 place-items-center rounded-full text-muted-foreground hover:bg-muted"
        >
          {moving ? <Pause className="size-3" /> : <Play className="size-3" />}
        </button>
      </div>
      <div
        className={cn(
          "no-scrollbar fade-edges mx-auto mt-7 max-w-[80rem]",
          moving ? "overflow-hidden" : "overflow-x-auto",
        )}
      >
        <div
          className={cn(
            "marquee flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]",
            !moving && "[animation-play-state:paused]",
          )}
        >
          {[false, true].map((copy) => (
            <ul key={String(copy)} inert={copy} className="flex shrink-0 items-center">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <Link
                    to="/search/"
                    search={topic.search}
                    className="block px-7 text-xl font-semibold tracking-tight whitespace-nowrap text-muted-foreground/70 transition-colors hover:text-foreground"
                  >
                    {topic.name}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
