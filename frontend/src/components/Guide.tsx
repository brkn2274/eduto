import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { guide } from "../content";
import { scrollBehavior } from "../hooks";
import { Frame } from "./ui/Frame";
import { Arrow, Heading } from "./ui/Heading";
import { CopyLink } from "./ui/CopyLink";
import { Icon } from "./ui/Icon";
import "./Guide.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** "#rehber-vize" → index of the "vize" topic, so each topic has a link that can be shared. */
const topicFromHash = () => {
  const id = window.location.hash.match(/^#rehber-(.+)$/)?.[1];
  return id ? guide.topics.findIndex((t) => t.id === id) : -1;
};

export function Guide() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const topics = guide.topics;
  const topic = topics[active];
  const prev = topics[active - 1];
  const next = topics[active + 1];

  useEffect(() => {
    const open = () => {
      const i = topicFromHash();
      if (i < 0) return;
      setActive(i);
      document.getElementById("rehber-tabs")?.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const select = (i: number, { focus = false, scroll = false } = {}) => {
    setActive(i);
    history.replaceState(null, "", `#rehber-${topics[i].id}`);
    if (focus) tabRefs.current[i]?.focus();
    tabRefs.current[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: scrollBehavior() });
    if (scroll) {
      const top = panelRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 80) document.getElementById("rehber-tabs")?.scrollIntoView({ block: "start", behavior: scrollBehavior() });
    }
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    select((active + (e.key === "ArrowRight" ? 1 : -1) + topics.length) % topics.length, { focus: true });
  };

  return (
    <section className="section section--deep guide" id="rehber" aria-labelledby="guide-title">
      <div className="wrap">
        <div className="section-head section-head--split guide__head">
          <div className="section-head">
            <Heading eyebrow={guide.eyebrow} eyebrowIt={guide.eyebrowIt} title={guide.title} emphasis={guide.titleEmphasis} id="guide-title" />
          </div>
          <div className="guide__intro" data-reveal>
            <p className="lead">{guide.lead}</p>
            <p className="guide__updated">Son güncelleme: {guide.updated}</p>
            <div className="guide__full">
              <a className="link" href={guide.full.href}>
                {guide.full.label} <Arrow />
              </a>
              <p>{guide.full.text}</p>
              <a className="guide__pdf" href={guide.full.pdf} download>
                PDF olarak indirin
              </a>
            </div>
          </div>
        </div>

        <div className="guide__layout">
          <div className="guide__visual" data-reveal>
            <Frame name={guide.image} alt={guide.imageAlt} className="guide__image" sizes="(min-width: 1024px) 34vw, 100vw" />
          </div>

          <div className="guide__main" data-reveal>
            <div className="guide__tabs" id="rehber-tabs" role="tablist" aria-label="Rehber konuları" onKeyDown={onKey}>
              {topics.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`guide-tab-${t.id}`}
                  aria-selected={i === active}
                  aria-controls="guide-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => select(i)}
                >
                  <span className="guide__tab-num">{pad(i + 1)}</span>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="guide__panel" id="guide-panel" role="tabpanel" aria-labelledby={`guide-tab-${topic.id}`} ref={panelRef}>
              <div className="guide__content" key={topic.id}>
                <div className="guide__title-row">
                  <Icon name={`rehber-${topic.id}`} className="guide__icon" />
                  <h3 className="guide__title">{topic.title}</h3>
                </div>
                <p className="guide__text">{topic.intro}</p>

                {topic.facts && (
                  <dl className="guide__facts">
                    {topic.facts.map((f) => (
                      <div key={f.label}>
                        <dt>{f.value}</dt>
                        <dd>{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {topic.steps && (
                  <ol className="guide__steps">
                    {topic.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                )}

                {topic.budget && (
                  <table className="guide__budget">
                    <caption>{topic.budget.title}</caption>
                    <tbody>
                      {topic.budget.rows.map((row) => (
                        <tr key={row.item}>
                          <th scope="row">{row.item}</th>
                          <td>{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row">{topic.budget.total.item}</th>
                        <td>{topic.budget.total.amount}</td>
                      </tr>
                    </tfoot>
                  </table>
                )}

                {topic.terms && (
                  <dl className="guide__terms">
                    {topic.terms.map((t) => (
                      <div key={t.term}>
                        {/* Only the glossary terms are Italian; the Torino tab's headings are Turkish */}
                        <dt lang={topic.id === "sozluk" ? "it" : undefined}>{t.term}</dt>
                        <dd>{t.meaning}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="guide__note">{topic.note}</p>
                {topic.cta && (
                  <a className="link guide__tool" href={topic.cta.href}>
                    {topic.cta.label} <Arrow />
                  </a>
                )}
                <p className="guide__sources">
                  <span>Kaynak</span>
                  {topic.sources.map((src) => (
                    <a key={src.url} href={src.url} target="_blank" rel="noopener">
                      {src.label}
                    </a>
                  ))}
                </p>
                <CopyLink hash={`rehber-${topic.id}`} title={topic.title} className="guide__copy" />
              </div>

              <nav className="guide__pager" aria-label="Rehber sayfaları">
                <button type="button" className="guide__page guide__page--prev" onClick={() => select(active - 1, { scroll: true })} disabled={!prev}>
                  <Arrow />
                  <span>{prev ? prev.label : "Başlangıç"}</span>
                </button>
                <span className="guide__count">
                  {pad(active + 1)} / {pad(topics.length)}
                </span>
                <button type="button" className="guide__page" onClick={() => select(active + 1, { scroll: true })} disabled={!next}>
                  <span>{next ? next.label : "Son"}</span>
                  <Arrow />
                </button>
              </nav>
            </div>

            <a className="btn btn--ghost guide__cta" href="#iletisim">
              Dosyamı birlikte hazırlayalım <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
