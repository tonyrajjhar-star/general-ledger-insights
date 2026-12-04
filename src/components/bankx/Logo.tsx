import type { ReactElement } from "react";

export function LogoMark({ className = "size-9" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 80 80" className={`bankx-mark ${className}`} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="78"
        height="78"
        rx="18"
        fill="var(--sidebar)"
        stroke="var(--border)"
      />
      <path d="M40 12 67 26 40 40 13 26Z" fill="var(--logo-top)" />
      <path d="M13 26 40 40 40 68 13 54Z" fill="var(--logo-left)" />
      <path d="M67 26 40 40 40 68 67 54Z" fill="var(--logo-right)" />
      <path d="M40 40V68" fill="none" stroke="var(--sidebar)" strokeOpacity=".42" strokeWidth="2" />
      <path
        d="M24 32 40 40 56 32"
        fill="none"
        stroke="var(--sidebar)"
        strokeOpacity=".28"
        strokeWidth="1.5"
      />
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
    <div className="flex items-center gap-3">
      <LogoMark />
      {!compact && (
        <div className="leading-tight">
          <div
            className={`font-display text-lg font-bold tracking-tight ${inverse ? "text-sidebar-foreground" : "text-foreground"}`}
          >
            BANK<span className="text-signal">X</span>
          </div>
          <div
            className={`text-[10px] font-medium uppercase tracking-[0.22em] ${inverse ? "text-sidebar-foreground/65" : "text-muted-foreground"}`}
          >
            Connected Intelligence
          </div>
        </div>
      )}
    </div>
  );
}
