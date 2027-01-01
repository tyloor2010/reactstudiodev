import { ClosingSearch } from "@/components/home/search-form";
import meadow from "@/assets/meadow.webp";

export function Closing() {
  return (
    <section className="relative isolate overflow-hidden px-5 pt-40 pb-72 sm:pt-60 sm:pb-80">
      <img
        src={meadow}
        alt=""
        loading="lazy"
        width={2048}
        height={1000}
        className="absolute inset-0 -z-10 size-full object-cover object-bottom"
      />
      <div className="mx-auto max-w-[34.25rem] rounded-[1.875rem] bg-background px-6 py-14 text-center sm:px-10">
        <h2 className="display text-[2.5rem] sm:text-5xl">Find your next building block</h2>
        <p className="mx-auto mt-5 max-w-72 text-sm leading-snug">
          Tell the library what you're working on and see what it holds.
        </p>
        <ClosingSearch />
      </div>
    </section>
  );
}
