import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(
  n: number,
  opts: { compact?: boolean; digits?: number } = {}
): string {
  const { compact = true, digits = 1 } = opts;
  if (compact) {
    if (Math.abs(n) >= 1_000_000_000)
      return (n / 1_000_000_000).toFixed(digits) + "B";
    if (Math.abs(n) >= 1_000_000)
      return (n / 1_000_000).toFixed(digits) + "M";
    if (Math.abs(n) >= 1_000) return (n / 1_000).toFixed(digits) + "K";
  }
  return n.toLocaleString(undefined, { maximumFractionDigits: digits });
}

export function formatUSD(n: number, opts: { compact?: boolean } = {}) {
  return "$" + formatNumber(n, { compact: opts.compact ?? true, digits: 2 });
}

export function formatKRW(n: number, opts: { compact?: boolean } = {}) {
  const compact = opts.compact ?? true;
  if (compact) {
    if (Math.abs(n) >= 1_000_000_000_000)
      return (n / 1_000_000_000_000).toFixed(1) + "조원";
    if (Math.abs(n) >= 100_000_000)
      return (n / 100_000_000).toFixed(1) + "억원";
    if (Math.abs(n) >= 10_000) return (n / 10_000).toFixed(0) + "만원";
  }
  return n.toLocaleString() + "원";
}

export function formatPct(n: number, digits = 1) {
  return n.toFixed(digits) + "%";
}

export function grade(score: number): "T1" | "T2" | "T3" | "T4" | "T5" {
  if (score >= 80) return "T1";
  if (score >= 65) return "T2";
  if (score >= 50) return "T3";
  if (score >= 35) return "T4";
  return "T5";
}

export function gradeColor(g: string) {
  switch (g) {
    case "T1":
      return "bg-accent text-accent-ink";
    case "T2":
      return "bg-foreground text-background";
    case "T3":
      return "bg-surface-2 text-foreground border border-border";
    case "T4":
      return "bg-surface-2 text-muted border border-border";
    default:
      return "bg-surface-2 text-muted-2 border border-border";
  }
}
