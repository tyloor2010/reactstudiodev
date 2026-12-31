import items from "virtual:library-items";

import type { ResourceDetail } from "./types";

/** Downloads one resource, or returns null when no published resource has this address. */
export async function loadResource(type: string, slug: string): Promise<ResourceDetail | null> {
  const section = Object.hasOwn(items, type) ? await items[type]?.() : undefined;
  if (!section || !Object.hasOwn(section.default, slug)) return null;
  return (await section.default[slug]?.())?.default ?? null;
}
