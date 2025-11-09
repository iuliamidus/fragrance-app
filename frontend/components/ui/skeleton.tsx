import { cn } from "@/lib/utils";

// Skeleton adopts the blush tint so loading states still feel on-brand.
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-xl bg-accent/50", className)} {...props} />;
}
