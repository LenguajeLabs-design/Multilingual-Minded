import type { ReactNode } from "react";
import {
  BookOpen,
  Focus,
  Languages,
  MessageCircle,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { Need } from "../data/types";

/** The brand: two overlapping lenses. */
export function VennMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size * 1.45}
      height={size}
      viewBox="0 0 58 40"
      aria-hidden="true"
      focusable="false"
      className="venn-mark"
    >
      <circle cx="20" cy="20" r="17" fill="var(--eal)" fillOpacity="0.85" />
      <circle cx="38" cy="20" r="17" fill="var(--learning)" fillOpacity="0.78" />
    </svg>
  );
}

export type Tone = "eal" | "learning" | "both";

/** Coloured header band used at the top of every inner page. */
export function PageHero({
  icon: Icon,
  title,
  desc,
  tone = "both",
  children,
}: {
  icon: LucideIcon;
  title: string;
  desc: ReactNode;
  tone?: Tone;
  children?: ReactNode;
}) {
  return (
    <header className={`page-hero tone-${tone}`}>
      <svg
        className="page-hero-art"
        viewBox="0 0 400 240"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="160" cy="120" r="110" fill="var(--eal)" fillOpacity="0.13" />
        <circle cx="250" cy="120" r="110" fill="var(--learning)" fillOpacity="0.12" />
      </svg>
      <span className="page-hero-icon" aria-hidden="true">
        <Icon size={24} />
      </span>
      <div className="page-hero-text">
        <h1>{title}</h1>
        <p>{desc}</p>
        {children}
      </div>
    </header>
  );
}

/** Each need gets an icon. Language-side needs use the EAL colour; access-side needs use the learning colour. */
export const NEED_VISUAL: Record<Need, { icon: LucideIcon; tone: Tone }> = {
  language: { icon: Languages, tone: "eal" },
  literacy: { icon: BookOpen, tone: "eal" },
  attention: { icon: Focus, tone: "learning" },
  communication: { icon: MessageCircle, tone: "learning" },
  regulation: { icon: Waves, tone: "learning" },
};

export function IconBadge({
  icon: Icon,
  tone = "both",
  size = 18,
  label,
}: {
  icon: LucideIcon;
  tone?: Tone;
  size?: number;
  label?: string;
}) {
  return (
    <span
      className={`icon-badge tone-${tone}`}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <Icon size={size} />
    </span>
  );
}
