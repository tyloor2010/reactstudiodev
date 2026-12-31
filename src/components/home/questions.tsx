import { Link } from "@tanstack/react-router";

import { LogoMark } from "@/components/logo";
import { SectionTitle } from "@/components/page-title";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { library } from "@/content/library";

const QUESTIONS = [
  {
    question: "Do I need an account?",
    answer:
      "No. There is no sign-up. You can read every page, copy code and download files straight away.",
  },
  {
    question: "Can I use what I find in my own work?",
    answer:
      "Yes, within each license. Snippets written for ReactStudio are MIT licensed. Projects, packages and tools belong to their authors, and their pages show the license when one applies.",
  },
  {
    question: "Who chooses what goes in?",
    answer:
      "One person maintains the library, and reviews and publishes every entry. There are no public submissions.",
  },
  {
    question: "How do I find something specific?",
    answer:
      "Search looks through names, summaries, categories and tags. You can then narrow the results by language, technology, license, difficulty or tag.",
  },
  {
    question: "Are the version numbers always current?",
    answer:
      "They are recorded by hand, with the date each page was last updated. Check the project's own site before you depend on a version.",
  },
  {
    question: "Is there an Android app?",
    answer:
      "Not yet. The website works on phones, and its content is published in a form that an app can use later.",
  },
];

export function Questions() {
  return (
    <section
      id="questions"
      className="mx-auto grid max-w-[69rem] scroll-mt-20 gap-12 px-5 pt-10 pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24"
    >
      <div className="flex flex-col justify-between gap-12">
        <SectionTitle eyebrow="Common questions" title="Good to know before you start" />
        <div className="flex flex-col items-center rounded-[1.875rem] bg-muted px-8 py-10 text-center lg:ml-auto lg:w-full lg:max-w-[25rem]">
          <LogoMark className="size-7" />
          <p className="mt-4 text-[1.75rem] leading-none font-medium tracking-tight">
            {library.resources.length} resources
          </p>
          <Button asChild className="mt-7">
            <Link to="/search/">Browse them all</Link>
          </Button>
        </div>
      </div>
      <Accordion type="single" collapsible className="lg:pt-8">
        {QUESTIONS.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="py-6 text-lg font-medium tracking-tight">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-w-[32rem] pb-6 text-sm leading-relaxed">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
