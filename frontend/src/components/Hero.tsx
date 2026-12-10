import { hero } from "../content";
import { site } from "../site";
import { Frame } from "./ui/Frame";
import { Arrow, Tricolore } from "./ui/Heading";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--rule hero__eyebrow" data-reveal>
            {hero.eyebrow}
          </p>
          <h1 className="display hero__title" id="hero-title" data-reveal style={{ ["--delay" as string]: "0.1s" }}>
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <em>{hero.titleEmphasis}</em>
          </h1>
          <p className="lead hero__lead" data-reveal style={{ ["--delay" as string]: "0.2s" }}>
            {hero.lead}
          </p>
          <div className="hero__actions" data-reveal style={{ ["--delay" as string]: "0.3s" }}>
            <a className="btn btn--gold" href="#iletisim">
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
      </div>
    </section>
  );
}
