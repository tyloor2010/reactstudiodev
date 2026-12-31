import { BookOpen, Code2, FolderGit2, Package, Wrench, type LucideIcon } from "lucide-react";

import type { ResourceType } from "@/content/types";

const ICONS: Record<ResourceType, LucideIcon> = {
  projects: FolderGit2,
  libraries: Package,
  tools: Wrench,
  knowledge: BookOpen,
  snippets: Code2,
};

export function TypeIcon({ type, className }: { type: ResourceType; className?: string }) {
  const Icon = ICONS[type];
  return <Icon aria-hidden="true" strokeWidth={1.75} className={className} />;
}
