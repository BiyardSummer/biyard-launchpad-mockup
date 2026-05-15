import { cn } from "@/lib/utils";

type Variant = "default" | "outline" | "accent" | "muted" | "dark";

const variants: Record<Variant, string> = {
  default: "bg-surface-2 text-foreground",
  outline: "border border-border bg-transparent text-foreground",
  accent: "bg-accent text-accent-ink",
  muted: "bg-surface-2 text-muted",
  dark: "bg-foreground text-background",
};

export function Badge({
  variant = "default",
  className,
  children,
}: {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
