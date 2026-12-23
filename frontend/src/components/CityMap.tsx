import { useState } from "react";
import { cities } from "../content";
import { cityPoints, mapSize, regions } from "../italy-map";
import { sources, turkishStudents } from "../tools-content";
import "./CityMap.css";

// Which side of the point the label goes, so names do not run into each other
const side: Record<string, "left" | "top"> = { Torino: "left", Firenze: "left", Milano: "top" };

/** Italy with our six cities. Choosing one shows its key facts and moves the photo strip to that city. */
export function CityMap({ onSelect }: { onSelect: (index: number) => void }) {
  const [active, setActive] = useState(0);
  const city = cities.items[active];
  const students = turkishStudents[city.name];
  const pick = (i: number) => {
    setActive(i);
    onSelect(i);
  };

  return (
    <div className="wrap citymap" data-reveal>
      <div className="citymap__map">
        <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} aria-hidden="true" focusable="false">
          {regions.map((r) => (
            <path key={r.name} d={r.d} data-active={r.name === city.region || undefined} />
          ))}
        </svg>
        {cities.items.map((c, i) => {
          const [x, y] = cityPoints[c.name];
          return (
            <button
              key={c.name}
              type="button"
              className="citymap__pin"
              data-side={side[c.name]}
              aria-pressed={i === active}
              style={{ left: `${(x / mapSize.width) * 100}%`, top: `${(y / mapSize.height) * 100}%` }}
              onClick={() => pick(i)}
            >
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      <div className="citymap__info" aria-live="polite">
        <p className="citymap__region" lang="it">
          {city.region}
        </p>
        <h3>{city.name}</h3>
        {students ? (
          <p className="citymap__count">
            <strong>{students.n.toLocaleString("tr-TR")}</strong> Türk öğrenci, {students.at}
          </p>
        ) : (
          <p className="citymap__count">Bu şehir için yayımlanmış Türk öğrenci sayısı bulamadık.</p>
        )}
        <dl>
          <div>
            <dt>Üniversiteler</dt>
            <dd lang="it">{city.unis.join(", ")}</dd>
          </div>
          <div>
            <dt>Burs kurumu</dt>
            <dd>{city.dsu}</dd>
          </div>
        </dl>
        <p className="citymap__source">
          Öğrenci sayıları 2024/25,{" "}
          <a href={sources.students.url} target="_blank" rel="noopener">
            {sources.students.label}
          </a>
        </p>
      </div>
    </div>
  );
}
