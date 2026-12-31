import type { ReactNode } from "react";

export function PageTitle({
  title,
  description,
  above,
  children,
}: {
  title: string;
  description: string;
  above?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-[46rem] flex-col items-center px-5 pt-36 pb-12 text-center sm:pt-44">
      {above}
      <h1 className="display text-[2.75rem] break-words sm:text-[4rem]">{title}</h1>
      <p className="mt-5 max-w-[34rem] text-base leading-snug text-pretty">{description}</p>
      {children}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  className,
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display rise mt-6 text-[2.5rem] sm:text-5xl">{title}</h2>
    </div>
  );
}
