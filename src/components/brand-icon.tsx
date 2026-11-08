import type { CSSProperties } from "react";
import { brandIcons, type BrandSlug } from "@/lib/brand-icons";
import { luminance } from "@/lib/utils";

type Props = {
  name: BrandSlug;
  className?: string;
  title?: string;
};

export function BrandIcon({ name, className, title }: Props) {
  const icon = brandIcons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={icon.path} />
    </svg>
  );
}

/**
 * CSS variables for coloring an icon with its brand color on hover.
 * Very dark brand colors (GitHub, X, Vercel...) fall back to the text color in
 * dark mode, and very light ones fall back in light mode, so they stay visible.
 */
export function brandVars(name: BrandSlug): CSSProperties {
  const hex = brandIcons[name].hex;
  const lum = luminance(hex);
  return {
    "--brand-light": lum > 0.85 ? "var(--fg)" : hex,
    "--brand-dark": lum < 0.1 ? "var(--fg)" : hex,
  } as CSSProperties;
}
