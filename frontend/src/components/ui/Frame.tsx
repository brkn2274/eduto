import { useState, type CSSProperties } from "react";
import { imageDimensions } from "../../image-dimensions";

type FrameProps = {
  /** File name under public/images/, without extension (e.g. "hero-torino") */
  name: string;
  alt: string;
  /** CSS aspect-ratio, e.g. "4 / 5". If omitted, set it from CSS via --ratio. */
  ratio?: string;
  arch?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Image slot. Tries <name>-800.webp / <name>.webp; if the files are not there yet
 * it shows a quiet placeholder (with the file name in development).
 */
export function Frame({ name, alt, ratio, arch, priority, sizes = "100vw", className = "" }: FrameProps) {
  const [mode, setMode] = useState<"srcset" | "plain" | "missing">("srcset");
  const src = `/images/${name}.webp`;
  const widths = imageDimensions[name] ?? { small: 800, large: 1600 };
  const style = ratio ? ({ "--ratio": ratio } as CSSProperties) : undefined;

  return (
    <figure className={`frame${arch ? " frame--arch" : ""} ${className}`} style={style}>
      {mode === "missing" ? (
        <div className="frame__placeholder" role="img" aria-label={alt}>
          {import.meta.env.DEV && <span className="frame__label">{name}.webp</span>}
        </div>
      ) : (
        <img
          src={src}
          srcSet={mode === "srcset" ? `/images/${name}-800.webp ${widths.small}w, ${src} ${widths.large}w` : undefined}
          sizes={mode === "srcset" ? sizes : undefined}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setMode((m) => (m === "srcset" ? "plain" : "missing"))}
        />
      )}
    </figure>
  );
}
