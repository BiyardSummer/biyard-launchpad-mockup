import Link from "next/link";
import { LinkButton } from "@/components/ui/button";

const navItems = [
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/research", label: "For Evaluators" },
  { href: "/issuer/dashboard", label: "For Issuers" },
  { href: "/methodology", label: "Methodology" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
            <span className="text-[11px] font-bold">B</span>
          </span>
          <span className="text-sm">Biyard Launchpad</span>
          <span className="hidden text-xs text-muted sm:inline">
            · Token Valuation Index
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted hover:bg-surface-2 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LinkButton
            href="/issuer/onboarding"
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Get indexed
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
