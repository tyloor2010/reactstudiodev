import type { MouseEvent } from "react";

import { copyText } from "@/lib/copy";
import { cn } from "@/lib/utils";

async function copyFromBlock(event: MouseEvent<HTMLDivElement>) {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-copy]");
  const code = button?.parentElement?.querySelector("pre");
  if (!button || !code) return;
  button.textContent = (await copyText(code.textContent ?? "")) ? "Copied" : "Select and copy";
  setTimeout(() => {
    button.textContent = "Copy";
  }, 2000);
}

/** Shows documentation that was turned into HTML when the site was built. */
export function Prose({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn("prose-doc", className)}
      onClick={(event) => void copyFromBlock(event)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
