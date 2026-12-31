import { useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TYPE_INFO, isResourceType } from "@/content/library";
import { RESOURCE_TYPES } from "@/content/types";

export function HeroSearch() {
  const id = useId();
  const navigate = useNavigate();
  const [text, setText] = useState("");

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        void navigate({ to: "/search/", search: { q: text.trim() } });
      }}
      className="flex h-13 w-full max-w-[25rem] items-center rounded-full bg-background pr-1.5 pl-5 shadow-float focus-within:ring-2 focus-within:ring-ring"
    >
      <label htmlFor={id} className="sr-only">
        Search the library
      </label>
      <input
        id={id}
        type="search"
        autoComplete="off"
        placeholder="Try “React” or “security”"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
      />
      <Button type="submit" size="icon-lg" aria-label="Search">
        <ArrowRight />
      </Button>
    </form>
  );
}

const EVERYTHING = "everything";

export function ClosingSearch() {
  const id = useId();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [type, setType] = useState(EVERYTHING);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void navigate({
      to: "/search/",
      search: { q: text.trim(), type: type === EVERYTHING ? "" : type },
    });
  };

  return (
    <form role="search" onSubmit={onSubmit} className="mt-10 flex flex-col items-center gap-4">
      <label htmlFor={id} className="sr-only">
        What are you looking for?
      </label>
      <input
        id={id}
        type="search"
        autoComplete="off"
        placeholder="What are you looking for?"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-12 w-full rounded-xl bg-muted px-4 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Select value={type} onValueChange={setType}>
        <SelectTrigger aria-label="Section" className="h-12 rounded-xl px-4 text-base">
          <SelectValue>
            {isResourceType(type) ? TYPE_INFO[type].plural : "The whole library"}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={EVERYTHING}>The whole library</SelectItem>
          {RESOURCE_TYPES.map((item) => (
            <SelectItem key={item} value={item}>
              {TYPE_INFO[item].plural}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit" size="lg" className="mt-4">
        Search
      </Button>
    </form>
  );
}
