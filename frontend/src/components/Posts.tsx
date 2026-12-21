import { useEffect, useRef, useState } from "react";
import { posts } from "../content";
import { site } from "../site";
import { Frame } from "./ui/Frame";
import { Arrow, Heading } from "./ui/Heading";
import "./Posts.css";
import { scrollBehavior, useSwipeHint } from "../hooks";

export function Posts() {
  const listRef = useRef<HTMLUListElement>(null);
  useSwipeHint(listRef, "instagram");
  const [current, setCurrent] = useState(0);

  // On phones the cards scroll sideways; the dots show which one is in view.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const card = list.querySelector<HTMLElement>("li");
        if (!card) return;
        const step = card.offsetWidth + parseFloat(getComputedStyle(list).columnGap || "0");
        const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
        setCurrent(atEnd ? posts.items.length - 1 : Math.round(list.scrollLeft / step));
      });
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      list.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (i: number) => {
    const list = listRef.current;
    const card = list?.querySelectorAll<HTMLElement>("li")[i];
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.offsetLeft - parseFloat(getComputedStyle(list).paddingLeft), behavior: scrollBehavior() });
  };

  return (
    <section className="section section--paper posts" id="instagram" aria-labelledby="posts-title">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div className="section-head posts__titles">
            <Heading eyebrow={posts.eyebrow} eyebrowIt={posts.eyebrowIt} title={posts.title} emphasis={posts.titleEmphasis} id="posts-title" />
          </div>
          <div className="posts__intro" data-reveal>
            <p className="lead">{posts.lead}</p>
            <a className="link" href={site.instagram.url} target="_blank" rel="noopener">
              @{site.instagram.handle} <Arrow />
            </a>
          </div>
        </div>
      </div>

      <div className="wrap posts__wrap">
        <ul className="posts__list" ref={listRef}>
          {posts.items.map((p, i) => (
            <li key={p.image} data-reveal style={{ ["--delay" as string]: `${i * 0.08}s` }}>
              <a className="post" href={p.url ?? site.instagram.url} target="_blank" rel="noopener">
                <Frame name={p.image} alt={p.alt} className="post__image" sizes="(min-width: 960px) 30vw, 74vw" />
                <span className="post__bar">
                  <img src="/brand/eduto-crest-192.webp" alt="" width={24} height={24} loading="lazy" />
                  <span className="post__handle">{site.instagram.handle}</span>
                  {p.video && <span className="post__kind">Video</span>}
                  <span className="post__open">
                    <span className="sr-only">Instagram'da</span> Aç <Arrow />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="posts__dots" aria-hidden="true">
          {posts.items.map((p, i) => (
            <button key={p.image} type="button" tabIndex={-1} data-active={i === current || undefined} onClick={() => goTo(i)}>
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
