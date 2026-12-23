import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { contact, pricing, proverb, upcomingTerms } from "../content";
import { PREFILL_EVENT, type Prefill } from "./Finder";
import { takePrefill } from "../prefill";
import { PACKAGE_EVENT, packageLabel } from "./Pricing";
import { emailSuggestion } from "../email";
import { site, whatsappUrl } from "../site";
import { Arrow, Heading, Tricolore } from "./ui/Heading";
import "./Contact.css";

type Level = "lisans" | "yuksek-lisans" | "henuz-karar-vermedim";

type FormState = {
  name: string;
  email: string;
  phone: string;
  level: Level | "";
  field: string;
  term: string;
  message: string;
  stage: string;
  channel: string;
  contactTime: string;
  package: string;
  source: string;
  consent: boolean;
  website: string; // honeypot
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  level: "",
  field: "",
  term: "",
  message: "",
  stage: "",
  channel: "",
  contactTime: "",
  package: "",
  source: "",
  consent: false,
  website: "",
};

const sources = ["Instagram", "Google", "Arkadaş / tanıdık tavsiyesi", "Diğer"];
const stages = ["Lise 10. sınıf", "Lise 11. sınıf", "Lise 12. sınıf", "Lise mezunu", "Üniversite öğrencisi", "Üniversite mezunu"];
const channels = ["WhatsApp", "Telefon", "E-posta"];
const contactTimes = ["Fark etmez", "Sabah (09–12)", "Öğleden sonra (12–17)", "Akşam (17–21)"];

const packageGroups = pricing.groups.map((g) => ({ title: g.title, options: g.packages.map(packageLabel) }));

// Unsent answers are kept in this browser so a closed tab does not lose them.
// Consent is never restored: it has to be given again each time.
const DRAFT_KEY = "eduto-form-taslak";

function loadDraft(): FormState {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (saved && typeof saved === "object") {
      const draft = { ...initial };
      for (const key of ["name", "email", "phone", "level", "field", "term", "message", "stage", "channel", "contactTime", "package", "source"] as const) {
        if (typeof saved[key] === "string") (draft[key] as string) = saved[key];
      }
      return draft;
    }
  } catch {
    /* private mode or broken JSON: start empty */
  }
  return initial;
}

function saveDraft(f: FormState) {
  try {
    const { consent: _c, website: _w, ...rest } = f;
    if (Object.values(rest).some(Boolean)) localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* storage unavailable */
  }
}

/** "Eylül 2027" → a short note on how much time is left before the September start. */
function termHint(term: string, now = new Date()): string {
  const year = Number(term.match(/\d{4}/)?.[0]);
  if (!year) return "";
  const months = (year - now.getFullYear()) * 12 + (8 - now.getMonth());
  if (months <= 0) return "";
  const lead = `${term} dönemine yaklaşık ${months} ay var:`;
  if (months >= 10) return `${lead} başlamak için en iyi zaman.`;
  if (months >= 6) return `${lead} başvuru dönemi açık, vakit kaybetmeden başlayalım.`;
  return `${lead} süre kısa, bazı üniversitelerde son tarihler geçmiş olabilir. Hemen konuşalım.`;
}

/** ?utm_source=instagram (bio link) or ?ref=google → the matching "Bizi nereden duydunuz?" answer. */
function sourceFromUrl(): string {
  try {
    const q = new URLSearchParams(window.location.search);
    const from = (q.get("utm_source") || q.get("ref") || "").toLowerCase();
    if (from.startsWith("ig") || from.includes("instagram")) return "Instagram";
    if (from.includes("google")) return "Google";
  } catch {
    /* no window.location (tests) */
  }
  return "";
}

/** The answers as a WhatsApp message, so a request also reaches us when the form cannot be sent. */
function whatsappSummary(f: FormState, levelLabel: string): string {
  if (!site.whatsapp) return "";
  const lines = [
    "Merhaba! Sitedeki ön görüşme formunu doldurdum:",
    `Ad: ${f.name.trim()}`,
    f.email.trim() && `E-posta: ${f.email.trim()}`,
    f.phone.trim() && `Telefon: ${f.phone.trim()}`,
    levelLabel && `Seviye: ${levelLabel}`,
    f.field.trim() && `Alan: ${f.field.trim()}`,
    f.term && `Dönem: ${f.term}`,
    f.package && `Paket: ${f.package}`,
    f.message.trim() && `Not: ${f.message.trim().slice(0, 400)}`,
  ].filter(Boolean);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

const levels: { value: Level; label: string }[] = [
  { value: "lisans", label: "Lisans" },
  { value: "yuksek-lisans", label: "Yüksek Lisans" },
  { value: "henuz-karar-vermedim", label: "Karar vermedim" },
];

type Errors = Partial<Record<keyof FormState | "form", string>>;

const serverMessages: Errors = {
  name: "Lütfen adınızı ve soyadınızı yazın.",
  email: "Geçerli bir e-posta adresi girin.",
  phone: "Telefon numarası çok uzun.",
  level: "Lütfen bir seçim yapın.",
  field: "Bu alan en fazla 160 karakter olabilir.",
  message: "Mesajınız en fazla 2000 karakter olabilir.",
  source: "Lütfen listeden bir seçim yapın.",
  package: "Lütfen listeden bir paket seçin.",
  stage: "Lütfen listeden bir seçim yapın.",
  channel: "Lütfen listeden bir seçim yapın.",
  contactTime: "Lütfen bir seçim yapın.",
  consent: "Devam etmek için onay vermeniz gerekir.",
};

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Lütfen adınızı ve soyadınızı yazın.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Geçerli bir e-posta adresi girin.";
  if (!f.level) e.level = "Lütfen bir seçim yapın.";
  if (!f.consent) e.consent = "Devam etmek için onay vermeniz gerekir.";
  return e;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(() => {
    const draft = loadDraft();
    return draft.source ? draft : { ...draft, source: sourceFromUrl() };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const terms = useMemo(() => [...upcomingTerms(), "Henüz belli değil"], []);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status !== "sent") saveDraft(form);
  }, [form, status]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  // "Bu paketle başlayalım" in the price list pre-selects that package here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, package: value }));
      setStatus((s) => (s === "sent" ? "idle" : s));
    };
    window.addEventListener(PACKAGE_EVENT, onPick);
    return () => window.removeEventListener(PACKAGE_EVENT, onPick);
  }, []);

  // The path finder hands over its answers so nothing has to be typed twice.
  useEffect(() => {
    const apply = (d: Prefill) => {
      setForm((f) => ({
        ...f,
        level: d.level ?? f.level,
        field: d.field ?? f.field,
        package: d.package ?? f.package,
        message: d.message && !f.message.includes(d.message) ? [f.message, d.message].filter(Boolean).join("\n") : f.message,
      }));
      setStatus((s) => (s === "sent" ? "idle" : s));
    };
    const onPrefill = (e: Event) => apply((e as CustomEvent<Prefill>).detail);
    // /planim and /veliler leave their summary for this page
    const waiting = takePrefill();
    if (waiting) apply(waiting);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set =
    (key: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {
          /* storage unavailable */
        }
        setStatus("sent");
        return;
      }
      const data = await res.json().catch(() => null);
      if (res.status === 422 && Array.isArray(data?.detail)) {
        const fieldErrors: Errors = {};
        for (const d of data.detail) {
          const key = d.loc?.[d.loc.length - 1] as keyof FormState;
          if (key) fieldErrors[key] = serverMessages[key] ?? "Lütfen bu alanı kontrol edin.";
        }
        setErrors(fieldErrors);
      } else {
        setErrors({ form: typeof data?.detail === "string" ? data.detail : "Bir sorun oluştu. Lütfen tekrar deneyin." });
      }
    } catch {
      setErrors({ form: "Bağlantı kurulamadı. Lütfen tekrar deneyin ya da Instagram'dan yazın." });
    }
    setStatus("idle");
  }

  const firstName = form.name.trim().split(/\s+/)[0];
  const mailHint = emailSuggestion(form.email);
  const summaryUrl = whatsappSummary(form, levels.find((l) => l.value === form.level)?.label ?? "");

  return (
    <section className="section contact" id="iletisim" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <Heading eyebrow={contact.eyebrow} eyebrowIt={contact.eyebrowIt} title={contact.title} emphasis={contact.titleEmphasis} id="contact-title" />
          <p className="lead" data-reveal>
            {contact.lead}
          </p>

          <ul className="contact__channels" data-reveal>
            <li>
              <span>Instagram</span>
              <a href={site.instagram.dm} target="_blank" rel="noopener">
                @{site.instagram.handle}
              </a>
            </li>
            {site.email && (
              <li>
                <span>E-posta</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {whatsappUrl && (
              <li>
                <span>WhatsApp</span>
                <a href={whatsappUrl} target="_blank" rel="noopener">
                  {site.whatsappDisplay}
                </a>
              </li>
            )}
            <li>
              <span>Ofis</span>
              <a href={site.office.mapUrl} target="_blank" rel="noopener" lang="it">
                {site.office.street}, {site.office.city}
              </a>
            </li>
          </ul>

          <ol className="contact__next" data-reveal aria-label="Sonra ne olacak?">
            {contact.next.map((step, i) => (
              <li key={step.title}>
                <span className="contact__next-num">{i + 1}</span>
                <span>
                  <strong>{step.title}</strong>
                  {step.text}
                </span>
              </li>
            ))}
          </ol>

          <figure className="contact__proverb" data-reveal>
            <Tricolore />
            <blockquote lang="it">«{proverb.it}»</blockquote>
            <figcaption>
              {proverb.tr} <span>· {proverb.note}</span>
            </figcaption>
          </figure>
        </div>

        <div className="contact__card" data-reveal>
          {status === "sent" ? (
            <div className="contact__success" role="status">
              <p className="eyebrow">Talebiniz alındı</p>
              <h3 ref={successRef} tabIndex={-1}>
                Teşekkürler{firstName ? `, ${firstName}` : ""}.
              </h3>
              <p>
                Profilinizi inceleyip en kısa sürede size dönüş yapacağız.{!summaryUrl && " Acil bir sorunuz varsa Instagram'dan doğrudan yazabilirsiniz."}
              </p>
              {summaryUrl && (
                <p className="contact__success-wa">
                  Daha hızlı dönüş için cevaplarınızı WhatsApp'tan da iletebilirsiniz; mesaj hazır, yalnızca göndermeniz yeterli.
                </p>
              )}
              <div className="contact__success-actions">
                {summaryUrl ? (
                  <a className="btn btn--ink" href={summaryUrl} target="_blank" rel="noopener">
                    WhatsApp'tan da gönder <Arrow />
                  </a>
                ) : (
                  <a className="btn btn--ink" href={site.instagram.dm} target="_blank" rel="noopener">
                    Instagram'dan yaz <Arrow />
                  </a>
                )}
                <a className="link" href={site.instagram.url} target="_blank" rel="noopener">
                  @{site.instagram.handle} takip edin <Arrow />
                </a>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__head">
                <p className="form__title">Ön görüşme talebi</p>
                <span className="stamp" role="img" aria-label="Ön görüşme ücretsizdir">
                  <span className="stamp__paper">
                    <span className="stamp__inner">
                      <span className="stamp__top" lang="it">gratuito</span>
                      <span className="stamp__main">Ücretsiz</span>
                      <span className="stamp__bottom">ön görüşme</span>
                    </span>
                  </span>
                </span>
              </div>

              <div className="form__row">
                <Field label="Ad Soyad" error={errors.name}>
                  <input name="name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} required />
                </Field>
                <div className="form__email">
                  <Field label="E-posta" error={errors.email}>
                    <input
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={set("email")}
                      aria-invalid={!!errors.email}
                      aria-describedby={mailHint ? "email-hint" : undefined}
                      required
                    />
                  </Field>
                  {mailHint && (
                    <p className="form__suggest" id="email-hint" aria-live="polite">
                      Bunu mu demek istediniz?{" "}
                      <button type="button" onClick={() => setForm((f) => ({ ...f, email: mailHint }))}>
                        {mailHint}
                      </button>
                    </p>
                  )}
                </div>
              </div>

              <fieldset className="form__choice">
                <legend>Hangi seviyede okumak istiyorsunuz?</legend>
                <div className="form__chips">
                  {levels.map((l) => (
                    <label key={l.value} className="chip">
                      <input type="radio" name="level" value={l.value} checked={form.level === l.value} onChange={set("level")} />
                      <span>{l.label}</span>
                    </label>
                  ))}
                </div>
                {errors.level && <p className="form__error">{errors.level}</p>}
              </fieldset>

              <div className="form__row">
                <Field label="Eğitim durumunuz" optional error={errors.stage}>
                  <span className="select">
                    <select name="stage" value={form.stage} onChange={set("stage")}>
                      <option value="">Seçin</option>
                      {stages.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </span>
                </Field>
                <Field label="Hedef dönem" optional error={errors.term} hint={termHint(form.term)}>
                  <span className="select">
                    <select name="term" value={form.term} onChange={set("term")}>
                      <option value="">Seçin</option>
                      {terms.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </span>
                </Field>
              </div>

              <div className="form__row">
                <Field label="Telefon / WhatsApp" optional error={errors.phone}>
                  <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
                </Field>
                <Field label="Size nasıl ulaşalım?" optional error={errors.channel}>
                  <span className="select">
                    <select name="channel" value={form.channel} onChange={set("channel")}>
                      <option value="">Fark etmez</option>
                      {channels.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </span>
                </Field>
              </div>

              <fieldset className="form__choice">
                <legend>
                  Ne zaman arayalım? <span className="field__opt">· isteğe bağlı, Türkiye saatiyle</span>
                </legend>
                <div className="form__chips">
                  {contactTimes.map((t) => (
                    <label key={t} className="chip chip--small">
                      <input type="radio" name="contactTime" value={t} checked={form.contactTime === t} onChange={set("contactTime")} />
                      <span>{t}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label="İlgilendiğiniz paket" optional error={errors.package}>
                <span className="select">
                  <select name="package" value={form.package} onChange={set("package")}>
                    <option value="">Henüz bilmiyorum, ön görüşmede konuşalım</option>
                    {packageGroups.map((g) => (
                      <optgroup key={g.title} label={g.title}>
                        {g.options.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </span>
              </Field>

              <Field label="İlgilendiğiniz alan" optional error={errors.field}>
                <input name="field" placeholder="Örn. Mimarlık, İşletme" value={form.field} onChange={set("field")} />
              </Field>

              <Field label="Kısaca kendinizden bahsedin" optional error={errors.message}>
                <textarea name="message" rows={3} value={form.message} onChange={set("message")} maxLength={2000} />
              </Field>

              <Field label="Bizi nereden duydunuz?" optional error={errors.source}>
                <span className="select">
                  <select name="source" value={form.source} onChange={set("source")}>
                    <option value="">Seçin</option>
                    {sources.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </span>
              </Field>

              {/* Honeypot: hidden from people, bots fill it */}
              <div className="form__hp" aria-hidden="true">
                <label>
                  Web sitesi
                  <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                </label>
              </div>

              <label className="check">
                <input type="checkbox" name="consent" checked={form.consent} onChange={set("consent")} />
                <span className="check__box" aria-hidden="true" />
                <span className="check__text">
                  Kişisel verilerimin, talebimle ilgili benimle iletişime geçilmesi amacıyla işlenmesine ve bu amaçla İtalya'ya aktarılmasına onay veriyorum.
                  {site.kvkkUrl && (
                    <>
                      {" "}
                      <a href={site.kvkkUrl} target="_blank" rel="noopener">
                        Aydınlatma metni
                      </a>
                    </>
                  )}
                </span>
              </label>
              {errors.consent && <p className="form__error">{errors.consent}</p>}

              {errors.form && (
                <p className="form__error form__error--block" role="alert">
                  {errors.form}
                  {summaryUrl && (
                    <>
                      {" "}
                      <a className="form__error-link" href={summaryUrl} target="_blank" rel="noopener">
                        Cevaplarınızı WhatsApp'tan gönderin
                      </a>
                    </>
                  )}
                </p>
              )}

              <button className="btn btn--ink form__submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Gönderiliyor…" : "Talebi Gönder"} <Arrow />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, optional, error, hint, children }: { label: string; optional?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="field" data-invalid={error ? true : undefined}>
      <span className="field__label">
        {label}
        {optional && <span className="field__opt"> · isteğe bağlı</span>}
      </span>
      {children}
      {hint && !error && (
        <span className="field__hint" aria-live="polite">
          {hint}
        </span>
      )}
      {error && <span className="form__error">{error}</span>}
    </label>
  );
}
