export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="7 7 18 18" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M7 7h8v18h-1a7 7 0 0 1-7-7zM17 7h1a7 7 0 0 1 7 7v2h-8zM17 18h8v7h-8z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg leading-none tracking-tight">
      <LogoMark className="size-4 shrink-0" />
      <span>
        <span className="font-semibold">React</span>Studio
      </span>
    </span>
  );
}
