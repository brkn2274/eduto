import { useState } from "react";
import { fieldNotes, fields, finder, pricing, universities, upcomingTerms, type Field } from "../content";
import { imageDimensions } from "../image-dimensions";
import { packageLabel } from "./Pricing";
import { Frame } from "./ui/Frame";
import { Arrow, Heading } from "./ui/Heading";
import "./Finder.css";

export const PREFILL_EVENT = "eduto:on-bilgi";
export type Prefill = { level?: "lisans" | "yuksek-lisans"; field?: string; package?: string; message?: string };

type Answers = { level?: "lisans" | "yuksek-lisans"; field?: Field; english?: string; budget?: 1 | 2 | 3 };

const levelOptions = [
  { value: "lisans", label: "Lisans" },
  { value: "yuksek-lisans", label: "Yüksek lisans" },
] as const;

const COST_LABEL = { 1: "uygun", 2: "orta", 3: "yüksek" } as const;

export function Finder() {
  const [a, setA] = useState<Answers>({});
  const [step, setStep] = useState(0);

  const questions = [
    { key: "level", title: "Hangi seviyede okumak istiyorsunuz?", options: levelOptions.map((o) => ({ value: o.value, label: o.label })) },
    { key: "field", title: "Hangi alan size daha yakın?", options: fields.map((f) => ({ value: f, label: f })) },
    { key: "english", title: "İngilizce seviyeniz nedir?", options: finder.english.map((e) => ({ value: e.value, label: e.label })) },
    { key: "budget", title: "Kira dahil aylık yaşam bütçeniz?", options: finder.budget.map((b) => ({ value: b.value, label: b.label })) },
  ] as const;

  const done = step >= questions.length;
  const q = questions[Math.min(step, questions.length - 1)];

  const answer = (value: string | number) => {
    setA((prev) => ({ ...prev, [q.key]: value }));
    setStep((s) => s + 1);
  };
  const restart = () => {
    setA({});
    setStep(0);
  };

  return (
    <section className="section finder" id="yol-bulucu" aria-labelledby="finder-title">
      <div className="wrap finder__grid">
        <div className="finder__intro">
          <Heading eyebrow={finder.eyebrow} eyebrowIt={finder.eyebrowIt} title={finder.title} emphasis={finder.titleEmphasis} id="finder-title" />
          <p className="lead" data-reveal>
            {finder.lead}
          </p>
          {imageDimensions["finder-still"] && (
            <div className="finder__visual" data-reveal>
              <Frame name="finder-still" alt="İtalya haritası üzerinde pirinç pusula ve defter" className="finder__image" sizes="(min-width: 1024px) 34vw, 90vw" />
            </div>
          )}
        </div>

        <div className="finder__card" data-reveal>
          {!done ? (
            <div className="finder__question" key={step}>
              <div className="finder__progress" aria-hidden="true">
                {questions.map((_, i) => (
                  <span key={i} data-done={i < step || undefined} data-current={i === step || undefined} />
                ))}
              </div>
              <p className="finder__count">
                Soru {step + 1} / {questions.length}
              </p>
              <h3 className="finder__q" id="finder-q">
                {q.title}
              </h3>
              <div className="finder__options" role="group" aria-labelledby="finder-q">
                {q.options.map((o) => (
                  <button key={String(o.value)} type="button" className="finder__option" aria-pressed={a[q.key] === o.value} onClick={() => answer(o.value)}>
                    {o.label}
                    <Arrow />
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button type="button" className="finder__back" onClick={() => setStep((s) => s - 1)}>
                  <Arrow /> Geri
                </button>
              )}
              <div className="finder__preview">
                <p className="finder__label">Sonuçta göreceğiniz</p>
                <ol className="finder__gets">
                  {finder.gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <Result answers={a as Required<Answers>} onRestart={restart} />
          )}
        </div>
      </div>
    </section>
  );
}

function Result({ answers, onRestart }: { answers: Required<Answers>; onRestart: () => void }) {
  const { level, field, english, budget } = answers;
  const englishOk = finder.english.find((e) => e.value === english)?.ok ?? false;
  const matches = universities.items
    .filter((u) => u.fields.includes(field))
    .sort((x, y) => Number(x.cost > budget) - Number(y.cost > budget) || x.cost - y.cost)
    .slice(0, 4);
  const term = upcomingTerms()[0];
  const firstPackage = pricing.groups[0].packages[0];
  const levelLabel = level === "lisans" ? "Lisans" : "Yüksek lisans";

  const checks = [
    {
      ok: true,
      title: "Giriş şartı",
      text: level === "lisans" ? `${fieldNotes[field].exam}. ${fieldNotes[field].note}` : "Lisans diploması ve transkript; çoğu programda dosya değerlendirmesi, bazı programlarda GMAT ya da GRE.",
    },
    englishOk
      ? { ok: true, title: "İngilizce", text: "İngilizce programların çoğu için seviyeniz yeterli görünüyor; geçerli bir sertifikanız olduğundan emin olun." }
      : { ok: false, title: "İngilizce", text: "İngilizce programlar genellikle B2 ister. Başvurudan önce IELTS ya da TOEFL hazırlığını planlayalım; İtalyanca programlar da bir seçenek." },
    { ok: true, title: "Burs", text: "Aile gelirinize göre DSU bursuna (harç muafiyeti, nakit destek, yurt) başvurabilirsiniz; ISEE parificato gerekir." },
    { ok: true, title: "Takvim", text: `${term} için başvurular kasım–nisan arasında açılır; şimdiden planlamak seçeneklerinizi artırır.` },
  ];

  const prefill = () => {
    const detail: Prefill = {
      level,
      field,
      package: packageLabel(firstPackage),
      message: `Yol Bulucu sonucum: ${levelLabel}, ${field}, İngilizce ${finder.english.find((e) => e.value === english)?.label}, aylık bütçe ${finder.budget.find((b) => b.value === budget)?.label}.`,
    };
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail }));
  };

  return (
    <div className="finder__result" aria-live="polite">
      <p className="finder__count">Sonuç</p>
      <h3 className="finder__q">
        {levelLabel} · <em>{field}</em>
      </h3>

      <p className="finder__label">Size uygun olabilecek üniversiteler</p>
      <ul className="finder__unis">
        {matches.map((u) => {
          const fits = u.cost <= budget;
          return (
            <li key={u.id}>
              <span className="finder__uni" lang="it">
                {u.name}
              </span>
              <span className="finder__uni-meta">
                {u.city} · {u.type} · yaşam maliyeti {COST_LABEL[u.cost]}
              </span>
              <span className="finder__status" data-ok={fits || undefined}>
                {fits ? "Bütçenize uygun" : "Bütçenizin üstünde"}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="finder__label">Dikkat etmeniz gerekenler</p>
      <ul className="finder__checks">
        {checks.map((c) => (
          <li key={c.title} data-ok={c.ok || undefined}>
            <span className="finder__mark" aria-hidden="true">
              {c.ok ? "✓" : "!"}
            </span>
            <span>
              <strong>{c.title}.</strong> {c.text}
            </span>
          </li>
        ))}
      </ul>

      <p className="finder__suggest">
        Önerilen ilk adım: <strong>{packageLabel(firstPackage)}</strong>
      </p>
      <a className="link finder__isee" href="#isee">
        Burs şansınızı hesaplayın (ISEE) <Arrow />
      </a>
      <p className="finder__disclaimer">{finder.disclaimer}</p>

      <div className="finder__actions">
        <a className="btn btn--ink" href="#iletisim" onClick={prefill}>
          Sonucu ön görüşmede konuşalım <Arrow />
        </a>
        <button type="button" className="finder__back" onClick={onRestart}>
          Baştan başla
        </button>
      </div>
    </div>
  );
}
