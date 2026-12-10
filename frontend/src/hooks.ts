import { useEffect, useState } from "react";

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
