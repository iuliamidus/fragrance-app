import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Badges double as note pills, so they are deliberately light and rounded.
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        soft: "border-transparent bg-accent/60 text-accent-foreground",
        outline: "border-border bg-white text-ink",
        muted: "border-transparent bg-base-muted text-ink/70",
      },
    },
    defaultVariants: {
      variant: "soft",
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
