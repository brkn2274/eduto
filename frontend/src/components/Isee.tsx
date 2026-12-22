import { useEffect, useId, useMemo, useState } from "react";
import { isee, iseeRules, pricing } from "../content";
import { computeIsee, fits, grantFor, incomeMargin, parseRate, verdict, type Bonus, type Housing, type IseeInput } from "../isee";
import { PREFILL_EVENT, type Prefill } from "./Finder";
import { packageLabel } from "./Pricing";
import { Arrow, Heading } from "./ui/Heading";
import "./Isee.css";

const eur = (n: number) => `${Math.round(n).toLocaleString("tr-TR")} €`;
const eur2 = (n: number) => `${n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const digits = (s: string) => Number(s.replace(/\D/g, "")) || 0;
const grouped = (n: number) => (n ? n.toLocaleString("tr-TR") : "");

const housingOptions: { value: Housing; label: string }[] = [
  { value: "rent", label: "Kirada" },
  { value: "own", label: "Kendi evimizde" },
  { value: "other", label: "Diğer" },
];

const bonusOptions: { value: Bonus; label: string }[] = [
  { value: "yes", label: "Evet, yazıyor" },
  { value: "no", label: "Hayır, 12 maaş" },
  { value: "unsure", label: "Emin değilim" },
];

const initial: IseeInput = {
  members: 4,
  children: 2,
  workingParents: false,
  disabled: 0,
  wage: 0,
  otherIncome: 0,
  bonus: "unsure",
  housing: "rent",
  rent: 0,
  savings: 0,
  homeSqm: 0,
  otherSqm: 0,
  mortgage: 0,
  rate: iseeRules.rate.value,
};

// Answers survive a reload but not closing the tab: family income is sensitive, so sessionStorage, not localStorage.
const STORE_KEY = "eduto-isee";

function loadInput(): IseeInput {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
    if (!saved || typeof saved !== "object") return initial;
    const out = { ...initial };
    for (const k of Object.keys(initial) as (keyof IseeInput)[]) {
      const val = saved[k];
      if (typeof initial[k] === "number" && typeof val === "number" && Number.isFinite(val) && val >= 0) (out[k] as number) = val;
      if (typeof initial[k] === "boolean" && typeof val === "boolean") (out[k] as boolean) = val;
    }
    if (saved.housing === "rent" || saved.housing === "own" || saved.housing === "other") out.housing = saved.housing;
    if (saved.bonus === "yes" || saved.bonus === "no" || saved.bonus === "unsure") out.bonus = saved.bonus;
    out.members = Math.min(10, Math.max(1, Math.round(out.members)));
    out.children = Math.min(out.members, Math.round(out.children));
    return out;
  } catch {
    return initial;
  }
}

export function Isee() {
  const [v, setV] = useState<IseeInput>(loadInput);
  const [stem, setStem] = useState(false);
  const [rateText, setRateText] = useState(() => v.rate.toLocaleString("tr-TR", { maximumFractionDigits: 4 }));
  const touched = JSON.stringify(v) !== JSON.stringify(initial);

  useEffect(() => {
    try {
      if (touched) sessionStorage.setItem(STORE_KEY, JSON.stringify(v));
      else sessionStorage.removeItem(STORE_KEY);
    } catch {
      /* storage unavailable */
    }
  }, [v, touched]);

  const reset = () => {
    setV(initial);
    setStem(false);
    setRateText(initial.rate.toLocaleString("tr-TR", { maximumFractionDigits: 4 }));
  };
  const set = <K extends keyof IseeInput>(k: K, value: IseeInput[K]) => setV((p) => ({ ...p, [k]: value }));

  const r = useMemo(() => computeIsee(v), [v]);
  const { low, high, floor } = r;
  const ready = v.wage + v.otherIncome > 0;
  const state = verdict(r);
  const same = Math.abs(high.isee - low.isee) < 1;
  const iseeText = same ? eur(high.isee) : `${eur(low.isee)} – ${eur(high.isee)}`;
  const grantHigh = grantFor(high.isee, stem);
  const grantLow = grantFor(low.isee, stem);
  const grantText = grantHigh === grantLow ? eur(grantHigh) : grantHigh === 0 ? `en fazla ${eur(grantLow)}` : `${eur(grantHigh)} – ${eur(grantLow)}`;
  // How much gross income separates the family from the limit; meaningless while the result straddles it.
  const margin = state === "edge" ? null : incomeMargin(v, state === "below" ? high : low);
  const marginText = margin === null ? "" : `${same ? "" : "en az "}≈ ${(Math.round(Math.abs(margin) / 1000) * 1000).toLocaleString("tr-TR")} TL`;
  const couldDrop = low.isee - floor.isee >= 50;

  // Gauge: 0 … 1.6 × threshold (or the value, if higher)
  const max = Math.max(iseeRules.limits.isee * 1.6, high.isee * 1.05);
  const pct = (n: number) => `${Math.min(100, (n / max) * 100)}%`;

  const burs = pricing.groups.flatMap((g) => g.packages).find((p) => p.id === "burs-basvuru");
  const prefill = () => {
    const detail: Prefill = {
      package: burs ? packageLabel(burs) : undefined,
      message: `ISEE hesaplayıcı sonucum: tahmini ISEE ${iseeText}, ISPE ${eur(high.ispe)}, hane ${v.members} kişi. Burs başvurusu için destek almak istiyorum.`,
    };
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail }));
  };

  const rows: [label: string, value: string, total?: boolean][] = [
    ["Maaş ve emekli geliri", eur(high.wage)],
    ...(high.thirteenth > 0 ? [["Eklenen 13. maaş", `+ ${eur(high.thirteenth)}`] as [string, string]] : []),
    ...(high.otherIncome > 0 ? [["Diğer gelirler", `+ ${eur(high.otherIncome)}`] as [string, string]] : []),
    ...(high.rentDeduction > 0 ? [["Kira indirimi", `− ${eur(high.rentDeduction)}`] as [string, string]] : []),
    ["Gelir göstergesi (ISR)", eur(high.isr), true],
    ["Birikim (6.000 € indirimden sonra)", eur(high.savings)],
    ...(v.housing === "own" ? [["Oturulan ev (indirimlerden sonra)", eur(high.home)] as [string, string]] : []),
    ["Diğer binalar", eur(high.others)],
    ["Varlık göstergesi (ISP)", eur(high.isp), true],
    ["ISR + %20 × ISP", eur(high.isr + iseeRules.assetShare * high.isp)],
    ["Ölçek", `÷ ${high.scale.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`],
    ["ISEE", eur(high.isee), true],
  ];

  // Say which of the two limits is the problem when only one of them is.
  const verdictText =
    state === "below"
      ? "EDISU eşiğinin altında görünüyorsunuz."
      : state === "edge"
        ? "Sınırdasınız: sonuç, EDISU'nun 13. maaşı ekleyip eklemeyeceğine bağlı."
        : low.isee <= iseeRules.limits.isee
          ? "ISEE uygun, ancak varlık göstergesi (ISPE) sınırı aşıyor."
          : "EDISU eşiğinin üstünde görünüyorsunuz.";

  return (
    <section className="section section--paper isee" id="isee" aria-labelledby="isee-title">
      <div className="wrap">
        <div className="section-head section-head--split isee__head">
          <div className="section-head">
            <Heading eyebrow={isee.eyebrow} eyebrowIt={isee.eyebrowIt} title={isee.title} emphasis={isee.titleEmphasis} id="isee-title" />
          </div>
          <p className="lead" data-reveal>
            {isee.lead}
          </p>
        </div>

        <div className="isee__body">
          <div className="isee__main">
            <form className="isee__form isee__card" data-reveal onSubmit={(e) => e.preventDefault()}>
              <fieldset>
                <legend>Aile</legend>
                <Stepper label="Hanedeki kişi sayısı" hint="siz ve kardeşleriniz dahil" value={v.members} min={1} max={10} onChange={(n) => setV((p) => ({ ...p, members: n, children: Math.min(p.children, n), disabled: Math.min(p.disabled, n) }))} />
              </fieldset>

              <fieldset>
                <legend>Gelir</legend>
                <Money label="Yıllık brüt maaş ve emekli geliri" hint="18 yaşını doldurmuş herkesin toplamı" value={v.wage} rate={v.rate} onChange={(n) => set("wage", n)} />
                {v.wage > 0 && (
                  <div className="isee__choice" role="radiogroup" aria-label="Gelir belgesi ikramiye ve 13. maaşın dahil olduğunu yazıyor mu?" aria-describedby="isee-bonus-help">
                    <span className="isee__choice-label">Gelir belgesi ikramiye ve 13. maaşın dahil olduğunu yazıyor mu?</span>
                    <div>
                      {bonusOptions.map((o) => (
                        <label key={o.value} className="isee__pill">
                          <input type="radio" name="isee-bonus" value={o.value} checked={v.bonus === o.value} onChange={() => set("bonus", o.value)} />
                          <span>{o.label}</span>
                        </label>
                      ))}
                    </div>
                    <p className="isee__help" id="isee-bonus-help">
                      {isee.bonusHelp}
                    </p>
                  </div>
                )}
                <Money label="Diğer yıllık brüt gelirler" hint="serbest meslek kârı, kira, faiz, devlet desteği" value={v.otherIncome} rate={v.rate} onChange={(n) => set("otherIncome", n)} />
                <div className="isee__choice" role="radiogroup" aria-label="Ailenin oturduğu ev">
                  <span className="isee__choice-label">Aileniz nerede oturuyor?</span>
                  <div>
                    {housingOptions.map((o) => (
                      <label key={o.value} className="isee__pill">
                        <input type="radio" name="isee-housing" value={o.value} checked={v.housing === o.value} onChange={() => set("housing", o.value)} />
                        <span>{o.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {v.housing === "rent" && <Money label="Yıllık kira" hint="gelirden düşülür, en fazla 7.000 €" value={v.rent} rate={v.rate} onChange={(n) => set("rent", n)} />}
              </fieldset>

              <fieldset>
                <legend>Varlıklar</legend>
                <Money label="Banka hesapları ve birikimler" hint="31 Aralık bakiyesi, fon ve hisseler dahil" value={v.savings} rate={v.rate} onChange={(n) => set("savings", n)} />
                <div className="isee__row">
                  {v.housing === "own" && <Area label="Oturduğunuz ev" value={v.homeSqm} onChange={(n) => set("homeSqm", n)} />}
                  <Area label="Başka ev, dükkân, yazlık" hint="arsa, tarla hariç" value={v.otherSqm} onChange={(n) => set("otherSqm", n)} />
                </div>
                <Money label="Evler için kalan kredi borcu" hint="varsa" value={v.mortgage} rate={v.rate} onChange={(n) => set("mortgage", n)} />
              </fieldset>

              <details className="isee__more">
                <summary>Ek ayarlar: kur, olası ek indirimler</summary>
                <div className="isee__more-body">
                  <div className="isee__field">
                    <label htmlFor="isee-rate">
                      1 € kaç TL? <span className="isee__hint">{iseeRules.rate.date} referans kuru</span>
                    </label>
                    <div className="isee__input">
                      <input
                        id="isee-rate"
                        inputMode="decimal"
                        value={rateText}
                        onChange={(e) => {
                          setRateText(e.target.value);
                          const n = parseRate(e.target.value);
                          if (n > 0 && n < 10000) set("rate", n);
                        }}
                      />
                      <span>TL</span>
                    </div>
                  </div>
                  <Stepper label="Çocuk sayısı" hint="siz dahil" value={v.children} min={0} max={v.members} onChange={(n) => set("children", n)} />
                  <Stepper label="Engelli üye sayısı" value={v.disabled} min={0} max={v.members} onChange={(n) => set("disabled", n)} />
                  <label className="isee__check">
                    <input type="checkbox" checked={v.workingParents} onChange={(e) => set("workingParents", e.target.checked)} />
                    <span>18 yaşından küçük kardeşim var ve iki ebeveyn de (ya da tek ebeveyn) çalıştı</span>
                  </label>
                </div>
              </details>
              {touched && (
                <button type="button" className="isee__reset" onClick={reset}>
                  Formu temizle
                </button>
              )}
            </form>
            <div className="isee__how" data-reveal>
              <p className="isee__formula">{isee.formula}</p>
              <dl>
                {isee.how.map((h) => (
                  <div key={h.k}>
                    <dt>{h.k}</dt>
                    <dd>{h.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="isee__sources" data-reveal>
              <p className="isee__sources-title">Kaynaklar</p>
              <ul>
                {isee.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="isee__result" data-reveal data-state={ready ? state : "empty"}>
            <p className="isee__region">{isee.region}</p>
            {!ready ? (
              <p className="isee__empty">Sonucu görmek için hanenin yıllık brüt gelirini girin.</p>
            ) : (
              <>
                <p className="isee__label">Tahmini ISEE parificato</p>
                <p className="isee__value">{iseeText}</p>
                <div className="isee__gauge" aria-hidden="true">
                  <span className="isee__gauge-range" style={{ left: pct(low.isee), width: `calc(${pct(high.isee)} - ${pct(low.isee)})` }} />
                  <span className="isee__gauge-dot" style={{ left: pct(high.isee) }} />
                  <span className="isee__gauge-limit" style={{ left: pct(iseeRules.limits.isee) }}>
                    <em>Eşik {eur(iseeRules.limits.isee)}</em>
                  </span>
                </div>
                <p className="isee__verdict" role="status">
                  {verdictText}
                </p>

                {!same && <p className="isee__tip">Gelir belgesi sorusunu yanıtlayınca sonuç tek rakama iner.</p>}

                <dl className="isee__facts">
                  <div>
                    <dt>ISEE eşiği</dt>
                    <dd>{eur2(iseeRules.limits.isee)}</dd>
                  </div>
                  <div data-over={high.ispe > iseeRules.limits.ispe || undefined}>
                    <dt>Varlık göstergesi (ISPE)</dt>
                    <dd>
                      {eur(high.ispe)} <small>/ en fazla {eur(iseeRules.limits.ispe)}</small>
                    </dd>
                  </div>
                  {margin !== null && (
                    <div>
                      <dt>{margin >= 0 ? "Eşiğe kalan pay (yıllık brüt gelir)" : "Eşiği aşan yıllık brüt gelir"}</dt>
                      <dd>{marginText}</dd>
                    </div>
                  )}
                  {state !== "above" && (
                    <div className="isee__grant">
                      <dt>Tahmini yıllık burs (kirada kalan öğrenci)</dt>
                      <dd>{grantText}</dd>
                    </div>
                  )}
                </dl>
                {state !== "above" && (
                  <label className="isee__check isee__check--dark">
                    <input type="checkbox" checked={stem} onChange={(e) => setStem(e.target.checked)} />
                    <span>Kız öğrenciyim ve STEM bölümüne başvuruyorum (daha yüksek tutar)</span>
                  </label>
                )}

                <details className="isee__breakdown">
                  <summary>Hesabın ayrıntısı</summary>
                  <table>
                    {!same && <caption>{high.thirteenth > 0 ? "13. maaş eklenmiş hâliyle" : "13. maaş eklenmeden"}</caption>}
                    <tbody>
                      {rows.map(([label, value, total]) => (
                        <tr key={label} data-total={total || undefined}>
                          <th scope="row">{label}</th>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {couldDrop && (
                    <p>
                      İtalya'daki ISEE'de aile yapısına ve kişi sayısına göre ek indirimler de var. EDISU'nun parificato rehberinde bunlar yazmıyor; uygulanırsa ISEE {eur(floor.isee)} düzeyine kadar inebilir
                      {state === "above" && fits(floor) ? " ve eşiğin altında kalabilir" : ""}.
                    </p>
                  )}
                </details>

                <a className="btn btn--lime isee__cta" href="#iletisim" onClick={prefill}>
                  Burs dosyamı hazırlayalım <Arrow />
                </a>
                <button type="button" className="link isee__print" onClick={() => window.print()}>
                  Sonucu yazdır ya da PDF olarak kaydet
                </button>
              </>
            )}
            <p className="isee__note">{isee.yearNote}</p>
            <p className="isee__note">{isee.disclaimer}</p>
            <p className="isee__note">{isee.polito}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stepper({ label, hint, value, min, max, onChange }: { label: string; hint?: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div className="isee__field">
      <span className="isee__field-label" id={id}>
        {label} {hint && <span className="isee__hint">{hint}</span>}
      </span>
      <div className="isee__stepper" role="group" aria-labelledby={id}>
        <button type="button" aria-label={`${label}: azalt`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`${label}: artır`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          +
        </button>
      </div>
    </div>
  );
}

function Money({ label, hint, value, rate, onChange }: { label: string; hint?: string; value: number; rate: number; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div className="isee__field">
      <label htmlFor={id}>
        {label} {hint && <span className="isee__hint">{hint}</span>}
      </label>
      <div className="isee__input">
        <input id={id} inputMode="numeric" autoComplete="off" placeholder="0" maxLength={15} value={grouped(value)} onChange={(e) => onChange(digits(e.target.value))} aria-describedby={value > 0 ? `${id}-eur` : undefined} />
        <span>TL</span>
      </div>
      {value > 0 && rate > 0 && (
        <span className="isee__eur" id={`${id}-eur`}>
          ≈ {eur(value / rate)}
        </span>
      )}
    </div>
  );
}

function Area({ label, hint, value, onChange }: { label: string; hint?: string; value: number; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div className="isee__field">
      <label htmlFor={id}>
        {label} {hint && <span className="isee__hint">{hint}</span>}
      </label>
      <div className="isee__input">
        <input id={id} inputMode="numeric" autoComplete="off" placeholder="0" maxLength={7} value={grouped(value)} onChange={(e) => onChange(digits(e.target.value))} aria-describedby={value > 0 ? `${id}-eur` : undefined} />
        <span>m²</span>
      </div>
      {value > 0 && (
        <span className="isee__eur" id={`${id}-eur`}>
          ≈ {eur(value * iseeRules.perSqm)} sayılır
        </span>
      )}
    </div>
  );
}
