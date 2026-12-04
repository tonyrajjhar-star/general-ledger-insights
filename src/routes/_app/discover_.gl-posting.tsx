import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Database,
  FileSearch,
  GitBranch,
  LayoutGrid,
  ListTree,
  Network,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/discover_/gl-posting")({
  head: () => ({
    meta: [
      { title: "General Ledger Posting · GLPOST01 · BANKX" },
      { name: "description", content: "Overview of GLPOST01 paragraphs, relationships and evidence." },
      { property: "og:title", content: "General Ledger Posting · GLPOST01" },
      { property: "og:description", content: "Paragraphs, relationships and evidence for GLPOST01." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GlPostingOverview,
});

const SECTIONS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "rules", label: "Business rules", icon: Scale },
  { id: "deps", label: "Dependencies", icon: GitBranch },
  { id: "data", label: "Data & SQL", icon: Database },
];

const PARAGRAPHS = [
  "0000-MAINLINE",
  "1000-INITIALIZE",
  "1000-EXIT",
  "2000-PROCESS-CURSOR",
  "2000-EXIT",
  "3000-FINALIZE",
  "3000-EXIT",
];

const RELATIONSHIPS = [{ label: "error", count: 0 }];

function GlPostingOverview() {
  const [section, setSection] = useState("overview");
  return (
    <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="space-y-4">
        <Link
          to="/discover"
          className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to search
        </Link>
        <nav className="space-y-1 border-t border-border pt-4" aria-label="Application sections">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSection(s.id);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                section === s.id
                  ? "bg-primary/10 font-semibold text-primary"
                  : "text-muted-foreground hover:bg-muted",
              )}
            >
              <span className="flex size-8 items-center justify-center rounded-md bg-muted">
                <s.icon className="size-4 text-primary" />
              </span>
              {s.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 space-y-6">
        <header className="rounded-lg border border-border bg-card p-5">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link to="/discover" className="hover:text-primary">
              Portfolio
            </Link>
            <ChevronRight className="size-3" />
            <span>Settlement</span>
            <ChevronRight className="size-3" />
            <span className="text-foreground">GLPOST01</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-lg bg-muted">
              <BookOpen className="size-6 text-primary" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-semibold uppercase tracking-wide">
                General Ledger Posting
              </h1>
              <p className="font-mono text-sm text-muted-foreground">GLPOST01</p>
            </div>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <Card icon={ListTree} title="Paragraphs · click to open source">
            <ul className="divide-y divide-border">
              {PARAGRAPHS.map((p) => (
                <li key={p} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-mono font-semibold">{p}</span>
                  <span className="text-xs text-muted-foreground">PERFORMS</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card icon={Network} title="Relationships · click to drill through">
            {RELATIONSHIPS.map((r) => (
              <div key={r.label} className="flex items-center gap-3 text-sm">
                <span className="w-16">{r.label}</span>
                <span className="h-1.5 flex-1 rounded-full bg-muted" />
                <span className="font-mono">{r.count}</span>
              </div>
            ))}
          </Card>
          <Card icon={FileSearch} title="Evidence">
            <div className="rounded-lg bg-foreground px-4 py-4 font-mono text-sm text-background/70">
              No evidence
            </div>
            <Button asChild className="mt-3">
              <Link to="/discover/gl-posting/graph">
                <Network className="size-4" /> Open in graph
              </Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof ListTree;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-card p-4">
      <h2 className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span className="flex size-8 items-center justify-center rounded-md bg-muted">
          <Icon className="size-4 text-primary" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
