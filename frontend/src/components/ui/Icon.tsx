import type { CSSProperties } from "react";

// Optional line icons. Drop an SVG into frontend/src/icons/ (see docs/IKON-PROMPTLARI.md)
// and it appears automatically; until then nothing is rendered and nothing is requested.
// The SVG is used as a mask, so the icon takes the text colour of where it sits (`color`).
const files = import.meta.glob("../../icons/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const icons = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.svg$/, ""), url]));

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  const src = icons[name];
  if (!src) return null;
  return <span className={`icon ${className}`} style={{ "--icon": `url("${src}")` } as CSSProperties} aria-hidden="true" />;
}
