import { useEffect, useRef, useState } from "react";
import { iseeRules, pricing } from "../content";
import { homeBands, incomeBands, quickEstimate, savingsBands, type QuickAnswers, type QuickResult } from "../quick";
import { drawResultCard, parentLink } from "../share-card";
import { eur, fx, quick } from "../tools-content";
import { PREFILL_EVENT, type Prefill } from "./Finder";
import { packageLabel } from "./Pricing";
import { Arrow, Heading } from "./ui/Heading";
import "./QuickTest.css";

const steps = [
  { key: "members", ...quick.questions.members, options: [2, 3, 4, 5, 6, 7].map((n) => ({ value: String(n), label: n === 7 ? "7 kişi ve üzeri" : `${n} kişi` })) },
  { key: "income", ...quick.questions.income, options: incomeBands },
  { key: "homes", ...quick.questions.homes, options: homeBands },
  { key: "savings", ...quick.questions.savings, options: savingsBands },
] as const;

const grantText = ({ grant }: QuickResult) => {
  if (!grant.max) return "";
  if (!grant.min) return `Yılda en fazla ${eur(grant.max)}`;
  return Math.round(grant.min) === Math.round(grant.max) ? `Yılda ${eur(grant.max)}` : `Yılda ${eur(grant.min)} – ${eur(grant.max)}`;
};

export function QuickTest() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const done = step >= steps.length;
  const q = steps[Math.min(step, steps.length - 1)];
  const result = done ? quickEstimate({ ...answers, members: Number(answers.members) } as unknown as QuickAnswers) : null;

  // The next question replaces the button that had the focus: move it to the new heading.
  useEffect(() => {
    if (moved.current) headRef.current?.focus({ preventScroll: true });
  }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };

  const max = Math.max(...quick.fees.map((f) => f.tl));

  return (
    <section className="section section--paper quick" id="burs-testi" aria-labelledby="quick-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head quick__titles">
            <Heading eyebrow={quick.eyebrow} eyebrowIt={quick.eyebrowIt} title={quick.title} emphasis={quick.titleEmphasis} id="quick-title" />
          </div>
          <p className="lead" data-reveal>
            {quick.lead}
          </p>
        </div>

        <div className="quick__board" data-reveal>
          <div className="quick__card">
            {!result ? (
              <div className="quick__step" key={step}>
                <div className="quick__top">
                  <p className="quick__count">
                    Soru {step + 1} / {steps.length}
                  </p>
                  {step > 0 && (
                    <button type="button" className="quick__text-btn" onClick={() => go(step - 1)}>
                      Geri
                    </button>
                  )}
                </div>
                <div className="quick__progress" aria-hidden="true">
                  <span style={{ transform: `scaleX(${(step + 1) / steps.length})` }} />
                </div>
                <h3 className="quick__q" id="quick-q" ref={headRef} tabIndex={-1}>
                  {q.title}
                </h3>
                <p className="quick__hint">{q.hint}</p>
                <div className="quick__options" role="group" aria-labelledby="quick-q">
                  {q.options.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      className="quick__option"
                      aria-pressed={answers[q.key] === o.value}
                      onClick={() => {
                        setAnswers((a) => ({ ...a, [q.key]: o.value }));
                        go(step + 1);
                      }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <Result
                result={result}
                headRef={headRef}
                onBack={() => go(steps.length - 1)}
                onRestart={() => {
                  setAnswers({});
                  go(0);
                }}
              />
            )}
          </div>

          <aside className="quick__fees" aria-labelledby="quick-fees-title">
            <h3 id="quick-fees-title">{quick.feesTitle}</h3>
            <ul>
              {quick.fees.map((f) => (
                <li key={f.id} data-home={f.home || undefined}>
                  <span className="quick__fee-name">
                    {f.name} <small>{f.note}</small>
                  </span>
                  <span className="quick__fee-amount">
                    {f.amount}
                    {!f.home && <small>{f.id === "padova" ? "en fazla " : ""}≈ {(Math.round(f.tl / 1000) * 1000).toLocaleString("tr-TR")} TL</small>}
                  </span>
                  <span className="quick__bar" aria-hidden="true">
                    <span style={{ width: `${(f.tl / max) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="quick__grant" role="status" data-on={result?.grant.max ? true : undefined}>
              {result ? (
                result.grant.max ? (
                  <>
                    <span>Tahmini burs, kirada kalan öğrenci</span>
                    <strong>{grantText(result)}</strong>
                  </>
                ) : (
                  <span>Bu aralıkta bölgesel burs görünmüyor.</span>
                )
              ) : (
                <span>Dört soruyu yanıtlayın, tahmini burs tutarı burada çıksın.</span>
              )}
            </p>
            <p className="quick__fees-note">
              {quick.feesNote} 1 € = {fx.rate.toLocaleString("tr-TR")} TL ({fx.date}).
            </p>
            <p className="quick__sources">
              Kaynak:{" "}
              {quick.fees.map((f, i) => (
                <span key={f.id}>
                  {i > 0 && ", "}
                  <a href={f.source.url} target="_blank" rel="noopener">
                    {f.source.label.split(":")[0]}
                  </a>
                </span>
              ))}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Result({ result, headRef, onBack, onRestart }: { result: QuickResult; headRef: React.RefObject<HTMLHeadingElement | null>; onBack: () => void; onRestart: () => void }) {
  const s = quick.states[result.state];
  const range = result.high ? `${eur(result.low.isee)} – ${eur(result.high.isee)}` : `en az ${eur(result.low.isee)}`;
  const [note, setNote] = useState("");
  const link = parentLink(result.state);
  const shareText = `İtalya'da burs testi sonucum: ${s.short}. Veliler için maliyet ve belge özeti: ${link}`;

  const prefill = () => {
    const burs = pricing.groups.flatMap((g) => g.packages).find((p) => p.id === "burs-basvuru");
    const detail: Prefill = {
      package: result.state === "ustunde" || !burs ? undefined : packageLabel(burs),
      message: `Burs testi sonucum: ${s.short} (tahmini ISEE ${range}).`,
    };
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail }));
  };

  const download = async () => {
    const blob = await drawResultCard(result.state, grantText(result));
    if (!blob) return setNote("Kart oluşturulamadı. Bağlantıyı kopyalayabilirsiniz.");
    const file = new File([blob], "eduto-burs-testi.png", { type: "image/png" });
    if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setNote("Kart indirildi.");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setNote("Bağlantı kopyalandı.");
    } catch {
      setNote(link);
    }
  };

  return (
    <div className="quick__step quick__result" data-state={result.state}>
      <div className="quick__top">
        <p className="quick__count">Ön tahmin</p>
        <button type="button" className="quick__text-btn" onClick={onBack}>
          Geri
        </button>
      </div>
      <p className="quick__stamp">{s.short}</p>
      <h3 className="quick__q" ref={headRef} tabIndex={-1}>
        {s.title}
      </h3>
      <p>{s.text}</p>
      <dl className="quick__figures">
        <div>
          <dt>Tahmini ISEE</dt>
          <dd>{range}</dd>
        </div>
        <div>
          <dt>Sınır</dt>
          <dd>{eur(iseeRules.limits.isee)}</dd>
        </div>
        {/* On wide screens the panel beside the card shows it */}
        {result.grant.max > 0 && (
          <div className="quick__figure-grant">
            <dt>Tahmini burs</dt>
            <dd>{grantText(result)}</dd>
          </div>
        )}
      </dl>
      <div className="quick__actions">
        <a className="btn btn--ink" href="#isee">
          Kesin rakamlarla hesaplayın <Arrow />
        </a>
        <a className="link" href="#iletisim" onClick={prefill}>
          Danışmana sorun
        </a>
      </div>

      <div className="quick__share">
        <p className="quick__share-title">Ailenizle paylaşın</p>
        <p className="quick__share-text">Gelir, ev ve birikim cevaplarınız paylaşılmaz; yalnızca sonuç gider.</p>
        <div className="quick__share-row">
          <a className="quick__chip" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener">
            WhatsApp'tan gönderin
          </a>
          <button type="button" className="quick__chip" onClick={download}>
            Kartı indirin
          </button>
          <button type="button" className="quick__chip" onClick={copy}>
            Bağlantıyı kopyalayın
          </button>
        </div>
        <p className="quick__share-note" role="status">
          {note}
        </p>
      </div>

      <p className="quick__disclaimer">
        {quick.region}. {quick.disclaimer}
      </p>
      <button type="button" className="quick__text-btn quick__restart" onClick={onRestart}>
        Baştan başlayın
      </button>
    </div>
  );
}
