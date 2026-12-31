import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

import { SectionTitle } from "@/components/page-title";
import { TYPE_INFO } from "@/content/library";
import type { ResourceType } from "@/content/types";

const COLUMNS = ["Install steps", "Code to copy", "License", "Difficulty level"];

const ROWS: { type: ResourceType; text: string; has: boolean[] }[] = [
  {
    type: "projects",
    text: "Finished software you can run, study and contribute to.",
    has: [true, true, true, false],
  },
  {
    type: "libraries",
    text: "Packages you add to your own code.",
    has: [true, true, true, false],
  },
  {
    type: "tools",
    text: "Programs and services you work with, compared by platform and price.",
    has: [true, false, true, false],
  },
  {
    type: "knowledge",
    text: "The ideas behind the software, with examples and sources.",
    has: [false, true, false, true],
  },
  {
    type: "snippets",
    text: "Small solutions to common problems.",
    has: [false, true, true, true],
  },
];

export function ContentsTable() {
  return (
    <section className="bg-mist-end py-24">
      <SectionTitle
        eyebrow="Where to look"
        title="See what each section gives you"
        className="mx-auto max-w-[30rem] px-5 text-center"
      />
      <div
        tabIndex={0}
        role="region"
        aria-label="What each section contains"
        className="relative mx-auto mt-10 max-w-[90rem] overflow-x-auto px-5"
      >
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead>
            <tr>
              <td className="w-[28%]" />
              {COLUMNS.map((column) => (
                <th key={column} scope="col" className="px-2 pb-6 text-center font-normal">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.type} className="border-b">
                <th scope="row" className="py-6 pr-6 font-normal">
                  <Link
                    to="/$type/"
                    params={{ type: row.type }}
                    className="text-lg font-medium tracking-tight underline-offset-4 hover:underline"
                  >
                    {TYPE_INFO[row.type].plural}
                  </Link>
                  <span className="mt-2 block max-w-72 leading-snug">{row.text}</span>
                </th>
                {row.has.map((has, index) => (
                  <td key={COLUMNS[index]} className="px-2 text-center">
                    {has ? (
                      <span className="inline-grid size-6 place-items-center rounded-full bg-lime">
                        <Check aria-hidden="true" className="size-3.5" />
                        <span className="sr-only">Yes</span>
                      </span>
                    ) : (
                      <span className="inline-grid size-6 place-items-center">
                        <X aria-hidden="true" className="size-4" />
                        <span className="sr-only">No</span>
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
