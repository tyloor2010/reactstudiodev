import { useEffect, useState } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { copyText } from "@/lib/copy";

type CopyState = "idle" | "copied" | "failed";

const TEXT: Record<CopyState, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Select and copy",
};

interface CopyButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  text: string;
  /** What is copied, for people using a screen reader. */
  label: string;
}

export function CopyButton({ text, label, size = "sm", ...props }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <Button
      type="button"
      size={size}
      {...props}
      onClick={async () => setState((await copyText(text)) ? "copied" : "failed")}
    >
      <span aria-live="polite">{TEXT[state]}</span>
      <span className="sr-only"> {label}</span>
    </Button>
  );
}
