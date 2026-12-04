import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Filter, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/_app/discover_/gl-posting_/graph")({
  head: () => ({
    meta: [
      { title: "GLPOST01 Relationship Graph · BANKX" },
      { name: "description", content: "Relationship graph for the General Ledger Posting service." },
      { property: "og:title", content: "GLPOST01 Relationship Graph" },
      { property: "og:description", content: "See how GLPOST01 connects to programs, copybooks and data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GraphPage,
});

const FILTERS = [
  "CALLS_PROGRAM",
  "DEPENDS_ON",
  "INCLUDES_COPYBOOK",
  "ACCESSES",
  "BELONGS_TO_DOMAIN",
  "COUPLED_VIA_COPYBOOK",
  "COUPLED_VIA_DATA",
  "COUPLED_VIA_SQL",
  "DECLARES",
  "DEFINES_FILE",
  "EXECUTES_SQL",
  "HAS_BUSINESS_ENTITY",
  "HAS_BUSINESS_RULE",
];
const DEFAULT_ON = FILTERS.slice(0, 4);

const LEGEND = [
  { label: "CALLS_PROGRAM", count: 3, color: "#f28c38" },
  { label: "DEPENDS_ON", count: 10, color: "#f4b6c8" },
  { label: "INCLUDES_COPYBOOK", count: 3, color: "#d9600b" },
  { label: "ACCESSES", count: 82, color: "#d81b4a" },
];

function GraphPage() {
  const [on, setOn] = useState<Array<string>>(DEFAULT_ON);
  return (
    <div className="mx-auto max-w-[1400px] space-y-4">
      <header className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
        <h1 className="flex items-center gap-3 font-display text-xl font-semibold">
          <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
            <Network className="size-5 text-primary" />
          </span>
          Graph
        </h1>
        <Link
          to="/discover/gl-posting"
          className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to Overview
        </Link>
      </header>

      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-lg border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-border pb-3">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Filter className="size-4 text-primary" /> Relationship filters
            </span>
            <div className="flex gap-1">
              <Button size="sm" variant="outline" onClick={() => { setOn(FILTERS); }}>
                All
              </Button>
              <Button size="sm" variant="outline" onClick={() => { setOn([]); }}>
                None
              </Button>
            </div>
          </div>
          <ul className="space-y-2.5">
            {FILTERS.map((f) => (
              <li key={f}>
                <label className="flex cursor-pointer items-center gap-2.5 font-mono text-xs">
                  <Checkbox
                    checked={on.includes(f)}
                    onCheckedChange={(v) => {
                      setOn((cur) => (v === true ? [...cur, f] : cur.filter((x) => x !== f)));
                    }}
                  />
                  <span className={on.includes(f) ? "text-foreground" : "text-muted-foreground"}>
                    {f}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </aside>

        <section className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-mono text-base font-semibold">
              <span className="size-2.5 rounded-full bg-primary" /> GLPOST01
            </h2>
            <p className="text-xs text-muted-foreground">
              Double-click any connected node to pivot · Scroll to zoom
            </p>
          </div>
          <div className="relative overflow-hidden rounded-lg border border-border bg-card">
            <img
              src="/images/glpost01-graph.svg"
              alt="Relationship graph of GLPOST01 and its connected programs, copybooks and data"
              className="mx-auto w-full max-w-3xl"
            />
            <div className="absolute right-4 top-4 w-56 rounded-lg border border-border bg-card p-3 shadow-sm">
              <p className="mb-2 flex items-center gap-2 border-b border-border pb-2 text-sm font-semibold">
                LEGEND
                <span className="rounded-full bg-muted px-2 text-xs">{LEGEND.length}</span>
              </p>
              <ul className="space-y-2">
                {LEGEND.map((l) => (
                  <li key={l.label} className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                    <span className="flex-1">{l.label}</span>
                    <span className="rounded bg-muted px-1.5">{l.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
