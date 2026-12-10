import { testimonials } from "../content";
import { Frame } from "./ui/Frame";
import { Heading } from "./ui/Heading";
import "./Testimonials.css";

export function Testimonials() {
  if (!testimonials.items.length) return null;
  return (
    <section className="section section--deep testimonials" id="deneyimler" aria-labelledby="testimonials-title">
      <div className="wrap">
        <Heading eyebrow={testimonials.eyebrow} eyebrowIt={testimonials.eyebrowIt} title={testimonials.title} emphasis={testimonials.titleEmphasis} id="testimonials-title" />
        <ul className="testimonials__list">
          {testimonials.items.map((t, i) => (
            <li key={t.name} data-reveal style={{ ["--delay" as string]: `${i * 0.08}s` }}>
              <figure className="story">
                <blockquote className="story__quote">“{t.quote}”</blockquote>
                <figcaption className="story__by">
                  {t.photo && <Frame name={t.photo} alt={t.name} className="story__photo" sizes="64px" />}
                  <span>
                    <strong>{t.name}</strong>
                    <span lang="it">
                      {t.program} · {t.university}, {t.city}
                      {t.year ? ` · ${t.year}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
