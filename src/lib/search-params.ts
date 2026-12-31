import { stripSearchParams } from "@tanstack/react-router";
import { z } from "zod";

// The router reads `?q=123` as a number, so numbers are turned back into text.
const text = z
  .union([z.string(), z.number().transform(String)])
  .default("")
  .catch("");

export const searchParams = z.object({
  q: text,
  type: text,
  category: text,
  topic: text,
  language: text,
  technology: text,
  license: text,
  difficulty: text,
  tag: text,
  sort: text,
  page: z.number().default(1).catch(1),
});

export type SearchParams = z.infer<typeof searchParams>;

export const DEFAULT_PARAMS: SearchParams = {
  q: "",
  type: "",
  category: "",
  topic: "",
  language: "",
  technology: "",
  license: "",
  difficulty: "",
  tag: "",
  sort: "",
  page: 1,
};

/** Keeps empty filters out of the address. */
export const cleanAddress = stripSearchParams<SearchParams>(DEFAULT_PARAMS);
