import { useId } from "react";
import type { ReactElement } from "react";

export function LogoMark({ className = "size-10" }: { className?: string }): ReactElement {
  const gradientId = useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
  const frameGradient = `${gradientId}-frame`;
  const topGradient = `${gradientId}-top`;
  const leftGradient = `${gradientId}-left`;
  const rightGradient = `${gradientId}-right`;
  const sheenGradient = `${gradientId}-sheen`;

  return (
    <svg viewBox="0 0 80 80" className={`bankx-mark ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={frameGradient} x1="8" y1="4" x2="72" y2="76" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sidebar)" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity=".72" />
        </linearGradient>
        <linearGradient id={topGradient} x1="18" y1="14" x2="58" y2="39" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--logo-top)" />
          <stop offset="1" stopColor="var(--warning)" />
        </linearGradient>
        <linearGradient id={leftGradient} x1="15" y1="28" x2="40" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--logo-left)" />
          <stop offset="1" stopColor="var(--primary)" />
        </linearGradient>
        <linearGradient id={rightGradient} x1="43" y1="39" x2="65" y2="61" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--logo-right)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <linearGradient id={sheenGradient} x1="18" y1="8" x2="58" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sidebar-foreground)" stopOpacity=".24" />
          <stop offset=".48" stopColor="var(--sidebar-foreground)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="78"
        height="78"
        rx="20"
        fill={`url(#${frameGradient})`}
        stroke="var(--logo-right)"
        strokeOpacity=".42"
      />
      <rect x="4" y="4" width="72" height="72" rx="17" fill={`url(#${sheenGradient})`} />
      <path
        d="M12 24C22 9 48 5 65 17"
        fill="none"
        stroke="var(--sidebar-foreground)"
        strokeOpacity=".2"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <g className="bankx-mark__cube">
        <path d="M40 12 67 26 40 40 13 26Z" fill={`url(#${topGradient})`} />
        <path d="M13 26 40 40 40 68 13 54Z" fill={`url(#${leftGradient})`} />
        <path d="M67 26 40 40 40 68 67 54Z" fill={`url(#${rightGradient})`} />
        <path d="M40 40V68" fill="none" stroke="var(--sidebar)" strokeOpacity=".36" strokeWidth="2" />
        <path
          d="M24 32 40 40 56 32"
          fill="none"
          stroke="var(--sidebar)"
          strokeOpacity=".24"
          strokeWidth="1.5"
        />
        <path
          d="M40 13 65 26 40 39 15 26Z"
          fill="none"
          stroke="var(--sidebar-foreground)"
          strokeOpacity=".28"
          strokeWidth="1"
        />
      </g>
      <circle className="bankx-mark__spark" cx="64" cy="16" r="2.4" fill="var(--logo-top)" />
    </svg>
  );
}

export function Logo({
  compact = false,
  inverse = false,
}: {
  compact?: boolean;
  inverse?: boolean;
}): ReactElement {
  return (
    <div className="bankx-logo flex items-center gap-3">
      <LogoMark />
      {!compact && (
        <div className="bankx-logo__wordmark leading-tight">
          <div
            className={`bankx-logo__name font-display text-xl font-bold tracking-tight ${inverse ? "text-sidebar-foreground" : "text-foreground"}`}
          >
            BANK<span className="bankx-logo__x">X</span>
          </div>
          <div
            className={`bankx-logo__tagline text-[9px] font-semibold uppercase tracking-[0.19em] ${inverse ? "text-sidebar-foreground/70" : "text-muted-foreground"}`}
          >
            Connected Intelligence
          </div>
        </div>
      )}
    </div>
  );
}
