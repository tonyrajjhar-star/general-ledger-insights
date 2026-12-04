import { useEffect, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Compass,
  Sparkles,
  Star,
  History,
  Globe2,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  CircleHelp,
  LogOut,
  UserCircle2,
  Layers,
  BookOpen,
  FileSearch,
  AppWindow,
  Boxes,
} from "lucide-react";
import { Logo } from "./Logo";
import { Icon3D } from "./Icon3D";
import { USER, DOMAINS, RECENT_APPS, FOCUS_AREAS } from "@/lib/bankx-data";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Explore the Bank", icon: Compass },
  { to: "/discover", label: "Discover Knowledge", icon: Sparkles },
  { to: "/meridian", label: "Meridian workspace", icon: Globe2 },
] as const;
const FUTURE = [
  { label: "My Watchlist", icon: Star },
  { label: "Recent Explorations", icon: History },
];

export function Shell({ children }: { children: ReactNode }): ReactElement {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-background bg-aurora">

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl md:px-6">
          <Link to="/dashboard" aria-label="BANKX home" className="shrink-0">
            <Logo />
          </Link>
          <div className="ml-auto flex items-center gap-1.5">
            <Notifications />
            <Help />
            <UserMenu />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}

function Notifications() {
  const items = [
    { t: "Meridian health index dropped to 49", d: "Critical · 2h ago" },
    { t: "New ServiceNow source connected", d: "Ops & Infra · Yesterday" },
    { t: "Retail Banking coverage reached 86%", d: "Knowledge · 2 days ago" },
  ];
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Notifications"
        className="relative flex size-10 items-center justify-center rounded-xl hover:bg-muted"
      >
        <Icon3D icon={Bell} size="sm" tone="primarySoft" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b border-border px-4 py-3 text-sm font-semibold">Notifications</div>
        {items.map((i) => (
          <div key={i.t} className="border-b border-border px-4 py-3 last:border-0">
            <p className="text-sm">{i.t}</p>
            <p className="text-xs text-muted-foreground">{i.d}</p>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function Help() {
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Help and guidance"
        className="flex size-10 items-center justify-center rounded-xl hover:bg-muted"
      >
        <Icon3D icon={CircleHelp} size="sm" tone="primarySoft" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 space-y-3 text-sm">
        <p className="font-semibold">Guidance</p>
        <p className="text-muted-foreground">
          Start with <b className="text-foreground">Explore the Bank</b> to browse domains, or{" "}
          <b className="text-foreground">Discover Knowledge</b> to ask a question in plain language.
        </p>
        <p className="text-muted-foreground">
          Press <kbd className="rounded border border-border px-1 font-mono text-xs">⌘K</kbd>{" "}
          anywhere to search.
        </p>
      </PopoverContent>
    </Popover>
  );
}

function UserMenu() {
  const navigate = useNavigate();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 hover:bg-muted">
        <span className="flex size-8 items-center justify-center rounded-lg bg-signal text-xs font-bold text-primary-foreground">
          {USER.initials}
        </span>
        <span className="hidden text-left leading-tight xl:block">
          <span className="block text-sm font-medium">{USER.name}</span>
          <span className="block text-[11px] text-muted-foreground">{USER.role}</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="font-medium">{USER.name}</p>
          <p className="text-xs text-muted-foreground">role: {USER.role}</p>
          <p className="text-xs text-muted-foreground">dept: {USER.department}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserCircle2 className="size-4" /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            void navigate({ to: "/" });
          }}
        >
          <LogOut className="size-4" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function GlobalSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const navigate = useNavigate();
  const go = (to: "/dashboard" | "/discover" | "/meridian"): void => {
    onOpenChange(false);
    void navigate({ to });
  };
  const subs = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ ...s, domain: d.name })));
  const sources = DOMAINS.flatMap((d) => d.sources ?? []);
  const modules = FOCUS_AREAS.find((f) => f.id === "modules")?.subsections ?? [];
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search across BANKX…" />
      <CommandList>
        <CommandEmpty>
          No matches. Try a domain name, application ID such as GLPOST01, or a topic.
        </CommandEmpty>
        <CommandGroup heading="Domains">
          {DOMAINS.map((d) => (
            <CommandItem
              key={d.id}
              onSelect={() => {
                go("/dashboard");
              }}
            >
              <Icon3D icon={d.icon} size="xs" tone="primarySoft" /> {d.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Subdomains">
          {subs.map((s) => (
            <CommandItem
              key={s.id}
              onSelect={() => {
                go(s.to ?? "/dashboard");
              }}
            >
              <Icon3D icon={Layers} size="xs" tone="primarySoft" /> {s.name}
              <span className="ml-auto text-xs text-muted-foreground">{s.domain}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Applications">
          {RECENT_APPS.map((a) => (
            <CommandItem
              key={a.id}
              onSelect={() => {
                go("/discover");
              }}
            >
              <Icon3D icon={AppWindow} size="xs" tone="primarySoft" /> {a.name}
              <span className="ml-auto font-mono text-xs text-muted-foreground">{a.code}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Modules">
          {modules.map((m) => (
            <CommandItem
              key={m}
              onSelect={() => {
                go("/meridian");
              }}
            >
              <Icon3D icon={Boxes} size="xs" tone="primarySoft" /> {m}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Knowledge articles">
          {["Application Health Index explained", "Settlement to ledger flow"].map((k) => (
            <CommandItem
              key={k}
              onSelect={() => {
                go("/meridian");
              }}
            >
              <Icon3D icon={BookOpen} size="xs" tone="primarySoft" /> {k}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Evidence sources">
          {sources.map((s) => (
            <CommandItem
              key={s.id}
              onSelect={() => {
                go("/dashboard");
              }}
            >
              <Icon3D icon={FileSearch} size="xs" tone="primarySoft" /> {s.name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function PageHeader({
  crumbs,
  title,
  description,
  actions,
  titleClassName,
}: {
  crumbs?: Array<{ label: string; to?: "/dashboard" | "/discover" | "/meridian" }>;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
  titleClassName?: string;
}): ReactElement {
  return (
    <div className="mb-8">
      {crumbs && (
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <span className="opacity-50">/</span>}
              {c.to ? (
                <Link to={c.to} className="hover:text-primary">
                  {c.label}
                </Link>
              ) : (
                <span className="text-foreground">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:flex sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className={cn("font-display text-2xl font-semibold md:text-3xl", titleClassName)}>
            {title}
          </h1>
          {description !== undefined && description.length > 0 && (
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {actions}
      </div>
    </div>
  );
}
