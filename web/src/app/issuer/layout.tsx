import Link from "next/link";
import { Building2, LayoutDashboard, Wallet, Sparkles } from "lucide-react";

const nav = [
  { href: "/issuer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/issuer/treasury", label: "Treasury", icon: Wallet },
  { href: "/issuer/improve", label: "Improve Score", icon: Sparkles },
];

export default function IssuerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10">
      <aside className="hidden w-56 shrink-0 md:block">
        <div className="sticky top-24">
          <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
            <Building2 className="h-3 w-3" />
            Issuer Workspace
          </div>
          <p className="mb-1 text-sm font-semibold tracking-tight">애월아빠들</p>
          <p className="mb-6 text-xs text-muted">awp@aewol.kr</p>
          <nav className="flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
