import { reasons } from "../content";
import { Frame } from "./ui/Frame";
import { Heading } from "./ui/Heading";
import "./Reasons.css";

export function Reasons() {
  return (
    <section className="section section--light reasons" id="neden-italya" aria-labelledby="reasons-title">
      <div className="wrap reasons__grid">
        <div className="reasons__visual" data-reveal>
          <Frame name={reasons.image} alt={reasons.imageAlt} className="reasons__image" sizes="(min-width: 960px) 40vw, 100vw" />
          <p className="reasons__caption" lang="it">
            Biblioteca universitaria
          </p>
        </div>

        <div className="reasons__content">
          <div className="section-head reasons__head">
            <Heading eyebrow={reasons.eyebrow} eyebrowIt={reasons.eyebrowIt} title={reasons.title} emphasis={reasons.titleEmphasis} id="reasons-title" />
          </div>

          <ol className="reasons__list">
            {reasons.items.map((item, i) => (
              <li key={item.title} data-reveal style={{ ["--delay" as string]: `${(i % 2) * 0.08}s` }}>
                <span className="reasons__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
