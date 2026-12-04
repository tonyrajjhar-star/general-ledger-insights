import type { ReactElement } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { HEALTH_TREND } from "@/lib/bankx-data";

export function HealthTrend(): ReactElement {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={HEALTH_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="w"
            stroke="var(--muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[40, 100]}
            stroke="var(--muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              fontSize: 12,
            }}
          />
          <ReferenceLine y={50} stroke="var(--destructive)" strokeDasharray="4 4" />
          <Line
            type="stepAfter"
            dataKey="index"
            name="Health index"
            stroke="var(--foreground)"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="run"
            name="Run"
            stroke="var(--chart-1)"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="change"
            name="Change"
            stroke="var(--chart-5)"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="econ"
            name="Econ & strategic"
            stroke="var(--chart-4)"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ArchitectureMap({ highlight }: { highlight: string }): ReactElement {
  const nodes = [
    { id: "TROR01", x: 90, y: 70, label: "Trade Order" },
    { id: "TRDSETL1", x: 300, y: 70, label: "Trade Settlement" },
    { id: "SETLFILE", x: 300, y: 190, label: "SETLFILE", file: true },
    { id: "GLPOST01", x: 520, y: 190, label: "General Ledger" },
    { id: "INPOSTT2", x: 520, y: 70, label: "Interest Posting" },
    { id: "TAXCALC", x: 720, y: 70, label: "Tax Computation" },
    { id: "LEDGER", x: 720, y: 190, label: "Core Ledger", file: true },
  ];
  const edges = [
    ["TROR01", "TRDSETL1"],
    ["TRDSETL1", "SETLFILE"],
    ["SETLFILE", "GLPOST01"],
    ["INPOSTT2", "GLPOST01"],
    ["INPOSTT2", "TAXCALC"],
    ["GLPOST01", "LEDGER"],
  ] as const;
  const get = (id: string) => nodes.find((n) => n.id === id);
  return (
    <svg
      viewBox="0 0 810 260"
      className="h-auto w-full"
      role="img"
      aria-label={`Meridian service map highlighting ${highlight}`}
    >
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0L10 5L0 10z" fill="var(--primary)" />
        </marker>
      </defs>
      {edges.map(([a, b]) => {
        const p = get(a);
        const q = get(b);
        if (p === undefined || q === undefined) {
          return null;
        }
        return (
          <line
            key={`${a}-${b}`}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            stroke="var(--primary)"
            strokeOpacity=".55"
            strokeWidth="1.5"
            markerEnd="url(#arr)"
            className="animate-dash"
          />
        );
      })}
      {nodes.map((n) => (
        <g key={n.id} transform={`translate(${n.x - 70} ${n.y - 26})`}>
          <rect
            width="140"
            height="52"
            rx={n.file === true ? 6 : 14}
            fill="var(--card)"
            stroke={n.id === highlight ? "var(--accent)" : "var(--border)"}
            strokeWidth={n.id === highlight ? 2 : 1}
          />
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fontSize="12"
            fill="var(--foreground)"
            fontFamily="var(--font-body)"
            fontWeight="600"
          >
            {n.label}
          </text>
          <text
            x="70"
            y="38"
            textAnchor="middle"
            fontSize="10"
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono-x)"
          >
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}
