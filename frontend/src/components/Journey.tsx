import { useEffect, useRef, useState } from "react";
import { journey } from "../content";
import { Icon } from "./ui/Icon";
import { Arrow, Heading } from "./ui/Heading";
import "./Journey.css";

// Each step takes four beats: the card starts working, the first log line, the second line, done.
const BEATS = 4;
const BEAT_MS = 720;
const HOLD_BEATS = 7; // pause on the finished file before starting again
const TOTAL = journey.steps.length * BEATS;

type Status = "waiting" | "working" | "done";

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [t, setT] = useState(reduced ? TOTAL : 0);
  const [paused, setPaused] = useState(reduced);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const id = window.setInterval(() => setT((n) => (n >= TOTAL + HOLD_BEATS ? 0 : n + 1)), BEAT_MS);
    return () => window.clearInterval(id);
  }, [paused, inView]);

  const step = Math.min(Math.floor(t / BEATS), journey.steps.length);
  const beat = t % BEATS;
  const finished = t >= TOTAL;

  const status = (i: number): Status => {
    if (finished || i < step) return "done";
    if (i > step) return "waiting";
    return beat === BEATS - 1 ? "done" : "working";
  };
  const linesShown = (i: number) => (finished || i < step ? 2 : i > step ? 0 : Math.min(beat, 2));
  const progress = (i: number) => (finished || i < step ? 1 : i > step ? 0 : (beat + 1) / BEATS);

  const toggle = () => {
    if (finished && paused) setT(0);
    setPaused((p) => !p);
  };

  return (
    <section ref={ref} className="section section--paper journey" id="dosya" aria-labelledby="journey-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head">
            <Heading eyebrow={journey.eyebrow} eyebrowIt={journey.eyebrowIt} title={journey.title} emphasis={journey.titleEmphasis} id="journey-title" />
          </div>
          <div className="journey__intro" data-reveal>
            <p className="lead">{journey.lead}</p>
            <a className="link" href="#iletisim">
              Dosyamı başlatalım <Arrow />
            </a>
          </div>
        </div>

        <div className="journey__board" data-reveal>
          <div className="journey__bar">
            <span className="journey__crumb">
              <span className="journey__brand">Eduto</span>
              <span aria-hidden="true">›</span>
              {journey.file}
            </span>
            <span className="journey__sample">Temsili</span>
          </div>

          <div className="journey__body">
            <ol className="journey__cards">
              {journey.steps.map((s, i) => {
                const st = status(i);
                return (
                  <li key={s.name} className="jcard" data-status={st} data-active={(!finished && i === step) || undefined}>
                    <Icon name={s.icon} className="jcard__icon" />
                    <span className="jcard__text">
                      <span className="jcard__name">{s.name}</span>
                      <span className="jcard__sub">{s.sub}</span>
                    </span>
                    <span className="jcard__chip">
                      {st === "working" && <span className="jcard__spin" aria-hidden="true" />}
                      {st === "done" && (
                        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                          <path d="M2 6.4 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      )}
                      {st === "waiting" ? "Sırada" : st === "working" ? "Hazırlanıyor" : "Tamam"}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="jlog">
              <div className="jlog__head">
                <span lang="it">
                  registro<span className="jlog__no"> · fascicolo 027</span>
                </span>
                <span className="jlog__state" data-done={finished || undefined}>
                  {finished ? "✓ Tamamlandı" : "● Devam ediyor"}
                </span>
              </div>
              {/* Every line is always in the layout (hidden until its turn), so nothing below jumps. */}
              <ol className="jlog__lines" aria-hidden="true">
                {journey.steps.flatMap((s, i) =>
                  s.log.map((line, j) => (
                    <li key={line} data-shown={j < linesShown(i) || undefined} data-final={j === 1 || undefined}>
                      <span className="jlog__month">{s.month}</span>
                      <span className="jlog__mark">{j === 1 ? "✓" : "→"}</span>
                      <span lang={line.startsWith("Benvenuto") ? "it" : undefined}>{line}</span>
                    </li>
                  )),
                )}
              </ol>
              <div className="jlog__foot">
                <button type="button" className="jlog__play" onClick={toggle} aria-label={paused ? "Örneği oynat" : "Örneği durdur"}>
                  {paused ? (
                    <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                      <path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" fill="currentColor" />
                    </svg>
                  )}
                </button>
                <span className="jlog__segments" aria-hidden="true">
                  {journey.steps.map((s, i) => (
                    <i key={s.name} style={{ ["--p" as string]: progress(i) }} />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="journey__note">{journey.note}</p>
      </div>
    </section>
  );
}
