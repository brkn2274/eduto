import { pricing, type Package } from "../content";
import { Arrow, Heading } from "./ui/Heading";
import "./Pricing.css";

export const PACKAGE_EVENT = "eduto:paket";
export const packageLabel = (p: Package) => `${p.name} · ${p.price} €`;

/** Pre-selects the package in the contact form and scrolls there. */
function choose(p: Package) {
  window.dispatchEvent(new CustomEvent(PACKAGE_EVENT, { detail: packageLabel(p) }));
}

export function Pricing() {
  return (
    <section className="section section--paper pricing" id="paketler" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head pricing__titles">
            <Heading eyebrow={pricing.eyebrow} eyebrowIt={pricing.eyebrowIt} title={pricing.title} emphasis={pricing.titleEmphasis} id="pricing-title" />
          </div>
          <p className="lead pricing__lead" data-reveal>
            {pricing.lead}
          </p>
        </div>

        <div className="pricing__grid">
          {pricing.groups.map((g, gi) => (
            <section className="listino" key={g.id} aria-labelledby={`listino-${g.id}`} data-reveal style={{ ["--delay" as string]: `${gi * 0.08}s` }}>
              <header className="listino__head">
                <h3 id={`listino-${g.id}`}>{g.title}</h3>
                <p lang="it">{g.titleIt}</p>
              </header>
              {"tool" in g && g.tool && (
                <a className="link listino__tool" href={g.tool.href}>
                  {g.tool.label} <Arrow />
                </a>
              )}

              <div className="listino__packages" data-count={g.packages.length}>
                {g.packages.map((p) => (
                  <article className="listino__item" key={p.id}>
                    <h4 className="listino__line">
                      <span className="listino__name">{p.name}</span>
                      <span className="listino__dots" aria-hidden="true" />
                      <span className="listino__price">{p.price} €</span>
                    </h4>
                    <p className="listino__summary">{p.summary}</p>
                    <ul className="listino__includes">
                      {p.includes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <a className="listino__choose" href="#iletisim" onClick={() => choose(p)}>
                      Bu paketle başlayalım <Arrow />
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="pricing__free" data-reveal>
          <div>
            <p className="pricing__free-name">
              {pricing.free.name} <span>Ücretsiz</span>
            </p>
            <p className="listino__summary">{pricing.free.text}</p>
          </div>
          <a className="btn btn--ink" href="#iletisim">
            Ön görüşme isteyin <Arrow />
          </a>
        </div>

        <p className="pricing__note" data-reveal>
          {pricing.footnote}
        </p>
      </div>
    </section>
  );
}
