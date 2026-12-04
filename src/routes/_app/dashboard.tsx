import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, LayoutGrid, List, Plug, Search } from "lucide-react";
import { DOMAINS, USER } from "@/lib/bankx-data";
import type { Domain } from "@/lib/bankx-data";
import { Pathways } from "@/components/bankx/Pathways";
import { Icon3D } from "@/components/bankx/Icon3D";
import { PageHeader } from "@/components/bankx/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Explore the Bank · BANKX Connected Intelligence" },
      { name: "description", content: "Explore banking domains and their application pathways." },
      { property: "og:title", content: "Explore the Bank · BANKX" },
      { property: "og:description", content: "Browse banking domains and application pathways." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"map" | "list">("map");
  const [page, setPage] = useState(0);

  const domains = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return DOMAINS.filter((domain) => {
      const searchable =
        `${domain.name} ${domain.description} ${domain.subdomains.map((subdomain) => subdomain.name).join(" ")} ${(domain.sources ?? []).map((source) => source.name).join(" ")}`.toLowerCase();
      return normalizedQuery.length === 0 || searchable.includes(normalizedQuery);
    });
  }, [query]);

  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader
        titleClassName="text-[15px] md:text-[19px]"
        title={
          <>
            Good morning, <span className="text-signal">{USER.name}</span>
          </>
        }
        description="Explore domains, applications and operational knowledge."
      />
      <Pathways active="explore" />

      <section
        className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
        aria-label="Domain search and view"
      >
        <div className="relative min-w-0 flex-1">
          <Icon3D icon={Search} size="xs" tone="neutral" className="absolute left-2.5 top-1/2 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            placeholder="Search domains, subdomains or sources…"
            aria-label="Search domains"
            className="h-11 pl-10"
          />
        </div>
        <div
          className="flex gap-1 self-start rounded-lg border border-border p-1 sm:self-auto"
          role="group"
          aria-label="Domain view"
        >
          <Button
            type="button"
            variant={view === "map" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => {
              setView("map");
            }}
            aria-pressed={view === "map"}
          >
            <Icon3D icon={LayoutGrid} size="xs" tone={view === "map" ? "primary" : "neutral"} className="size-5" glyphClassName="size-3" /> Tiles
          </Button>
          <Button
            type="button"
            variant={view === "list" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => {
              setView("list");
            }}
            aria-pressed={view === "list"}
          >
            <Icon3D icon={List} size="xs" tone={view === "list" ? "primary" : "neutral"} className="size-5" glyphClassName="size-3" /> List
          </Button>
        </div>
      </section>

      <section className="mt-5" aria-label="Bank domains">
        <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
            {domains.length}
          </span>
          <span>
            {domains.length === DOMAINS.length
              ? `${domains.length === 1 ? "domain" : "domains"} displayed`
              : `of ${DOMAINS.length} domains displayed`}
          </span>
        </div>
        {domains.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-10 text-center">
            <p className="font-medium">No domains match that search.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a broader term such as “ledger”.
            </p>
          </div>
        ) : view === "map" ? (
          <TilePager domains={domains} page={page} setPage={setPage} />
        ) : (
          <div className="overflow-hidden rounded-lg border border-border">
            {domains.map((domain) => (
              <div
                key={domain.id}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-b border-border px-4 py-3 last:border-0 sm:grid-cols-[auto_minmax(0,1fr)_auto]"
              >
                <Icon3D icon={domain.icon} size="lg" tone="primarySoft" />
                <div className="min-w-0">
                  <p className="font-medium">{domain.name}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {domain.subdomains.map((subdomain) => (
                      <SubdomainChip key={subdomain.id} subdomain={subdomain} />
                    ))}
                  </div>
                </div>
                <SubdomainCount count={domain.subdomains.length} />
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

function SubdomainChip({ subdomain }: { subdomain: Domain["subdomains"][number] }) {
  const cls =
    "inline-flex max-w-full items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-1 text-xs font-medium text-foreground transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary";
  const inner = (
    <>
      <Icon3D icon={subdomain.icon} size="xs" tone="primarySoft" className="size-5" glyphClassName="size-3" />
      <span className="truncate">{subdomain.name}</span>
      {subdomain.to !== undefined && <ArrowUpRight className="size-3.5 shrink-0" />}
    </>
  );
  return subdomain.to !== undefined ? (
    <Link to={subdomain.to} className={cls}>
      {inner}
    </Link>
  ) : (
    <button
      type="button"
      className={cls}
      onClick={() => {
        toast.info(`${subdomain.name} page is being prepared.`);
      }}
    >
      {inner}
    </button>
  );
}

function SubdomainCount({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
      <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
        {count}
      </span>
      {count === 1 ? "subdomain" : "subdomains"}
    </span>
  );
}

function DomainTile({ domain }: { domain: Domain }) {
  return (
    <article
      aria-label={domain.name}
      className="flex h-full min-h-28 flex-col rounded-xl border border-border bg-linear-to-b from-card to-muted/40 p-3 shadow-[0_1px_0_0_rgb(255_255_255/0.6)_inset,0_6px_14px_-6px_rgb(0_0_0/0.25)] transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_1px_0_0_rgb(255_255_255/0.6)_inset,0_10px_20px_-8px_rgb(0_0_0/0.3)]"
    >
      <Icon3D icon={domain.icon} size="md" tone="primary" />
      <h3 className="mt-2 text-sm font-semibold">{domain.name}</h3>
      <p className="mt-0.5 line-clamp-2 text-[11px] text-muted-foreground">{domain.description}</p>
      {domain.subdomains.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {domain.subdomains.map((subdomain) => (
            <SubdomainChip key={subdomain.id} subdomain={subdomain} />
          ))}
        </div>
      )}
      <div className="mt-auto pt-2.5">
        <SubdomainCount count={domain.subdomains.length} />
      </div>
    </article>
  );
}

const PAGE_SIZE = 6;

function TilePager({
  domains,
  page,
  setPage,
}: {
  domains: Domain[];
  page: number;
  setPage: (page: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(domains.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = domains.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);
  return (
    <div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((domain) => (
          <DomainTile key={domain.id} domain={domain} />
        ))}
      </div>
      {pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3" aria-label="Domain pages">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous domains"
            disabled={current === 0}
            onClick={() => {
              setPage(current - 1);
            }}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: pages }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Page ${index + 1}`}
                aria-current={index === current}
                onClick={() => {
                  setPage(index);
                }}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === current ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/50",
                )}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {current + 1} / {pages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next domains"
            disabled={current >= pages - 1}
            onClick={() => {
              setPage(current + 1);
            }}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
