import { timeline } from "../content";
import { buildIcs, downloadIcs, intakesAhead } from "../ics";
import { Arrow, Heading } from "./ui/Heading";
import "./Timeline.css";

/** True if the current month falls inside [from, to] (ranges may wrap past December). */
function isNow(months: number[] | null, month: number) {
  if (!months) return false;
  const [from, to] = months;
  return from <= to ? month >= from && month <= to : month >= from || month <= to;
}

/** Birden çok adım aynı aya denk gelirse yalnızca en son başlayanı işaretle. */
function currentStep(steps: { months: number[] | null }[], month: number) {
  let best = -1;
  let bestAge = 13;
  steps.forEach((s, i) => {
    if (!s.months || !isNow(s.months, month)) return;
    const age = (month - s.months[0] + 12) % 12;
    if (age < bestAge) { bestAge = age; best = i; }
  });
  return best;
}

export function Timeline() {
  const today = new Date();
  const now = currentStep(timeline.steps, today.getMonth() + 1);
  const intakes = intakesAhead(timeline.steps, today);
  return (
    <section className="section timeline" id="surec" aria-labelledby="timeline-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head timeline__titles">
            <Heading eyebrow={timeline.eyebrow} eyebrowIt={timeline.eyebrowIt} title={timeline.title} emphasis={timeline.titleEmphasis} id="timeline-title" />
          </div>
          <div className="timeline__intro" data-reveal>
            <p className="lead">{timeline.lead}</p>
            <p className="timeline__note">{timeline.note}</p>
            <p>
              <a className="link" href="/planim">
                Kendi planınızı oluşturun <Arrow />
              </a>
            </p>
            {intakes.length > 0 && (
              <div className="timeline__ics">
                <p id="ics-label">Adımların başlangıcını takviminize hatırlatma olarak ekleyin:</p>
                <div role="group" aria-labelledby="ics-label">
                  {intakes.map(({ year, reminders }) => (
                    <button
                      key={year}
                      type="button"
                      className="link"
                      onClick={() =>
                        downloadIcs(`eduto-basvuru-takvimi-${year}.ics`, buildIcs(year, reminders, location.origin + "/#surec"))
                      }
                    >
                      Eylül {year} dönemi
                      <span className="timeline__ics-count">{reminders.length} hatırlatma</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <ol className="timeline__list">
          {timeline.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              data-now={i === now || undefined}
              style={{ ["--delay" as string]: `${(i % 3) * 0.08}s` }}
            >
              <div className="timeline__marker">
                <span className="timeline__dot">{String(i + 1).padStart(2, "0")}</span>
                <span className="timeline__when">{step.when}</span>
                {i === now && <span className="timeline__now">Şu an</span>}
              </div>
              <div className="timeline__body">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
