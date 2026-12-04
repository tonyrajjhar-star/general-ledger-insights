import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Icon3DSize = "xs" | "sm" | "md" | "lg" | "xl";
export type Icon3DTone =
  | "primary"
  | "primarySoft"
  | "neutral"
  | "accent"
  | "accentSoft"
  | "success"
  | "warning"
  | "danger"
  | "violet"
  | "onPrimary";

const SIZES: Record<Icon3DSize, { box: string; glyph: string; mod: string }> = {
  xs: { box: "size-6", glyph: "size-3.5", mod: "icon3d--xs" },
  sm: { box: "size-7", glyph: "size-4", mod: "icon3d--sm" },
  md: { box: "size-9", glyph: "size-[18px]", mod: "icon3d--md" },
  lg: { box: "size-11", glyph: "size-5", mod: "icon3d--lg" },
  xl: { box: "size-12", glyph: "size-6", mod: "icon3d--xl" },
};

const TONES: Record<Icon3DTone, string> = {
  primary: "",
  primarySoft: "icon3d--primarySoft",
  neutral: "icon3d--neutral",
  accent: "icon3d--accent",
  accentSoft: "icon3d--accentSoft",
  success: "icon3d--success",
  warning: "icon3d--warning",
  danger: "icon3d--danger",
  violet: "icon3d--violet",
  onPrimary: "icon3d--onPrimary",
};

/**
 * A lucide glyph set on an extruded, top-lit slab: a darker side wall peeks out
 * below the beveled face, and the glyph is embossed into it.
 */
export function Icon3D({
  icon: Icon,
  size = "md",
  tone = "primary",
  className,
  glyphClassName,
}: {
  icon: LucideIcon;
  size?: Icon3DSize;
  tone?: Icon3DTone;
  className?: string;
  glyphClassName?: string;
}) {
  const s = SIZES[size];
  return (
    <span aria-hidden="true" className={cn("icon3d", s.box, s.mod, TONES[tone], className)}>
      <span className="icon3d__face">
        <Icon className={cn("icon3d__glyph", s.glyph, glyphClassName)} />
      </span>
    </span>
  );
}
