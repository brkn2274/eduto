import { useRef, useState, type KeyboardEvent } from "react";
import { programs } from "../content";
import { Arrow, Heading } from "./ui/Heading";
import "./Programs.css";

export function Programs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = programs.tabs[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + programs.tabs.length) % programs.tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section section--light programs" id="programlar" aria-labelledby="programs-title">
      <div className="wrap">
        <div className="section-head">
          <Heading eyebrow={programs.eyebrow} eyebrowIt={programs.eyebrowIt} title={programs.title} emphasis={programs.titleEmphasis} id="programs-title" />
        </div>

        <div className="programs__tabs" role="tablist" aria-label="Program türü" onKeyDown={onKey} data-reveal>
          {programs.tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={i === active}
              aria-controls="programs-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {t.label}
            </button>
          ))}
          <span className="programs__indicator" style={{ ["--x" as string]: active }} aria-hidden="true" />
        </div>

        <div className="programs__panel" id="programs-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} data-reveal>
          <div className="programs__meta" key={`meta-${tab.id}`}>
            <p className="programs__italian" lang="it">
              {tab.italian}
            </p>
            <p className="programs__duration">{tab.duration}</p>
            <p className="programs__note">{tab.durationNote}</p>
            <p className="programs__text">{tab.text}</p>
          </div>

          <div className="programs__reqs" key={`reqs-${tab.id}`}>
            <h3>Neler gerekir?</h3>
            <ul>
              {tab.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <a className="link" href="#iletisim">
              Profilimi değerlendirin <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
