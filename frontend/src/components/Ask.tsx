import { useId, useRef, useState, type FormEvent } from "react";
import { findAnswers } from "../search";
import { site } from "../site";
import { ask, freshness, plan, type Answer } from "../tools-content";
import { Arrow, Heading } from "./ui/Heading";
import "./Ask.css";

const starters = ask.starters.map((id) => ask.answers.find((a) => a.id === id)).filter((a): a is Answer => Boolean(a));
const taskById = new Map(plan.stops.flatMap((s) => s.tasks.map((t) => [t.id, { ...t, stop: s.name }] as const)));

export function Ask() {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState(starters[0].q);
  const [found, setFound] = useState<Answer[]>([starters[0]]);
  const inputId = useId();
  const replyRef = useRef<HTMLDivElement>(null);

  const show = (question: string, answers: Answer[]) => {
    setAsked(question);
    setFound(answers);
    // On a phone the answer is below the questions: bring it into view.
    requestAnimationFrame(() => {
      const r = replyRef.current?.getBoundingClientRect();
      if (r && (r.top > window.innerHeight * 0.7 || r.top < 0)) replyRef.current?.scrollIntoView({ block: "start" });
    });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (q) show(q, findAnswers(q));
  };

  const [answer, ...others] = found;
  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Merhaba! Sorum: ${asked}`)}` : site.instagram.dm;
  const tasks = (answer?.tasks ?? []).map((id) => taskById.get(id)).filter((t) => t !== undefined);

  return (
    <section className="section ask" id="sor" aria-labelledby="ask-title">
      <div className="wrap ask__grid">
        <div className="ask__side">
          <Heading eyebrow={ask.eyebrow} eyebrowIt={ask.eyebrowIt} title={ask.title} emphasis={ask.titleEmphasis} id="ask-title" />
          <p className="lead" data-reveal>
            {ask.lead}
          </p>
          <form className="ask__form" onSubmit={submit} role="search" data-reveal>
            <label htmlFor={inputId}>Sorunuz</label>
            <div>
              <input id={inputId} type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={ask.placeholder} maxLength={160} autoComplete="off" enterKeyHint="search" />
              <button type="submit">Sorun</button>
            </div>
          </form>
          <ul className="ask__starters" aria-label="Sık sorulanlar" data-reveal>
            {starters.map((s) => (
              <li key={s.id}>
                <button type="button" aria-pressed={asked === s.q} onClick={() => show(s.q, [s])}>
                  {s.q}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="ask__reply" ref={replyRef} data-reveal>
          <p className="ask__question">{asked}</p>
          <div className="ask__answer" aria-live="polite">
            {answer ? (
              <div key={answer.id}>
                {answer.q !== asked && <h3>{answer.q}</h3>}
                <p>{answer.a}</p>
                {answer.link && (
                  <a className="ask__link" href={answer.link.href}>
                    {answer.link.label} <Arrow />
                  </a>
                )}
                <div className="ask__proof">
                  <p className="ask__fresh" data-kind={answer.fresh}>
                    <strong>{freshness[answer.fresh].label}</strong> {freshness[answer.fresh].help}
                  </p>
                  <ul>
                    {answer.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} {...(s.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                {tasks.length > 0 && (
                  <div className="ask__tasks">
                    <p>Bu konuda planınızdaki işler</p>
                    <ul>
                      {tasks.map((t) => (
                        <li key={t.id}>
                          <a href={`/planim#is-${t.id}`}>
                            {t.text} <small>{t.stop}</small>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p>{ask.none}</p>
                <a className="ask__link" href={wa} target="_blank" rel="noopener">
                  Bu soruyu WhatsApp'tan gönderin <Arrow />
                </a>
              </div>
            )}
          </div>
          {others.length > 0 && (
            <div className="ask__others">
              <p>Bunu mu sormak istediniz?</p>
              {others.map((o) => (
                <button key={o.id} type="button" onClick={() => show(o.q, [o])}>
                  {o.q}
                </button>
              ))}
            </div>
          )}
          <p className="ask__note">{ask.note}</p>
        </div>
      </div>
    </section>
  );
}
