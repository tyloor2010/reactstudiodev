import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { SectionTitle } from "@/components/page-title";
import { TypeIcon } from "@/components/type-icon";
import { Button } from "@/components/ui/button";
import { categoryName, library } from "@/content/library";

const concepts = library.resources.filter((resource) => resource.type === "knowledge");
const CARD =
  "relative flex h-[27rem] w-[17.5rem] shrink-0 snap-start flex-col rounded-[1.875rem] p-7 sm:h-[32.5rem] sm:w-[25.3rem]";

export function ConceptCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState({ position: 0, size: 0.2 });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => {
      const room = element.scrollWidth - element.clientWidth;
      setProgress({
        position: room > 0 ? element.scrollLeft / room : 0,
        size: Math.min(1, element.clientWidth / element.scrollWidth),
      });
    };
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      element.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  if (concepts.length === 0) return null;

  const move = (direction: number) => {
    const card = track.current?.querySelector("li");
    if (card)
      track.current?.scrollBy({ left: direction * (card.clientWidth + 20), behavior: "smooth" });
  };

  return (
    <section className="py-24">
      <SectionTitle
        eyebrow="Knowledge base"
        title="Ideas, explained"
        className="px-5 text-center"
      />
      <ul
        ref={track}
        className="no-scrollbar mt-14 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 motion-reduce:scroll-auto"
      >
        <li className={`${CARD} evening items-center justify-center text-center`}>
          <p className="text-[2.5rem] leading-none font-medium tracking-tight">
            {concepts.length} concepts
          </p>
          <p className="mt-4 max-w-52 text-sm">
            From programming fundamentals to software architecture
          </p>
          <Button asChild className="mt-14">
            <Link to="/$type/" params={{ type: "knowledge" }}>
              See them all
            </Link>
          </Button>
        </li>
        {concepts.map((concept) => (
          <li key={concept.id} className={`${CARD} bg-muted transition-colors hover:bg-accent`}>
            <p className="flex items-center gap-2.5 text-xs font-medium capitalize">
              <TypeIcon type="knowledge" className="size-[1.125rem]" />
              {concept.difficulty}
            </p>
            <p className="mt-auto text-xl leading-snug text-pretty sm:text-2xl">
              {concept.summary}
            </p>
            <h3 className="mt-9 text-sm font-medium">
              <Link
                to="/$type/$slug/"
                params={{ type: concept.type, slug: concept.slug }}
                className="outline-none after:absolute after:inset-0 after:rounded-[1.875rem] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
              >
                {concept.title}
              </Link>
            </h3>
            <p className="mt-0.5 text-[0.8125rem]">{categoryName("knowledge", concept.category)}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-8 h-px w-70 bg-input" aria-hidden="true">
        <div
          className="h-full bg-foreground"
          style={{
            width: `${progress.size * 100}%`,
            marginLeft: `${progress.position * (1 - progress.size) * 100}%`,
          }}
        />
      </div>
      <div className="mt-5 flex justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous concepts"
          disabled={progress.position <= 0.001}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="More concepts"
          disabled={progress.position >= 0.999}
          onClick={() => move(1)}
        >
          <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
