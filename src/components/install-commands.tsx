import { useState } from "react";

import { CopyButton } from "@/components/copy-button";
import type { LabelledCommand } from "@/content/types";
import { cn } from "@/lib/utils";

function CommandLine({ step }: { step: LabelledCommand }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-background py-2 pr-2 pl-5">
      <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[0.8125rem] whitespace-nowrap">
        {step.command}
      </code>
      <CopyButton text={step.command} label={`the ${step.label} command`} />
    </div>
  );
}

/** One command at a time, for steps that are different ways to install the same thing. */
function CommandChoice({ steps }: { steps: LabelledCommand[] }) {
  const [chosen, setChosen] = useState(0);
  const step = steps[chosen] ?? steps[0];
  return (
    <div>
      <div role="group" aria-label="Package manager" className="mb-3 flex flex-wrap gap-1.5">
        {steps.map((option, index) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={index === chosen}
            onClick={() => setChosen(index)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[0.8125rem] transition-colors",
              index === chosen
                ? "bg-primary text-primary-foreground"
                : "bg-background hover:bg-accent",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      {step && <CommandLine step={step} />}
    </div>
  );
}

export function InstallCommands({
  steps,
  alternatives,
}: {
  steps: LabelledCommand[];
  /** True when any one of the commands is enough. */
  alternatives: boolean;
}) {
  if (steps.length === 0) return null;
  return (
    <div className="mb-8 space-y-4">
      {alternatives && steps.length > 1 ? (
        <CommandChoice steps={steps} />
      ) : (
        steps.map((step) => (
          <div key={step.command}>
            <p className="mb-2 text-sm font-medium">{step.label}</p>
            <CommandLine step={step} />
          </div>
        ))
      )}
    </div>
  );
}
