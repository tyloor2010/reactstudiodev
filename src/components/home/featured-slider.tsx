import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { termName } from "@/content/library";
import type { LabelledCommand, ResourceSummary } from "@/content/types";
import { cn } from "@/lib/utils";

import hill from "@/assets/hero-hill.webp";
import meadow from "@/assets/meadow-close.webp";

export interface FeaturedProject extends ResourceSummary {
  version: string | null;
  install: LabelledCommand | null;
  platforms: string[];
}

const SLIDE_MS = 7000;
const SCENES = [
  { src: meadow, position: "object-[70%_30%]" },
  { src: hill, position: "object-[42%_45%] scale-150" },
  { src: meadow, position: "object-[10%_60%]" },
];

function Slide({ project, scene }: { project: FeaturedProject; scene: (typeof SCENES)[number] }) {
  const facts = [
    { label: "License", value: project.license && termName("licenses", project.license) },
    { label: "Version", value: project.version },
    {
      label: "Written in",
      value: project.languages.map((id) => termName("languages", id)).join(", "),
    },
    { label: "Runs on", value: project.platforms.join(", ") },
  ].filter((fact) => fact.value);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="relative order-2 grid min-h-[22rem] place-items-center overflow-hidden rounded-[1.875rem] p-5 sm:p-10 lg:order-1 lg:min-h-[33rem]">
        <img
          src={scene.src}
          alt=""
          loading="lazy"
          className={cn("absolute inset-0 size-full object-cover", scene.position)}
        />
        <div className="relative w-full max-w-[27rem] rounded-[1.5rem] bg-background p-6 shadow-float">
          <p className="text-2xl font-medium tracking-tight">{project.title}</p>
          {project.install && (
            <>
              <p className="mt-5 text-sm text-muted-foreground">
                Install with {project.install.label}
              </p>
              <code className="mt-2 block rounded-xl bg-muted p-4 font-mono text-[0.8125rem] leading-relaxed break-words">
                {project.install.command}
              </code>
              <CopyButton
                className="mt-4"
                size="default"
                text={project.install.command}
                label={`the ${project.title} install command`}
              />
            </>
          )}
        </div>
      </div>
      <div className="order-1 flex flex-col lg:order-2">
        <p className="eyebrow pt-4">{project.title}</p>
        <h3 className="display mt-3 text-[2.5rem] sm:text-5xl">
          <Link
            to="/$type/$slug/"
            params={{ type: project.type, slug: project.slug }}
            className="hover:underline hover:decoration-1 hover:underline-offset-8"
          >
            {project.summary}
          </Link>
        </h3>
        <div className="mt-8 flex flex-1 flex-col justify-end rounded-[1.875rem] bg-muted p-7">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.8125rem] text-muted-foreground">{fact.label}</dt>
                <dd className="mt-0.5 text-lg leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="outline" className="mt-7 self-start">
            <Link to="/$type/$slug/" params={{ type: project.type, slug: project.slug }}>
              Read the guide
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function FeaturedSlider({ projects }: { projects: FeaturedProject[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = projects.length;

  useEffect(() => {
    setPlaying(count > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [count]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % count), SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing, count]);

  if (count === 0) return null;

  const move = (step: number) => {
    setPlaying(false);
    setIndex((value) => (value + step + count) % count);
  };

  return (
    <section aria-label="Featured projects" className="overflow-hidden pb-24">
      <div className="relative mx-auto max-w-[90rem]">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {projects.map((project, position) => (
            <div key={project.id} inert={position !== index} className="w-full shrink-0 px-5">
              <Slide
                project={project}
                scene={SCENES[position % SCENES.length] ?? { src: meadow, position: "" }}
              />
            </div>
          ))}
        </div>
        {count > 1 && (
          <div className="mt-5 flex justify-center gap-2 lg:absolute lg:top-0 lg:right-5 lg:mt-0">
            <Button
              variant="outline"
              size="icon"
              aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous project"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button variant="outline" size="icon" aria-label="Next project" onClick={() => move(1)}>
              <ArrowRight />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
