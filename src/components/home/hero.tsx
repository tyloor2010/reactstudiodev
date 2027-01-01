import { HillCanvas } from "@/components/home/hill-canvas";
import { HeroSearch } from "@/components/home/search-form";
import { LogoMark } from "@/components/logo";

import hillPhone from "@/assets/hero-hill-phone.webp";
import hill from "@/assets/hero-hill.webp";

export function Hero() {
  return (
    <section className="relative isolate h-[74rem] overflow-hidden bg-sky sm:h-[82rem]">
      <picture>
        <source media="(max-width: 640px)" srcSet={hillPhone} width={1140} height={1200} />
        <img
          src={hill}
          alt=""
          width={2829}
          height={1200}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-top"
        />
      </picture>
      <HillCanvas />
      <div className="relative mx-auto flex max-w-[52rem] flex-col items-center px-5 pt-36 text-center">
        <p className="flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-xs font-medium">
          <LogoMark className="size-5 shrink-0" />
          Free and open source
        </p>
        <h1 className="display mt-7 text-[2.75rem] sm:text-[4.5rem]">
          The <span className="whitespace-nowrap">open-source</span> library for people who build
        </h1>
        <p className="mt-5 max-w-[19.5rem] text-sm leading-snug text-balance">
          Projects, packages, tools, concepts and code, organized so you can find them.
        </p>
        <div className="mt-6 flex w-full justify-center">
          <HeroSearch />
        </div>
      </div>
    </section>
  );
}
