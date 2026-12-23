import { useEffect, useState } from "react";
import { Arrow, Heading } from "../components/ui/Heading";
import { iseeRules } from "../content";
import { storePrefill } from "../prefill";
import type { QuickState } from "../quick";
import { whatsappUrl } from "../site";
import { eur, fx, parents, quick, tl } from "../tools-content";
import { PageShell } from "./PageShell";
import "./Veliler.css";

const readState = (): QuickState | null => (window.location.hash.match(/^#sonuc=(uygun|sinirda|ustunde)$/)?.[1] as QuickState) ?? null;

export function Veliler() {
  const [shared, setShared] = useState(readState);
  useEffect(() => {
    const onHash = () => setShared(readState());
    window.addEventListener("hashchange", onHash);
    // The page is drawn after the browser looked for the anchor (/veliler#butce)
    if (window.location.hash.length > 1 && !readState()) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const s = shared && quick.states[shared];

  return (
    <PageShell current="/veliler">
      <section className="section parents" aria-labelledby="parents-title">
        <div className="wrap parents__head">
          <div className="parents__intro">
            <Heading as="h1" eyebrow={parents.eyebrow} eyebrowIt={parents.eyebrowIt} title={parents.title} emphasis={parents.titleEmphasis} id="parents-title" />
            <p className="lead">{parents.lead}</p>
          </div>
          <div className="parents__note">
            {s ? (
              <>
                <p>Çocuğunuzun burs testi sonucu</p>
                <strong>{s.short}</strong>
                <p>
                  {shared === "uygun" && "Ailenizin gelir ve varlığı, Torino'daki burs sınırının altında görünüyor. Sıradaki iş, kesin rakamlarla hesaplamak ve belgeleri toplamak."}
                  {shared === "sinirda" && "Sonuç kesin rakamlara bağlı. Ayrıntılı hesaplayıcıyı gelir belgeleriniz elinizdeyken birlikte doldurun."}
                  {shared === "ustunde" && "Bölgesel burs düşük bir ihtimal. Aşağıdaki bütçeyi burssuz hesaplayın."}
                </p>
                <p className="parents__small">Ön tahmindir, burs hakkı vermez. Gelir ve birikim rakamlarınız bu bağlantıda yer almaz.</p>
              </>
            ) : (
              <>
                <p>Önce burs ihtimaline bakın</p>
                <strong>4 soru, 1 dakika</strong>
                <p>Rakam yazmadan, aralık seçerek. Cevaplar tarayıcınızdan çıkmaz.</p>
              </>
            )}
            <a className="parents__link" href={s ? "/#isee" : "/#burs-testi"}>
              {s ? "Ayrıntılı ISEE hesabı" : "Burs testini yapın"} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <Budget />

      <section className="section section--light costs" aria-labelledby="costs-title">
        <div className="wrap">
          <h2 className="title" id="costs-title">
            Hangi masraf, <em>ne kadar?</em>
          </h2>
          <dl className="costs__list">
            {parents.costs.map((c) => (
              <div key={c.k}>
                <dt>{c.k}</dt>
                <dd>
                  <strong>{c.v}</strong>
                  <span>{c.note}</span>
                  <a href={c.source.url} {...(c.source.url.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>
                    {c.source.label}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--paper family" aria-labelledby="docs-title">
        <div className="wrap family__grid">
          <div>
            <h2 className="title" id="docs-title">
              {parents.docsTitle}
            </h2>
            <ol className="family__docs">
              {parents.docs.map((d) => (
                <li key={d.k}>
                  <strong>{d.k}</strong> {d.v}
                </li>
              ))}
            </ol>
            <p>
              Belgeler apostil ve yeminli tercüme ister. <a href="/planim#takvim">En geç ne zaman başlamanız gerektiğini hesaplayın.</a>
            </p>
          </div>
          <div className="family__safe">
            <h2>{parents.safeTitle}</h2>
            <dl>
              {parents.safe.map((x) => (
                <div key={x.k}>
                  <dt>{x.k}</dt>
                  <dd>{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--light pfaq" aria-labelledby="pfaq-title">
        <div className="wrap pfaq__grid">
          <h2 className="title" id="pfaq-title">
            {parents.faqTitle}
          </h2>
          <div>
            {parents.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep parents-cta" aria-labelledby="pcta-title">
        <div className="wrap">
          <h2 className="title" id="pcta-title">
            Görüşmeye <em>siz de katılın.</em>
          </h2>
          <p className="lead">Ön görüşme ücretsizdir. Çocuğunuzla birlikte gelin, bütçeyi ve takvimi beraber konuşalım.</p>
          <div>
            <a className="btn btn--lime" href="/#iletisim" onClick={() => storePrefill({ message: "Veliyim, ön görüşmeye çocuğumla birlikte katılmak istiyorum." })}>
              Ücretsiz ön görüşme <Arrow />
            </a>
            {whatsappUrl && (
              <a className="link" href={whatsappUrl} target="_blank" rel="noopener">
                WhatsApp'tan yazın
              </a>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

const grants = iseeRules.grantFuoriSede.map((g) => g.amount);
const grantMin = Math.min(...grants);
const grantMax = Math.max(...grants);

/** First-year budget: living costs for the chosen months, tuition and the one-off papers, with or without a grant. */
function Budget() {
  const [city, setCity] = useState(parents.cities[0].name);
  const [months, setMonths] = useState(10);
  const [grant, setGrant] = useState(false);
  const c = parents.cities.find((x) => x.name === city) ?? parents.cities[0];
  const papers = parents.once.permit + parents.once.visaTl / fx.rate + parents.once.health;
  const living = [c.min * months, c.max * months];
  const tuition = grant ? [0, 0] : [parents.tuition.min, parents.tuition.max];
  const cost = [living[0] + tuition[0] + papers, living[1] + tuition[1] + papers];
  const total = grant ? [Math.max(0, cost[0] - grantMax), cost[1] - grantMin] : cost;
  const round = (n: number) => Math.round(n / 50) * 50;
  const range = (a: number[]) => (a[0] === a[1] ? eur(round(a[0])) : `${eur(round(a[0]))} – ${eur(round(a[1]))}`);

  return (
    <section className="section section--paper budget" id="butce" aria-labelledby="budget-title">
      <div className="wrap budget__grid">
        <div className="budget__form">
          <h2 className="title" id="budget-title">
            İlk yıl <em>toplam ne tutar?</em>
          </h2>
          <fieldset>
            <legend>Şehir</legend>
            {parents.cities.map((x) => (
              <label key={x.name}>
                <input type="radio" name="city" checked={x.name === city} onChange={() => setCity(x.name)} />
                <span>{x.name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>İtalya'da geçecek süre</legend>
            {[10, 12].map((m) => (
              <label key={m}>
                <input type="radio" name="months" checked={m === months} onChange={() => setMonths(m)} />
                <span>{m} ay</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Bölgesel burs</legend>
            {[false, true].map((g) => (
              <label key={String(g)}>
                <input type="radio" name="grant" checked={g === grant} onChange={() => setGrant(g)} />
                <span>{g ? "Burs çıkarsa" : "Burssuz"}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="budget__sum">
          <p>
            {city}, {months} ay, {grant ? "burslu" : "burssuz"}
          </p>
          <p className="budget__total" role="status">
            {range(total)}
          </p>
          <p>
            Yaklaşık {tl(total[0], 10_000)} – {tl(total[1], 10_000)}
          </p>
          <dl>
            <div>
              <dt>Yaşam, kira dahil</dt>
              <dd>{range(living)}</dd>
            </div>
            <div>
              <dt>Okul harcı</dt>
              <dd>{grant ? "0 €" : range(tuition)}</dd>
            </div>
            <div>
              <dt>Vize, oturum izni, sağlık kaydı</dt>
              <dd>{range([papers, papers])}</dd>
            </div>
            {grant && (
              <div>
                <dt>Burs ödemesi</dt>
                <dd>− {eur(round(grantMin))} – {eur(round(grantMax))}</dd>
              </div>
            )}
          </dl>
          <p className="budget__note">
            Uçak, depozito, sınav ve tercüme masrafları dahil değil. {grant && "Burs tutarı Torino (EDISU 2026/27) içindir; diğer bölgelerde değişir. Ödeme okul başladıktan sonra taksitle gelir. "}1 € = {fx.rate.toLocaleString("tr-TR")} TL ({fx.date}).
          </p>
        </div>
      </div>
    </section>
  );
}
