import { useCallback, useEffect, useRef, useState } from "react";
import { cities } from "../content";
import { CityMap } from "./CityMap";
import { Frame } from "./ui/Frame";
import { Heading } from "./ui/Heading";
import { scrollBehavior, useSwipeHint } from "../hooks";
import "./Cities.css";

const pad = (n: number) => String(n).padStart(2, "0");

export function Cities() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [first, setFirst] = useState(0);
  const [perView, setPerView] = useState(1);
  const total = cities.items.length;
  useSwipeHint(trackRef, "sehirler");

  const measure = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".city");
    if (!track || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const view = Math.max(1, Math.round((track.clientWidth + 1) / step));
    setPerView(view);
    setFirst(atEnd ? total - view : Math.round(track.scrollLeft / step));
  }, [total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>(".city")[Math.max(0, Math.min(index, total - 1))];
    if (track && card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: scrollBehavior() });
  };

  const last = Math.min(first + perView, total);
  const counter = perView > 1 ? `${pad(first + 1)}–${pad(last)}` : pad(first + 1);

  return (
    <section className="section section--light cities" id="sehirler" aria-labelledby="cities-title">
      <div className="wrap cities__head">
        <div className="cities__titles">
          <Heading eyebrow={cities.eyebrow} eyebrowIt={cities.eyebrowIt} title={cities.title} emphasis={cities.titleEmphasis} id="cities-title" />
        </div>
        <div className="cities__controls" data-reveal>
          <p className="cities__counter" aria-live="polite">
            <span>{counter}</span> / {pad(total)}
          </p>
          <button type="button" className="cities__btn cities__btn--prev" onClick={() => goTo(first - perView)} disabled={first === 0} aria-label="Önceki şehirler">
            <span className="arrow" aria-hidden="true" />
          </button>
          <button type="button" className="cities__btn" onClick={() => goTo(first + perView)} disabled={last >= total} aria-label="Sonraki şehirler">
            <span className="arrow" aria-hidden="true" />
          </button>
        </div>
      </div>

      <CityMap onSelect={goTo} />

      <div className="wrap cities__wrap">
        <ul
          className="cities__track"
          ref={trackRef}
          aria-label="Şehirler (sol ve sağ ok tuşlarıyla gezinebilirsiniz)"
          tabIndex={0}
          onKeyDown={(e) => {
            const to = { ArrowRight: first + 1, ArrowLeft: first - 1, Home: 0, End: total - 1 }[e.key];
            if (to === undefined) return;
            e.preventDefault();
            goTo(to);
          }}
          data-reveal
        >
          {cities.items.map((city, i) => (
            <li className="city" key={city.name} aria-label={`${i + 1} / ${total}: ${city.name}`}>
              <div className="city__media">
                <Frame name={city.image} alt={`${city.name}, ${city.region}`} className="city__image" sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 80vw" />
                <span className="city__index">{pad(i + 1)}</span>
              </div>
              <div className="city__body">
                <div className="city__title">
                  <h3 className="city__name">{city.name}</h3>
                  <p className="city__region" lang="it">
                    {city.region}
                  </p>
                </div>
                <p className="city__text">{city.text}</p>
                <p className="city__word">
                  <em lang="it">{city.word.it}</em> {city.word.tr}
                </p>
                <p className="city__unis" lang="it">
                  {city.unis.join(" · ")}
                </p>
                <p className="city__dsu">
                  <span>Burs kurumu</span> {city.dsu}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <nav className="cities__pager" aria-label="Şehir sayfaları">
          {cities.items.map((city, i) => (
            <button
              key={city.name}
              type="button"
              className="cities__dot"
              data-active={(i >= first && i < last) || undefined}
              aria-current={i === first || undefined}
              onClick={() => goTo(i)}
              aria-label={city.name}
            >
              <span className="cities__dot-line" aria-hidden="true" />
              <span className="cities__dot-label">{city.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
