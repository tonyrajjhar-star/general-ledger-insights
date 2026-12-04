import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { Compass, Sparkles, Star, History, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const PATHS = [
  {
    id: "explore",
    label: "Explore the Bank",
    desc: "Domains & applications",
    icon: Compass,
    to: "/dashboard" as const,
  },
  {
    id: "discover",
    label: "Discover Knowledge",
    desc: "Ask in natural language",
    icon: Sparkles,
    to: "/discover" as const,
  },
  { id: "watch", label: "My Watchlist", desc: "Followed applications", icon: Star },
  { id: "recent", label: "Recent Explorations", desc: "Your exploration trail", icon: History },
];

export function Pathways({ active }: { active: "explore" | "discover" }): ReactElement {
  return (
    <div role="tablist" aria-label="Pathways" className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {PATHS.map((p) => {
        const on = p.id === active;
        const inner = (
          <>
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-lg border",
                on
                  ? "border-primary-foreground/30 bg-primary-foreground/20 text-primary-foreground"
                  : "border-primary/20 bg-primary/10 text-primary",
              )}
            >
              <p.icon className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block truncate text-[13px] leading-tight font-semibold",
                  on ? "text-primary-foreground" : "text-foreground",
                )}
              >
                {p.label}
              </span>
              <span
                className={cn(
                  "block truncate text-[11px] leading-tight",
                  on ? "text-primary-foreground/85" : "text-muted-foreground",
                )}
              >
                {p.to ? p.desc : "Coming soon"}
              </span>
            </span>
            {p.id === "explore" && on && (
              <span className="ml-auto shrink-0 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                Default
              </span>
            )}
            {!p.to && <Lock className="ml-auto size-3.5 shrink-0 text-muted-foreground" />}
          </>
        );
        const cls = cn(
          "flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200",
          on
            ? "border-ring-active bg-primary text-primary-foreground shadow-active"
            : p.to
              ? "border-primary/25 bg-card text-foreground shadow-sm hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/5 active:translate-y-0 active:bg-primary/15 active:shadow-none"
              : "cursor-not-allowed border-dashed border-primary/25 bg-muted/60 text-foreground",
        );
        return p.to ? (
          <Link key={p.id} to={p.to} role="tab" aria-selected={on} className={cls}>
            {inner}
          </Link>
        ) : (
          <div key={p.id} role="tab" aria-selected={false} aria-disabled="true" className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
