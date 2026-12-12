import { useEffect, useRef } from "react";
import { faqs } from "../content";
import { CopyLink } from "./ui/CopyLink";
import { site } from "../site";
import { Arrow, Heading } from "./ui/Heading";
import "./Faq.css";

export function Faq() {
  const listRef = useRef<HTMLDivElement>(null);

  // eduto.onrender.com/#sss-burs-tahmini opens that answer (links shared in Instagram DMs)
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.match(/^#(sss-[\w-]+)$/)?.[1];
      const el = id ? listRef.current?.querySelector<HTMLDetailsElement>(`#${id}`) : null;
      if (!el) return;
      el.open = true;
      el.scrollIntoView({ block: "start" });
      el.querySelector("summary")?.focus({ preventScroll: true });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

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

        <div className="faq__list" data-reveal ref={listRef}>
          {faqs.items.map((item, i) => (
            <details key={item.id} id={`sss-${item.id}`} name="faq" open={i === 0}>
              <summary>
                <span className="faq__q">{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <p>{item.a}</p>
                <CopyLink hash={`sss-${item.id}`} title={item.q} className="faq__copy" />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
