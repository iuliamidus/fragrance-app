'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/fragrances", label: "Fragrances" },
  { href: "/profile", label: "Profile" },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-white/90 backdrop-blur">
      {/* Keeping the nav light and elevated ensures the UI feels airy per the style guide. */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
          ScentWise
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-ink sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-accent-foreground",
                pathname === link.href ? "text-accent-foreground" : "text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button variant="accent" className="hidden sm:inline-flex">
          Join waitlist
        </Button>
      </div>
    </header>
  );
}
