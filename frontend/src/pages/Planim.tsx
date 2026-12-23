import { useEffect, useMemo, useState } from "react";
import { Arrow, Heading } from "../components/ui/Heading";
import { buildCalendar, downloadIcs } from "../ics";
import { decodePlan, encodePlan, planYears, stopsFor, usePlan, type PlanState } from "../plan-store";
import { backPlan, day, iso, nextDate, RELIGIOUS_UNTIL, workdaysUntil } from "../planner";
import { storePrefill } from "../prefill";
import { plan, planner } from "../tools-content";
import { PageShell } from "./PageShell";
import "./Planim.css";

const long = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
const weekday = (d: Date) => d.toLocaleDateString("tr-TR", { weekday: "long" });
const levelLabel = (p: PlanState) => (p.level === "lisans" ? "Lisans" : "Yüksek lisans");

export function Planim() {
  const { state, update, reset } = usePlan();
  const [note, setNote] = useState("");
  const [confirming, setConfirming] = useState(false);
  const stops = stopsFor(state);
  const total = stops.reduce((n, s) => n + s.tasks.length, 0);
  const left = stops.reduce((n, s) => n + s.left, 0);
  const percent = total ? Math.round(((total - left) / total) * 100) : 0;
  const currentStop = stops.find((s) => s.left > 0);
  const next = currentStop?.tasks.find((t) => !state.done.includes(t.id));

  // A link from another device adds its finished jobs to the ones here; nothing already ticked is lost.
  useEffect(() => {
    const linked = decodePlan(window.location.hash);
    if (linked) {
      update({ ...linked, done: [...new Set([...state.done, ...linked.done])] });
      history.replaceState(null, "", window.location.pathname);
      setNote("Bağlantıdaki plan açıldı.");
    } else if (window.location.hash.length > 1) {
      // The page is drawn after the browser looked for the anchor
      const el = document.getElementById(window.location.hash.slice(1));
      el?.scrollIntoView();
      el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }
    // Only when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (id: string) => update({ done: state.done.includes(id) ? state.done.filter((x) => x !== id) : [...state.done, id] });

  const copyLink = async () => {
    const url = `${window.location.origin}/planim#${encodePlan(state)}`;
    try {
      await navigator.clipboard.writeText(url);
      setNote("Bağlantı kopyalandı. Öbür cihazda açın, planınız orada da görünür.");
    } catch {
      setNote(url);
    }
  };
  const askUs = () =>
    storePrefill({
      level: state.level,
      message: `Planım: ${levelLabel(state)}, Eylül ${state.year}. ${total} işin ${total - left} tanesi bitti.${next ? ` Sıradaki iş: ${next.text}.` : ""}`,
    });

  return (
    <PageShell current="/planim">
      <section className="section plan" aria-labelledby="plan-title">
        <div className="wrap plan__head">
          <div className="plan__intro">
            <Heading as="h1" eyebrow={plan.eyebrow} eyebrowIt={plan.eyebrowIt} title={plan.title} emphasis={plan.titleEmphasis} id="plan-title" />
            <p className="lead">{plan.lead}</p>
            <div className="plan__setup">
              <Choice legend="Seviye" name="level" value={state.level} options={[["lisans", "Lisans"], ["yuksek-lisans", "Yüksek lisans"]]} onChange={(v) => update({ level: v as PlanState["level"] })} />
              <Choice legend="Başlangıç" name="year" value={String(state.year)} options={planYears().map((y) => [String(y), `Eylül ${y}`])} onChange={(v) => update({ year: Number(v) })} />
              <Choice legend="Burs" name="burs" value={state.burs ? "1" : "0"} options={[["1", "Başvuracağım"], ["0", "Başvurmayacağım"]]} onChange={(v) => update({ burs: v === "1" })} />
            </div>
          </div>

          {/* The ticket: where you are and what comes next */}
          <div className="ticket">
            <p className="ticket__route">
              <span>
                <small>Kalkış</small> Türkiye
              </span>
              <Arrow />
              <span>
                <small>Varış</small> Italia
              </span>
            </p>
            <p className="ticket__meta">
              {levelLabel(state)}, Eylül {state.year}
            </p>
            <div className="ticket__bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Plan ilerlemesi">
              <span style={{ width: `${percent}%` }} />
            </div>
            <p className="ticket__done" role="status">
              {total} işin {total - left} tanesi bitti
            </p>
            <div className="ticket__next">
              {next && currentStop ? (
                <>
                  <small>Sıradaki iş, {currentStop.name}</small>
                  <a href={`#is-${next.id}`}>{next.text}</a>
                </>
              ) : (
                <>
                  <small>Hepsi tamam</small>
                  <span>Buon viaggio!</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper line" aria-label="Duraklar ve işler">
        <div className="wrap">
          <ol className="line__stops">
            {stops.map((s) => (
              <li key={s.id} id={`durak-${s.id}`} data-state={s.left === 0 ? "done" : s === currentStop ? "now" : undefined}>
                <div className="line__name">
                  <h2>
                    {s.name} <em lang="it">{s.it}</em>
                  </h2>
                  <p>{s.when}</p>
                  <p className="line__left">{s.left === 0 ? "Tamamlandı" : `${s.left} iş kaldı`}</p>
                </div>
                <ul>
                  {s.tasks.map((t) => (
                    <li key={t.id} id={`is-${t.id}`}>
                      <label>
                        <input type="checkbox" checked={state.done.includes(t.id)} onChange={() => toggle(t.id)} />
                        <span className="line__box" aria-hidden="true" />
                        <span className="line__text">
                          <span>{t.text}</span>
                          {t.family && (
                            <>
                              {" "}
                              <b>Aile ile</b>
                            </>
                          )}
                          {t.tip && <small>{t.tip}</small>}
                        </span>
                      </label>
                      {t.href && (
                        <a href={t.href} aria-label={`${t.text}: yardımcı sayfayı açın`} {...(t.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>
                          Açın
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="line__tools">
            <button type="button" className="btn btn--ink" onClick={copyLink}>
              Başka cihaza taşıyın
            </button>
            <button type="button" className="line__tool" onClick={() => window.print()}>
              Yazdırın
            </button>
            {confirming ? (
              <span className="line__confirm">
                Bütün işaretler silinecek.
                <button
                  type="button"
                  className="line__tool"
                  onClick={() => {
                    reset();
                    setConfirming(false);
                    setNote("Plan silindi.");
                  }}
                >
                  Planı silin
                </button>
                <button type="button" className="line__tool" onClick={() => setConfirming(false)}>
                  Vazgeçin
                </button>
              </span>
            ) : (
              <button type="button" className="line__tool" onClick={() => setConfirming(true)}>
                Baştan başlayın
              </button>
            )}
            <p className="line__note" role="status">
              {note}
            </p>
          </div>
        </div>
      </section>

      <Backwards />

      <section className="section section--deep plan-cta" aria-labelledby="plan-cta-title">
        <div className="wrap">
          <h2 className="title" id="plan-cta-title">
            Takıldığınız durakta <em>biz varız.</em>
          </h2>
          <p className="lead">Planınızın özetini forma ekleyelim, ücretsiz ön görüşmede kaldığınız yerden konuşalım.</p>
          <a className="btn btn--lime" href="/#iletisim" onClick={askUs}>
            Planımı görüşelim <Arrow />
          </a>
        </div>
      </section>
    </PageShell>
  );
}

function Choice({ legend, name, value, options, onChange }: { legend: string; name: string; value: string; options: string[][]; onChange: (v: string) => void }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      {options.map(([v, label]) => (
        <label key={v}>
          <input type="radio" name={name} value={v} checked={v === value} onChange={() => onChange(v)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** "Ne zaman başlamalısınız?": the latest start for each job, counted back from a deadline. */
function Backwards() {
  const today = useMemo(() => new Date(), []);
  const [goalId, setGoalId] = useState(planner.goals[0].id);
  const goal = planner.goals.find((g) => g.id === goalId) ?? planner.goals[0];
  const [dates, setDates] = useState<Record<string, string>>({});
  const value = dates[goal.id] ?? iso(nextDate(goal.monthDay, today, 60));
  const valid = /^20\d\d-\d\d-\d\d$/.test(value);
  const slots = useMemo(() => (valid ? backPlan(goal.jobs, day(value)) : []), [goal, value, valid]);
  const first = slots[0];
  const lead = first ? workdaysUntil(first.start, today) : 0;

  const calendar = () =>
    downloadIcs(
      `eduto-${goal.id}-takvimi.ics`,
      buildCalendar(
        `Eduto · ${goal.label}`,
        slots.map((s) => ({
          uid: `${goal.id}-${value}-${s.job.id}`,
          date: s.start,
          summary: `En geç bugün: ${s.job.name}`,
          description: `${s.job.where}, yaklaşık ${s.job.days} iş günü. Hedef: ${goal.label}, ${long(day(value))}. Süreler tahminidir.`,
          url: `${window.location.origin}/planim#takvim`,
          alarm: s.job.name,
        })),
      ),
    );

  return (
    <section className="section section--light back" id="takvim" aria-labelledby="back-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 className="title" id="back-title">
            {planner.title} <em>{planner.titleEmphasis}</em>
          </h2>
          <p className="lead">{planner.lead}</p>
        </div>

        <div className="back__form">
          <Choice legend="Hedef" name="goal" value={goal.id} options={planner.goals.map((g) => [g.id, g.label])} onChange={setGoalId} />
          <div className="back__date">
            <label htmlFor="back-date">Son tarih</label>
            <input id="back-date" type="date" value={value} min={iso(today)} max={`${today.getFullYear() + 3}-12-31`} onChange={(e) => setDates((d) => ({ ...d, [goal.id]: e.target.value }))} aria-describedby="back-date-note" />
            <p id="back-date-note">{goal.dateNote}</p>
          </div>
        </div>

        {first ? (
          <>
            <p className="back__verdict" role="status" data-late={lead < 0 || undefined}>
              {lead < 0 ? (
                <>
                  <strong>Bu tarih için {-lead} iş günü geç.</strong> İlk işin {long(first.start)} tarihinde başlaması gerekirdi. Tarihi erteleyemiyorsanız aynı anda yürüyebilecek işleri birlikte ayıralım.
                </>
              ) : (
                <>
                  <strong>
                    En geç {long(first.start)} {weekday(first.start)} başlayın.
                  </strong>{" "}
                  {lead === 0 ? "Bu, bugün." : `Buna ${lead} iş günü var.`}
                </>
              )}
            </p>
            <table className="back__table">
              <caption className="sr-only">{goal.label} için son tarihten geriye doğru iş listesi</caption>
              <thead>
                <tr>
                  <th scope="col">En geç başlangıç</th>
                  <th scope="col">İş</th>
                  <th scope="col">Nerede</th>
                  <th scope="col">Süre</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((s) => (
                  <tr key={s.job.id} data-late={workdaysUntil(s.start, today) < 0 || undefined}>
                    <th scope="row">
                      {long(s.start)} <small>{weekday(s.start)}</small>
                    </th>
                    <td>
                      {s.job.name}
                      {s.movedFor && <small>Öne alındı: {s.movedFor}.</small>}
                    </td>
                    <td data-label="Nerede">{s.job.where}</td>
                    <td data-label="Süre">
                      {s.job.days} iş günü <small>{s.job.official ? "resmi süre" : "tahmini"}</small>
                    </td>
                  </tr>
                ))}
                <tr className="back__end">
                  <th scope="row">
                    {long(day(value))} <small>{weekday(day(value))}</small>
                  </th>
                  <td colSpan={3}>Son tarih: {goal.label}</td>
                </tr>
              </tbody>
            </table>
            <div className="back__foot">
              <button type="button" className="btn btn--ink" onClick={calendar}>
                Takviminize ekleyin
              </button>
              <p>
                {goal.note} {day(value).getFullYear() > RELIGIOUS_UNTIL && `${RELIGIOUS_UNTIL} sonrasının dini bayramları henüz hesaba katılmadı.`}
              </p>
            </div>
          </>
        ) : (
          <p className="back__verdict">Takvimi görmek için geçerli bir tarih seçin.</p>
        )}
      </div>
    </section>
  );
}
