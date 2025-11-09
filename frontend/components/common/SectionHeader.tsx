import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ eyebrow, title, description, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      {/* Generous spacing around headers keeps each section breathable. */}
      <div className="max-w-xl space-y-2">
        {eyebrow && <p className="text-xs uppercase tracking-[0.3em] text-ink/40">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold tracking-tight text-ink">{title}</h2>
        {description && <p className="text-base text-ink/70">{description}</p>}
      </div>
      {action && <div className="pt-2 sm:pt-0">{action}</div>}
    </div>
  );
}
