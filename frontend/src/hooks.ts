import { useEffect, useState, type RefObject } from "react";

/** Adds .is-visible to every [data-reveal] element as it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** True while any of the elements matching the selectors are in the viewport. */
export function useAnyInView(selectors: string[], rootMargin = "0px") {
  const [inView, setInView] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        setInView((prev) => {
          const next = { ...prev };
          for (const e of entries) next[(e.target as HTMLElement).dataset.observe ?? e.target.id] = e.isIntersecting;
          return next;
        });
      },
      { rootMargin },
    );
    selectors.forEach((sel) => {
      const el = document.querySelector<HTMLElement>(sel);
      if (el) {
        el.dataset.observe = sel;
        io.observe(el);
      }
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectors.join("|"), rootMargin]);
  return inView;
}

/**
 * Cursor light on cards: the hovered card gets --mx / --my (pointer position inside it) and CSS draws
 * a soft radial glow there. Mouse and trackpad only; one listener for the whole page.
 */
export function useSpotlight(selector = ".services__item, .uni, .listino") {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>(selector);
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
        card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [selector]);
}

/**
 * Sideways lists on touch screens (cities, Instagram posts): the first time the list comes into view it
 * nudges left and back once, so it is clear there is more to swipe. Once per tab, never with reduced motion.
 */
export function useSwipeHint(ref: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (!window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const storeKey = `eduto-ipucu-${key}`;
    try {
      if (sessionStorage.getItem(storeKey)) return;
    } catch {
      /* storage unavailable: show it anyway */
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (el.scrollWidth <= el.clientWidth + 4 || el.scrollLeft > 4) return;
        el.classList.add("swipe-hint");
        el.addEventListener("animationend", () => el.classList.remove("swipe-hint"), { once: true });
        try {
          sessionStorage.setItem(storeKey, "1");
        } catch {
          /* fine */
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, key]);
}

/** "smooth" unless the visitor asked the system to reduce motion. */
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
