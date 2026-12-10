import { faqs } from "../content";
import { site } from "../site";
import { Arrow, Heading } from "./ui/Heading";
import "./Faq.css";

export function Faq() {
  return (
    <section className="section section--light faq" id="sss" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div className="faq__head">
          <Heading eyebrow={faqs.eyebrow} eyebrowIt={faqs.eyebrowIt} title={faqs.title} emphasis={faqs.titleEmphasis} id="faq-title" />
          <p className="lead" data-reveal>
            Aradığınız cevap burada yoksa bize doğrudan yazın; kısa sürede dönüş yapalım.
          </p>
          <div data-reveal>
            <a className="link" href={site.instagram.dm} target="_blank" rel="noopener">
              Instagram'dan sorun <Arrow />
            </a>
          </div>
        </div>

        <div className="faq__list" data-reveal>
          {faqs.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>
                <span className="faq__q">{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
