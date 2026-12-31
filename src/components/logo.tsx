import { publicFile } from "@/content/library";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={publicFile("favicon.png")}
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      className={`rounded-full object-contain ${className ?? ""}`}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg leading-none tracking-tight">
      <LogoMark className="size-8 shrink-0" />
      <span>
        <span className="font-semibold">React</span>Studio
      </span>
    </span>
  );
}
