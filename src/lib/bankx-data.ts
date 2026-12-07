import type { LucideIcon } from "lucide-react";
import {
  HandCoins,
  Landmark,
  Gem,
  Building2,
  Briefcase,
  Users,
  Smartphone,
  ArrowLeftRight,
  Server,
  ShieldCheck,
  GitBranch,
  Activity,
  Ticket,
  Database,
  Layers,
  Globe2,
  BookOpen,
  Percent,
  ClipboardList,
  Repeat,
  Scale,
  Calculator,
  House,
  WalletCards,
  BadgeCheck,
  Lightbulb,
  PieChart,
  Wallet,
  Store,
  Handshake,
  Ship,
  Banknote,
  FileBarChart,
  Headphones,
  Send,
  CreditCard,
  FileCheck2,
  ShieldAlert,
} from "lucide-react";

export type Coverage = "High" | "Medium" | "Low";

export interface Subdomain {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  to?: "/meridian";
}
export interface Source {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}
export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  coverage: Coverage;
  coveragePct: number;
  category: "Business" | "Enablement" | "Control";
  subdomains: Array<Subdomain>;
  sources?: Array<Source>;
  updated: string;
}

export const USER = {
  name: "Stevens J",
  initials: "SJ",
  role: "Operations Manager",
  department: "Operations & Service",
};

export const PORTFOLIOS = ["Retail Banking", "Commercial Banking", "Wealth", "Payments"] as const;
export type Portfolio = (typeof PORTFOLIOS)[number];

const SUBDOMAIN_ICONS: Record<string, LucideIcon> = {
  Mortgages: House,
  "Personal Loans": WalletCards,
  "Credit Decisioning": BadgeCheck,
  Advisory: Lightbulb,
  "Portfolio Management": PieChart,
  "Cash Management": Wallet,
  "SME Banking": Store,
  "Syndicated Loans": Handshake,
  "Trade Finance": Ship,
  Payroll: Banknote,
  "Financial Reporting": FileBarChart,
  Mobile: Smartphone,
  "Contact Centre": Headphones,
  Branch: Building2,
  "Domestic Payments": Send,
  "Cross-border": Globe2,
  Cards: CreditCard,
  "Regulatory Reporting": FileCheck2,
  "Operational Risk": ShieldAlert,
};

const placeholderSubs = (prefix: string, names: Array<string>): Array<Subdomain> =>
  names.map((n) => ({
    id: `${prefix}-${n.toLowerCase().replaceAll(/\W+/gu, "-")}`,
    name: n,
    description: "Knowledge pathway being prepared for this subdomain.",
    icon: SUBDOMAIN_ICONS[n] ?? Layers,
  }));

export const DOMAINS: Array<Domain> = [
  {
    id: "customer-lending",
    name: "Customer Lending",
    icon: HandCoins,
    category: "Business",
    coverage: "Medium",
    coveragePct: 64,
    updated: "2 days ago",
    description: "Personal loans, mortgages and credit decisioning journeys.",
    subdomains: placeholderSubs("cl", ["Mortgages", "Personal Loans", "Credit Decisioning"]),
  },
  {
    id: "retail-banking",
    name: "Retail Banking",
    icon: Landmark,
    category: "Business",
    coverage: "High",
    coveragePct: 86,
    updated: "Today",
    description: "Core retail accounts, ledgers and everyday digital banking.",
    subdomains: [
      {
        id: "meridian",
        name: "Meridian",
        icon: Globe2,
        to: "/meridian",
        description: "Retail banking core: ledger posting, trade order and settlement services.",
      },
      {
        id: "digital-bank",
        name: "Digital Bank",
        icon: Smartphone,
        description: "Mobile and web banking experiences for retail customers.",
      },
    ],
  },
  {
    id: "wealth",
    name: "Wealth",
    icon: Gem,
    category: "Business",
    coverage: "Medium",
    coveragePct: 58,
    updated: "5 days ago",
    description: "Advisory, portfolio management and private banking services.",
    subdomains: placeholderSubs("w", ["Advisory", "Portfolio Management"]),
  },
  {
    id: "commercial-banking",
    name: "Commercial Banking",
    icon: Building2,
    category: "Business",
    coverage: "Medium",
    coveragePct: 61,
    updated: "3 days ago",
    description: "Business accounts, cash management and SME services.",
    subdomains: placeholderSubs("cb", ["Cash Management", "SME Banking"]),
  },
  {
    id: "corporate-lending",
    name: "Corporate Lending",
    icon: Briefcase,
    category: "Business",
    coverage: "Low",
    coveragePct: 32,
    updated: "1 week ago",
    description: "Syndicated loans, trade finance and structured credit.",
    subdomains: placeholderSubs("col", ["Syndicated Loans", "Trade Finance"]),
  },
  {
    id: "hr-finance",
    name: "HR & Finance",
    icon: Users,
    category: "Enablement",
    coverage: "Medium",
    coveragePct: 55,
    updated: "4 days ago",
    description: "People systems, financial control and reporting.",
    subdomains: placeholderSubs("hr", ["Payroll", "Financial Reporting"]),
  },
  {
    id: "channels",
    name: "Channels",
    icon: Smartphone,
    category: "Enablement",
    coverage: "High",
    coveragePct: 78,
    updated: "Yesterday",
    description: "Branch, contact centre, mobile and web customer channels.",
    subdomains: placeholderSubs("ch", ["Mobile", "Contact Centre", "Branch"]),
  },
  {
    id: "payments",
    name: "Payments",
    icon: ArrowLeftRight,
    category: "Business",
    coverage: "High",
    coveragePct: 81,
    updated: "Today",
    description: "Domestic, cross-border and card payment processing.",
    subdomains: placeholderSubs("p", ["Domestic Payments", "Cross-border", "Cards"]),
  },
  {
    id: "ops-infra",
    name: "Ops & Infra",
    icon: Server,
    category: "Enablement",
    coverage: "High",
    coveragePct: 74,
    updated: "Today",
    description: "Connected engineering and operations knowledge sources.",
    subdomains: [
      { id: "ops-github", name: "GitHub", icon: GitBranch, description: "Source code, repositories and change history" },
      { id: "ops-apm", name: "APM", icon: Activity, description: "Application performance and availability telemetry" },
      { id: "ops-servicenow", name: "ServiceNow", icon: Ticket, description: "Incidents, problems and change records" },
      { id: "ops-cmdb", name: "CMDB", icon: Database, description: "Configuration items and service dependencies" },
    ],
    sources: [
      {
        id: "github",
        name: "GitHub",
        icon: GitBranch,
        description: "Source code, repositories and change history",
      },
      {
        id: "apm",
        name: "APM",
        icon: Activity,
        description: "Application performance and availability telemetry",
      },
      {
        id: "servicenow",
        name: "ServiceNow",
        icon: Ticket,
        description: "Incidents, problems and change records",
      },
      {
        id: "cmdb",
        name: "CMDB",
        icon: Database,
        description: "Configuration items and service dependencies",
      },
    ],
  },
  {
    id: "risk-compliance",
    name: "Global Risk and Compliance",
    icon: ShieldCheck,
    category: "Control",
    coverage: "Medium",
    coveragePct: 52,
    updated: "6 days ago",
    description: "Regulatory obligations, controls and operational risk.",
    subdomains: placeholderSubs("rc", ["Regulatory Reporting", "Operational Risk"]),
  },
];

export interface AppRef {
  id: string;
  name: string;
  code: string;
  icon: LucideIcon;
  domain: string;
}
export const RECENT_APPS: Array<AppRef> = [
  {
    id: "gl",
    name: "General Ledger Posting Service",
    code: "GLPOST01",
    icon: BookOpen,
    domain: "Retail Banking",
  },
  {
    id: "ip",
    name: "Interest Posting Service Ledger Posting Service",
    code: "INPOSTT2",
    icon: Percent,
    domain: "Retail Banking",
  },
  {
    id: "tom",
    name: "Trade Order Management",
    code: "TROR01",
    icon: ClipboardList,
    domain: "Retail Banking",
  },
  {
    id: "ts",
    name: "Trade Settlement Service",
    code: "RECON001",
    icon: Repeat,
    domain: "Retail Banking",
  },
  {
    id: "tax",
    name: "Tax Computation Service",
    code: "TAXCALC",
    icon: Calculator,
    domain: "HR & Finance",
  },
];
export const RECON_ICON = Scale;

export const SUGGESTED_QUESTIONS = [
  "Settlement entries to the ledger",
  "Where is WS-BUS-DATE used?",
  "Reconciliation breaks",
  "Tax on interest",
];

export interface FocusArea {
  id: string;
  name: string;
  subsections: Array<string>;
}
export const FOCUS_AREAS: Array<FocusArea> = [
  {
    id: "summary",
    name: "Application Summary",
    subsections: ["Overview", "Ownership & Stewardship", "Key Capabilities"],
  },
  {
    id: "health",
    name: "Application Health Index",
    subsections: [
      "Application Summary",
      "Business & Lifestyle",
      "Reliability & Availability",
      "User Experience",
      "Cost & Efficiency",
      "Technical Footprint",
      "Modernisation Outlook",
      "Module – General Ledger",
      "Module – Trade Order",
    ],
  },
  {
    id: "business",
    name: "Business Summary",
    subsections: ["Business Purpose", "Key Processes", "Stakeholders"],
  },
  {
    id: "technical",
    name: "Technical Footprint",
    subsections: ["Architecture", "Integrations", "Infrastructure"],
  },
  {
    id: "modernisation",
    name: "Modernisation Outlook",
    subsections: ["Current State", "Target State", "Roadmap Options"],
  },
  {
    id: "modules",
    name: "Explore Modules",
    subsections: ["Module – General Ledger", "Module – Trade Order", "Module – Trade Settlement"],
  },
];

export const HEALTH_TREND = [
  { w: "W1", index: 69, run: 84, change: 60, econ: 70 },
  { w: "W2", index: 70, run: 85, change: 61, econ: 71 },
  { w: "W3", index: 69, run: 83, change: 60, econ: 70 },
  { w: "W4", index: 71, run: 84, change: 59, econ: 71 },
  { w: "W5", index: 71, run: 82, change: 58, econ: 72 },
  { w: "W6", index: 70, run: 83, change: 58, econ: 72 },
  { w: "W7", index: 69, run: 83, change: 57, econ: 72 },
  { w: "W8", index: 49, run: 81, change: 56, econ: 72 },
  { w: "W9", index: 49, run: 82, change: 56, econ: 72 },
  { w: "W10", index: 49, run: 82, change: 56, econ: 72 },
  { w: "W11", index: 49, run: 81, change: 56, econ: 72 },
  { w: "W12", index: 49, run: 82, change: 56, econ: 72 },
  { w: "W13", index: 49, run: 82, change: 56, econ: 72 },
];

export const WHY_CRITICAL = [
  {
    title: "Service average 68.8",
    body: "Its services average 68.8, which on its own would be At risk.",
  },
  {
    title: "Repeat major incident",
    body: "settlement-core (Tier 1): 5 SEV1/SEV2 incidents from the same root cause in 90 days. This caps the score at 49.",
  },
  {
    title: "Availability SLO missed",
    body: "settlement-core (Tier 1): availability 99.898% vs 99.9% target (30 days). This caps the score at 69.",
  },
  {
    title: "Lowest cap applies",
    body: "The lowest cap applies, so the index is 49, which is below 50: Critical.",
  },
];
