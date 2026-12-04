import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Globe2, Star, StarOff, Clock, Search, ChevronLeft, ChevronRight, ChevronDown, Activity, Briefcase, Cpu, Rocket, Boxes,
  FileText, Github, Ticket, Database, Lightbulb, Link2, UserCog, Building, LayoutDashboard, ShieldAlert, PanelLeftClose, PanelLeftOpen,
} from "lucide-react";
import { FOCUS_AREAS, WHY_CRITICAL, USER } from "@/lib/bankx-data";
import { useApp } from "@/components/bankx/app-context";
import { Icon3D } from "@/components/bankx/Icon3D";
import { PageHeader } from "@/components/bankx/Shell";
import { HealthTrend, ArchitectureMap } from "@/components/bankx/MeridianVisuals";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/meridian")({
  head: () => ({
    meta: [
      { title: "Meridian · Application Intelligence · BANKX" },
      { name: "description", content: "Meridian application-intelligence workspace for Retail Banking." },
      { property: "og:title", content: "Meridian · Application Intelligence" },
      { property: "og:description", content: "Meridian application-intelligence workspace for Retail Banking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Meridian,
});

const AREA_ICONS: Record<string, typeof Activity> = { summary: LayoutDashboard, health: Activity, business: Briefcase, technical: Cpu, modernisation: Rocket, modules: Boxes };

function Meridian() {
  const { portfolio, followed, toggleFollow } = useApp();
  const [area, setArea] = useState("health");
  const [sub, setSub] = useState("Application Summary");
  const [find, setFind] = useState("");
  const [railOpen, setRailOpen] = useState(true);
  const isFollowing = followed.has("meridian");

  const flat = useMemo(() => FOCUS_AREAS.flatMap((a) => a.subsections.map((s) => ({ area: a.id, areaName: a.name, sub: s }))), []);
  const idx = flat.findIndex((f) => f.area === area && f.sub === sub);
  const prev = flat[idx - 1];
  const next = flat[idx + 1];
  const go = (f?: { area: string; sub: string }) => { if (f) { setArea(f.area); setSub(f.sub); } };
  const areaObj = FOCUS_AREAS.find((a) => a.id === area);

  const matches = find ? flat.filter((f) => `${f.areaName} ${f.sub}`.toLowerCase().includes(find.toLowerCase())) : [];

  const follow = () => {
    const now = toggleFollow("meridian");
    toast.success(now ? "Following Meridian — it will appear in My Watchlist when available" : "You unfollowed Meridian");
  };

  return (
    <div className="mx-auto max-w-[1500px]">
      <PageHeader
        crumbs={[{ label: "Explore the Bank", to: "/dashboard" }, { label: "Retail Banking", to: "/dashboard" }, { label: "Meridian" }]}
        title={<span className="flex items-center gap-2"><Icon3D icon={Globe2} size="sm" tone="primary" />Meridian</span>}
        titleClassName="text-[15px] md:text-[19px]"
        description="Retail banking core — application intelligence across health, business, technology and modernisation."
      />



      <div className={cn("mt-4 grid gap-6 transition-all", railOpen ? "lg:grid-cols-[240px_minmax(0,1fr)]" : "lg:grid-cols-[64px_minmax(0,1fr)]")}>
        {/* Intelligence rail */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          {!railOpen ? (
            <div className="glass flex flex-col items-center gap-1 rounded-2xl p-2">
              <button onClick={() => setRailOpen(true)} aria-label="Expand application menu" title="Expand menu"
                className="flex size-10 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted/50 hover:text-foreground">
                <Icon3D icon={PanelLeftOpen} size="sm" tone="neutral" />
              </button>
              <span className="my-1 h-px w-8 bg-border" />
              {FOCUS_AREAS.map((a) => {
                const Icon = AREA_ICONS[a.id] ?? Boxes;
                return (
                  <button key={a.id} onClick={() => { setArea(a.id); setSub(a.subsections[0] ?? ""); }} aria-label={a.name} title={a.name}
                    className={cn("flex size-10 items-center justify-center rounded-xl", a.id === area ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground")}>
                    <Icon3D icon={Icon} size="sm" tone={a.id === area ? "primary" : "neutral"} />
                  </button>
                );
              })}
            </div>
          ) : (
          <div className="glass rounded-2xl p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Application menu</span>
                <span className="flex gap-1.5 text-[11px] text-muted-foreground">
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 font-semibold text-primary">{FOCUS_AREAS.length} menus</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 font-semibold text-foreground">{flat.length} sub-menus</span>
                </span>
              </span>
              <button onClick={() => setRailOpen(false)} aria-label="Collapse application menu" title="Collapse menu"
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground">
                <Icon3D icon={PanelLeftClose} size="xs" tone="neutral" className="size-5" glyphClassName="size-3" />
              </button>
            </div>
            <div className="relative">
              <Icon3D icon={Search} size="xs" tone="neutral" className="absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search within Meridian" aria-label="Search within Meridian"
                className="h-10 w-full rounded-xl border border-border bg-background/60 pl-9 pr-3 text-sm outline-hidden focus:border-primary/60" />
            </div>
            {find && (
              <div className="mt-2 space-y-1">
                {matches.length === 0 && <p className="px-2 py-2 text-xs text-muted-foreground">No sections match “{find}”.</p>}
                {matches.slice(0, 8).map((m) => (
                  <button key={m.area + m.sub} onClick={() => { go(m); setFind(""); }} className="block w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-muted/50">
                    {m.sub}<span className="block text-[11px] text-muted-foreground">{m.areaName}</span>
                  </button>
                ))}
              </div>
            )}
            <nav className="mt-3 space-y-1" aria-label="Focus area navigator">
              {FOCUS_AREAS.map((a) => {
                const Icon = AREA_ICONS[a.id] ?? Boxes;
                return (
                  <Collapsible key={a.id} open={a.id === area} onOpenChange={(o) => { if (o) { setArea(a.id); setSub(a.subsections[0] ?? ""); } }}>
                    <CollapsibleTrigger className={cn("flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm", a.id === area ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                      <Icon3D icon={Icon} size="xs" tone={a.id === area ? "primary" : "neutral"} /> <span className="flex-1 truncate text-left">{a.name}</span>
                      <span aria-label={`${a.subsections.length} sub-menus`} className={cn("inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold", a.id === area ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{a.subsections.length}</span>
                      <ChevronDown className={cn("size-4 transition", a.id === area && "rotate-180")} />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <ul className="mb-2 ml-5 border-l border-border pl-2">
                        {a.subsections.map((s) => {
                          const on = a.id === area && s === sub;
                          return (
                            <li key={s}>
                              <button onClick={() => setSub(s)} aria-current={on ? "page" : undefined}
                                className={cn("relative block w-full rounded-lg px-3 py-1.5 text-left text-[13px]", on ? "bg-primary/15 font-medium text-primary" : "text-muted-foreground hover:bg-muted/40 hover:text-foreground")}>
                                {on && <span className="absolute -left-[9px] top-1/2 h-4 w-0.5 -translate-y-1/2 rounded bg-primary" />}
                                {s}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </nav>
          </div>
          )}
        </aside>

        {/* Dominant content */}
        <article className="min-w-0 overflow-hidden rounded-3xl border border-border bg-card">
          <SectionContent area={area} areaName={areaObj?.name ?? ""} sub={sub} isFollowing={isFollowing} onFollow={follow} />
          <div className="grid grid-cols-2 gap-px border-t border-border bg-border">
            <button disabled={!prev} onClick={() => go(prev)} className="flex items-center gap-3 bg-card p-5 text-left hover:bg-muted/40 disabled:opacity-40">
              <ChevronLeft className="size-5 shrink-0" /><span className="min-w-0"><span className="block text-[11px] uppercase tracking-wider text-muted-foreground">Previous</span><span className="block truncate text-sm font-medium">{prev?.sub ?? "—"}</span></span>
            </button>
            <button disabled={!next} onClick={() => go(next)} className="flex items-center justify-end gap-3 bg-card p-5 text-right hover:bg-muted/40 disabled:opacity-40">
              <span className="min-w-0"><span className="block text-[11px] uppercase tracking-wider text-muted-foreground">Next</span><span className="block truncate text-sm font-medium">{next?.sub ?? "—"}</span></span><ChevronRight className="size-5 shrink-0" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

function SectionContent({ area, areaName, sub, isFollowing, onFollow }: { area: string; areaName: string; sub: string; isFollowing: boolean; onFollow: () => void }) {
  const [open, setOpen] = useState(false);
  const isHealthSummary = area === "health" && sub === "Application Summary";
  const highlight = sub.includes("General Ledger") ? "GLPOST01" : sub.includes("Trade Order") ? "TROR01" : sub.includes("Settlement") ? "TRDSETL1" : "SETLFILE";
  const metrics = isHealthSummary
    ? [{ l: "Run health", v: "82", t: "Watch", c: "text-warning" }, { l: "Change health", v: "56", t: "At risk", c: "text-destructive" }, { l: "Economic & strategic", v: "72", t: "Watch", c: "text-warning" }, { l: "Services", v: "6", t: "Tier 1: 2", c: "text-muted-foreground" }]
    : [{ l: "Linked services", v: "6", t: "in scope", c: "text-muted-foreground" }, { l: "Open incidents", v: "3", t: "last 30 days", c: "text-warning" }, { l: "Evidence items", v: "24", t: "4 sources", c: "text-muted-foreground" }, { l: "Coverage", v: "86%", t: "High", c: "text-success" }];

  return (
    <div>
      <div className="relative border-b border-sidebar-border bg-sidebar p-6 text-sidebar-foreground md:p-8">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">{areaName}</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{sub}</h2>
            {isHealthSummary && (
              <div className="flex items-center gap-4 rounded-2xl border border-destructive/40 bg-destructive/10 px-5 py-3">
                <span className="font-display text-5xl font-bold text-destructive">49</span>
                <span className="text-sm"><span className="block font-semibold text-destructive">Critical</span><span className="block text-xs text-muted-foreground">▼ −20 vs 13 wk ago</span></span>
              </div>
            )}
          </div>
          <div className="mt-6 rounded-2xl border border-border bg-card p-4">
            {isHealthSummary ? (<><p className="mb-2 text-xs text-muted-foreground">13-week trend · health index vs component scores</p><HealthTrend /></>) : <ArchitectureMap highlight={highlight} />}
          </div>
        </div>
      </div>

      <div className="grid gap-10 p-6 md:p-10 2xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-8">
          <section>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Executive summary</h3>
            <p className="mt-3 font-display text-xl leading-relaxed">
              {isHealthSummary
                ? "Meridian's health index is 49 (Critical). A repeat major incident on settlement-core caps the score, despite its services averaging 68.8."
                : `This view summarises ${sub.toLowerCase()} for Meridian, drawing on code, telemetry, service records and configuration data.`}
            </p>
          </section>

          <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.l} className="bg-card p-4"><p className="text-xs text-muted-foreground">{m.l}</p><p className="mt-1 font-display text-2xl font-semibold">{m.v}</p><p className={cn("text-xs", m.c)}>{m.t}</p></div>
            ))}
          </section>

          {isHealthSummary && (
            <section>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Why 49 · Critical</h3>
              <ol className="mt-4 space-y-3">
                {WHY_CRITICAL.map((w, i) => (
                  <li key={w.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border p-4">
                    <span className={cn("flex size-8 items-center justify-center rounded-full font-display text-sm font-semibold", i === 3 ? "bg-destructive text-destructive-foreground" : "border border-destructive/50 text-destructive")}>{i + 1}</span>
                    <span><b>{w.title}.</b> <span className="text-muted-foreground">{w.body}</span></span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section>
            <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"><Icon3D icon={Lightbulb} size="xs" tone="accentSoft" className="size-5" glyphClassName="size-3" /> Key insights</h3>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
              <li className="border-l-2 border-primary pl-4">Settlement-to-ledger flow depends on a single batch file hand-off (SETLFILE).</li>
              <li className="border-l-2 border-primary pl-4">Tier 1 services carry the highest weight in the index; one capped service lowers the whole application.</li>
              <li className="border-l-2 border-primary pl-4">Placeholder insight — replace with validated findings for this section.</li>
            </ul>
          </section>

          <section>
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-2 text-sm font-medium text-primary">
              <ChevronDown className={cn("size-4 transition", open && "rotate-180")} /> {open ? "Hide" : "Read"} detailed description
            </button>
            {open && (
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>Meridian groups the retail banking core services: trade order capture, trade settlement, interest posting, tax computation and general ledger posting. Each service is scored on run, change and economic dimensions, and the application index is the weighted result subject to caps.</p>
                <p>Caps apply when a Tier 1 service breaches a hard threshold, such as a repeat major incident or a missed availability objective. The lowest applicable cap becomes the application's score.</p>
                <p className="text-xs italic">Illustrative content for layout purposes.</p>
              </div>
            )}
          </section>
        </div>

        <aside className="grid gap-6 sm:grid-cols-2 2xl:block 2xl:space-y-6">
          <div className="rounded-2xl border border-border p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold"><Icon3D icon={FileText} size="xs" tone="primarySoft" /> Evidence & provenance</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {[{ i: Github, l: "GitHub", d: "meridian/* · 4 repos" }, { i: Activity, l: "APM", d: "settlement-core SLO" }, { i: Ticket, l: "ServiceNow", d: "5 SEV1/SEV2 · 90 days" }, { i: Database, l: "CMDB", d: "6 configuration items" }].map((e) => (
                <li key={e.l} className="flex items-center gap-3"><Icon3D icon={e.i} size="xs" tone="neutral" /><span className="min-w-0"><span className="block">{e.l}</span><span className="block truncate text-xs text-muted-foreground">{e.d}</span></span></li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground"><Icon3D icon={Clock} size="xs" tone="neutral" className="size-5" glyphClassName="size-3" /> Last updated today, 09:40</p>
          </div>
          <div className="rounded-2xl border border-border p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold"><Icon3D icon={Boxes} size="xs" tone="primarySoft" /> Related applications</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {["GLPOST01", "TRDSETL1", "TROR01", "INPOSTT2", "TAXCALC"].map((c) => <span key={c} className="rounded-lg border border-border px-2 py-1 font-mono text-xs">{c}</span>)}
            </div>
          </div>
          <div className="rounded-2xl border border-border p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold"><Icon3D icon={Link2} size="xs" tone="primarySoft" /> Related knowledge</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/discover" className="hover:text-primary">Settlement entries to the ledger</Link></li>
              <li><Link to="/discover" className="hover:text-primary">How the health index is calculated</Link></li>
            </ul>
          </div>
          <button onClick={onFollow} className={cn("flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold", isFollowing ? "border border-accent/50 text-accent" : "bg-signal text-primary-foreground")}>
            {isFollowing ? <><StarOff className="size-4" /> Unfollow Meridian</> : <><Star className="size-4" /> Follow Meridian</>}
          </button>
        </aside>
      </div>
    </div>
  );
}
