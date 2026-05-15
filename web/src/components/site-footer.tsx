import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-foreground text-background text-[9px] font-bold">
            B
          </span>
          <span>Biyard Launchpad · Token Valuation Index — Mockup</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/methodology" className="hover:text-foreground">
            Methodology
          </Link>
          <Link href="/leaderboard" className="hover:text-foreground">
            Leaderboard
          </Link>
          <Link href="/research" className="hover:text-foreground">
            Research
          </Link>
          <span className="text-muted-2">
            © {new Date().getFullYear()} Biyard
          </span>
        </div>
      </div>
    </footer>
  );
}
