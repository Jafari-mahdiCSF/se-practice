import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Renders a real external link, or a muted "coming soon" label when no URL is set — never a broken link. */
export function LinkOrSoon({ href, label, soon, className }: { href: string | null; label: string; soon: string; className?: string }) {
  if (!href) {
    return (
      <span className={cn("inline-flex items-center gap-2 text-muted-foreground/60", className)} title={soon}>
        {label} <span className="font-mono text-[10px] uppercase tracking-wider">· {soon}</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cn("group inline-flex items-center gap-1 py-1 transition-colors hover:text-primary", className)}>
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
