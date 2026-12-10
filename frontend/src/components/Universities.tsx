import { useState } from "react";
import { fieldNotes, fields, universities, type Field } from "../content";
import { Arrow, Heading } from "./ui/Heading";
import "./Universities.css";

export function Universities() {
  const [field, setField] = useState<Field | "">("");
  const list = field ? universities.items.filter((u) => u.fields.includes(field)) : universities.items;

  return (
    <section className="section section--paper universities" id="universiteler" aria-labelledby="universities-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head universities__titles">
            <Heading eyebrow={universities.eyebrow} eyebrowIt={universities.eyebrowIt} title={universities.title} emphasis={universities.titleEmphasis} id="universities-title" />
          </div>
          <p className="lead" data-reveal>
            {universities.lead}
          </p>
        </div>

        <div className="universities__filters" role="group" aria-label="Alana göre süz" data-reveal>
          {(["", ...fields] as const).map((f) => (
            <button key={f || "all"} type="button" className="filter" aria-pressed={field === f} onClick={() => setField(f)}>
              {f || "Tümü"}
            </button>
          ))}
        </div>

        {field && (
          <p className="universities__exam" aria-live="polite">
            <span>Genellikle istenen:</span> {fieldNotes[field].exam}. <em>{fieldNotes[field].note}</em>
          </p>
        )}

        <ul className="universities__grid" aria-live="polite">
          {list.map((u) => (
            <li className="uni" key={u.id}>
              <div className="uni__top">
                <span className="uni__short" lang="it">
                  {u.short}
                </span>
                <span className="uni__meta">
                  {u.city} · {u.type}
                </span>
              </div>
              <h3 className="uni__name" lang="it">
                {u.name}
              </h3>
              <p className="uni__note">{u.note}</p>
              <p className="uni__fields">
                {u.fields.map((f) => (
                  <span key={f} data-match={f === field || undefined}>
                    {f}
                  </span>
                ))}
              </p>
              <a className="uni__link" href={u.url} target="_blank" rel="noopener">
                Resmi site <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
