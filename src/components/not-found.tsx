import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-32 text-center">
      <h1 className="display text-5xl sm:text-6xl">This page isn't in the library</h1>
      <p className="mt-5 max-w-80 text-sm">
        It may have been renamed or removed. Search for it, or start from the home page.
      </p>
      <div className="mt-7 flex gap-2">
        <Button asChild>
          <Link to="/search/">Search</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">Home page</Link>
        </Button>
      </div>
    </div>
  );
}
