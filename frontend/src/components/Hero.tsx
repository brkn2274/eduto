import { useEffect, useState } from "react";
import { applicationSeason, hero, universities } from "../content";
import { site } from "../site";
import { Frame } from "./ui/Frame";
import { Arrow, Tricolore } from "./ui/Heading";
import "./Hero.css";

export function Hero() {
  const season = applicationSeason();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--rule hero__eyebrow" data-reveal>
            {hero.eyebrow}
            {season && <span className="hero__season">{season}</span>}
          </p>
          <h1 className="display hero__title" id="hero-title" data-reveal style={{ ["--delay" as string]: "0.1s" }}>
            <span>{hero.titleStart}</span>
            <RotatingLine />
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <em>{hero.titleEmphasis}</em>
          </h1>
          <p className="lead hero__lead" data-reveal style={{ ["--delay" as string]: "0.2s" }}>
            {hero.lead}
          </p>
          <div className="hero__actions" data-reveal style={{ ["--delay" as string]: "0.3s" }}>
            <a className="btn btn--lime" href="#iletisim">
              Ücretsiz Ön Görüşme <Arrow />
            </a>
            <a className="link" href={site.instagram.dm} target="_blank" rel="noopener">
              Instagram'dan yazın <Arrow />
            </a>
          </div>
        </div>

        <div className="hero__visual" data-reveal style={{ ["--delay" as string]: "0.15s" }}>
          <div className="hero__arch">
            <Frame name={hero.image} alt={hero.imageAlt} arch priority sizes="(min-width: 960px) 40vw, 80vw" />
          </div>
          <p className="hero__caption" lang="it">
            <Tricolore /> Torino · Mole Antonelliana
          </p>
        </div>
      </div>

      <div className="wrap">
        <ul className="hero__ledger" data-reveal style={{ ["--delay" as string]: "0.35s" }}>
          {hero.ledger.map((item) => (
            <li key={item.k}>
              <span className="hero__ledger-k">{item.k}</span>
              {item.v}
            </li>
          ))}
        </ul>
        <UniversityMarquee />
      </div>
    </section>
  );
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** "mimarlık okumak" → "tıp okumak" → … and then it settles on "üniversite okumak" (one pass, no endless loop). */
function RotatingLine() {
  const words = [...hero.rotate, hero.rotateEnd];
  const [i, setI] = useState(() => (reducedMotion() ? words.length - 1 : 0));
  useEffect(() => {
    if (i >= words.length - 1) return;
    const t = window.setTimeout(() => setI((n) => n + 1), i === 0 ? 2600 : 1900);
    return () => window.clearTimeout(t);
  }, [i, words.length]);
  return (
    <span className="hero__rot-line">
      <span className="sr-only">
        {hero.rotateEnd} {hero.rotateTail}
      </span>
      <span aria-hidden="true">
        <span className="hero__rot">
          <span className="hero__rot-word" key={i} data-final={i === words.length - 1 || undefined}>
            {words[i]}
          </span>
        </span>{" "}
        {hero.rotateTail}
      </span>
    </span>
  );
}

/** A slow drifting line of university names, with a pause button (WCAG 2.2.2). */
function UniversityMarquee() {
  const [paused, setPaused] = useState(false);
  const names = universities.items.map((u) => u.name);
  return (
    <div className="marquee" data-paused={paused || undefined} data-reveal style={{ ["--delay" as string]: "0.45s" }}>
      <p className="marquee__label">{hero.marqueeLabel}</p>
      <div className="marquee__viewport">
        <div className="marquee__track">
          <ul className="marquee__list" lang="it">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <ul className="marquee__list marquee__list--copy" aria-hidden="true" lang="it">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
      <button type="button" className="marquee__toggle" aria-label={paused ? "Kaydırmayı başlat" : "Kaydırmayı durdur"} onClick={() => setPaused((p) => !p)}>
        {paused ? (
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
