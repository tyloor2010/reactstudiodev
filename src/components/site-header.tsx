import { Link } from "@tanstack/react-router";
import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/logo";
import { TypeIcon } from "@/components/type-icon";
import { Button } from "@/components/ui/button";
import { TYPE_INFO, usedCategories } from "@/content/library";
import { RESOURCE_TYPES, type ResourceType } from "@/content/types";
import { cn } from "@/lib/utils";

const PANEL_TYPES: ResourceType[] = ["libraries", "tools", "knowledge"];

export function CategoryLinks({
  type,
  limit,
  onNavigate,
}: {
  type: ResourceType;
  limit: number;
  onNavigate?: () => void;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 text-sm">
      <TypeIcon type={type} className="mt-0.5 size-4" />
      <div className="flex flex-col items-start gap-1.5">
        <Link to="/$type/" params={{ type }} onClick={onNavigate} className="hover:underline">
          {TYPE_INFO[type].plural}
        </Link>
        {usedCategories(type)
          .slice(0, limit)
          .map((category) => (
            <Link
              key={category.id}
              to="/$type/"
              params={{ type }}
              search={{ category: category.id }}
              onClick={onNavigate}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {category.name}
            </Link>
          ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      const triggers = header.current?.querySelectorAll<HTMLElement>("button[aria-expanded]") ?? [];
      // Only one of the two buttons is on screen at a time.
      [...triggers].find((trigger) => trigger.offsetParent)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={header}
      onMouseLeave={(event) => {
        if (window.matchMedia("(hover: hover)").matches && event.buttons === 0) close();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      className="fixed inset-x-2.5 top-5 z-40 mx-auto max-w-[54.5rem] rounded-[1.5625rem] bg-background shadow-float"
    >
      <div className="flex h-[3.125rem] items-center justify-between pr-2 pl-5">
        <Link to="/" onClick={close} aria-label="ReactStudio home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-sm tracking-tight md:flex">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="browse-panel"
            onMouseEnter={() => setOpen(true)}
            onClick={() => setOpen(true)}
            className="flex items-center gap-1"
          >
            Browse
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 transition-transform", open && "rotate-180")}
            />
          </button>
          {RESOURCE_TYPES.map((type) => (
            <Link
              key={type}
              to="/$type/"
              params={{ type }}
              onClick={close}
              className="underline-offset-4 hover:underline"
              activeProps={{ className: "underline" }}
            >
              {TYPE_INFO[type].plural}
            </Link>
          ))}
          <Button asChild>
            <Link to="/search/" onClick={close}>
              Search
            </Link>
          </Button>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu-panel"
          onClick={() => setOpen((value) => !value)}
          className="flex items-center gap-2.5 text-sm md:hidden"
        >
          {open ? "Close" : "Menu"}
          <span
            className={cn(
              "grid size-9 place-items-center rounded-full border transition-colors",
              open && "border-primary bg-primary text-primary-foreground",
            )}
          >
            {open ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <span aria-hidden="true" className="grid grid-cols-2 gap-1">
                {[0, 1, 2, 3].map((dot) => (
                  <span key={dot} className="size-[3px] rounded-full bg-foreground" />
                ))}
              </span>
            )}
          </span>
        </button>
      </div>

      <div
        id="browse-panel"
        inert={!open}
        className={cn(
          "hidden overflow-hidden transition-[grid-template-rows,opacity] duration-300 md:grid",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <div className="grid grid-cols-3 gap-6 px-8 pt-4 pb-9">
            {PANEL_TYPES.map((type) => (
              <CategoryLinks key={type} type={type} limit={8} onNavigate={close} />
            ))}
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="menu-panel"
          aria-label="Main"
          className="flex max-h-[calc(100dvh-6rem)] flex-col items-start gap-2 overflow-y-auto px-5 pt-5 pb-7 text-2xl tracking-tight md:hidden"
        >
          {RESOURCE_TYPES.map((type) => (
            <Link key={type} to="/$type/" params={{ type }} onClick={close}>
              {TYPE_INFO[type].plural}
            </Link>
          ))}
          <Link to="/search/" onClick={close}>
            Search
          </Link>
        </nav>
      )}
    </header>
  );
}
