type HeadingProps = {
  eyebrow?: string;
  /** Short Italian echo shown in italic serif next to the eyebrow */
  eyebrowIt?: string;
  title: string;
  emphasis?: string;
  as?: "h1" | "h2";
  id?: string;
};

/** Eyebrow + serif title; the last part is italic (lime on dark, forest green on light). */
export function Heading({ eyebrow, eyebrowIt, title, emphasis, as: Tag = "h2", id }: HeadingProps) {
  return (
    <>
      {eyebrow && (
        <p className="eyebrow" data-reveal>
          {eyebrow}
          {eyebrowIt && (
            <span className="eyebrow__it" lang="it">
              {eyebrowIt}
            </span>
          )}
        </p>
      )}
      <Tag className="title" id={id} data-reveal style={{ ["--delay" as string]: "0.08s" }}>
        {title} {emphasis && <em>{emphasis}</em>}
      </Tag>
    </>
  );
}

export function Tricolore({ className = "" }: { className?: string }) {
  return (
    <span className={`tricolore ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true" />;
}
