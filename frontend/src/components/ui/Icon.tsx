// Optional line icons. Drop an SVG into frontend/src/icons/ (see docs/IKON-PROMPTLARI.md)
// and it appears automatically; until then nothing is rendered and nothing is requested.
const files = import.meta.glob("../../icons/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const icons = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.svg$/, ""), url]));

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  const src = icons[name];
  if (!src) return null;
  return <img className={`icon ${className}`} src={src} alt="" aria-hidden="true" width={40} height={40} loading="lazy" decoding="async" />;
}
