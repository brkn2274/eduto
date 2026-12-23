import { compare } from "../tools-content";
import { Arrow, Heading } from "./ui/Heading";
import "./Compare.css";

/** "Danışman gerekli mi?": an honest side-by-side of doing it alone and with us, and what to ask any adviser. */
export function Compare() {
  return (
    <section className="section section--light compare" id="danisman" aria-labelledby="compare-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head compare__titles">
            <Heading eyebrow={compare.eyebrow} eyebrowIt={compare.eyebrowIt} title={compare.title} emphasis={compare.titleEmphasis} id="compare-title" />
          </div>
          <p className="lead" data-reveal>
            {compare.lead}
          </p>
        </div>

        <div className="compare__grid">
          <table className="compare__table" data-reveal>
            <caption className="sr-only">Başvuruyu kendi başınıza ve Eduto ile yürütmenin karşılaştırması</caption>
            <thead>
              <tr>
                <td />
                {compare.cols.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((r) => (
                <tr key={r.k}>
                  <th scope="row">{r.k}</th>
                  <td data-label={compare.cols[0]}>{r.a}</td>
                  <td data-label={compare.cols[1]}>{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="compare__ask" data-reveal>
            <h3>{compare.askTitle}</h3>
            <dl>
              {compare.asks.map((x) => (
                <div key={x.q}>
                  <dt>{x.q}</dt>
                  <dd>{x.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="compare__links" data-reveal>
          <a className="btn btn--ink" href="/planim">
            Ücretsiz planınızı oluşturun <Arrow />
          </a>
          <a className="link" href="#paketler">
            Paketlere bakın
          </a>
        </p>
      </div>
    </section>
  );
}
