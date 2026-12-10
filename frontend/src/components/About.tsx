import { about } from "../content";
import { Frame } from "./ui/Frame";
import { Heading } from "./ui/Heading";
import "./About.css";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toLocaleUpperCase("tr"))
    .join("");

export function About() {
  if (!about.people.length) return null;
  return (
    <section className="section section--deep about" id="ekip" aria-labelledby="about-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head about__titles">
            <Heading eyebrow={about.eyebrow} eyebrowIt={about.eyebrowIt} title={about.title} emphasis={about.titleEmphasis} id="about-title" />
          </div>
          {about.lead && (
            <p className="lead about__lead" data-reveal>
              {about.lead}
            </p>
          )}
        </div>

        <ul className="about__people" data-count={about.people.length}>
          {about.people.map((p, i) => (
            <li className="person" key={p.name} data-reveal style={{ ["--delay" as string]: `${i * 0.08}s` }}>
              {p.photo ? (
                <Frame name={p.photo} alt={p.name} arch className="person__photo" sizes="(min-width: 960px) 260px, 60vw" />
              ) : (
                <span className="person__monogram" aria-hidden="true">
                  {initials(p.name)}
                </span>
              )}
              <div className="person__body">
                <h3 className="person__name">{p.name}</h3>
                <p className="person__role">{p.role}</p>
                <p className="person__bio">{p.bio}</p>
                {p.detail && <p className="person__detail">{p.detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
