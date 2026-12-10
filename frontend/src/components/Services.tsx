import { services } from "../content";
import { Heading } from "./ui/Heading";
import { Icon } from "./ui/Icon";
import "./Services.css";

export function Services() {
  return (
    <section className="section services" id="hizmetler" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head">
            <Heading eyebrow={services.eyebrow} eyebrowIt={services.eyebrowIt} title={services.title} emphasis={services.titleEmphasis} id="services-title" />
          </div>
          <p className="lead" data-reveal>
            {services.lead}
          </p>
        </div>

        <ul className="services__grid">
          {services.items.map((item, i) => (
            <li className="services__item" key={item.n} data-reveal style={{ ["--delay" as string]: `${(i % 3) * 0.08}s` }}>
              <div className="services__top">
                <span className="services__num">{item.n}</span>
                <Icon name={item.icon} className="services__icon" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="services__tags">{item.tags.join("  ·  ")}</p>
              <details className="services__steps">
                <summary>
                  Nasıl ilerliyoruz? <span className="services__plus" aria-hidden="true" />
                </summary>
                <ol>
                  {item.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </details>
            </li>
          ))}
        </ul>

        <div className="promises" aria-labelledby="promises-title">
          <p className="eyebrow promises__eyebrow" id="promises-title" data-reveal>
            {services.promisesTitle}
            <span className="eyebrow__it" lang="it">
              {services.promisesTitleIt}
            </span>
          </p>
          <ul className="promises__list">
            {services.promises.map((p, i) => (
              <li key={p.title} data-reveal style={{ ["--delay" as string]: `${i * 0.08}s` }}>
                <Icon name={p.icon} className="promises__icon" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
