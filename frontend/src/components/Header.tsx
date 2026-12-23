import { useEffect, useRef, useState } from "react";
import { guide, nav } from "../content";
import { site } from "../site";
import { Arrow, Tricolore } from "./ui/Heading";
import "./Header.css";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Highlight the menu item of the section in the middle of the screen
  useEffect(() => {
    const sections = nav.filter((n) => n.href.startsWith("#")).map((n) => document.querySelector<HTMLElement>(n.href)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => window.scrollY < 200 && setCurrent("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    // While the menu is open, the page behind it cannot be reached with Tab or a screen reader.
    // .mobile-bar manages its own inert while hidden, so the previous value is put back on close.
    const behind = Array.from(document.querySelectorAll<HTMLElement>("#main, .footer, .mobile-bar, .float-wa"));
    const before = behind.map((el) => el.inert);
    if (open) behind.forEach((el) => (el.inert = true));
    // Focus stays on the "Kapat" button when opening; when closing from inside the menu it returns there.
    if (!open && wasOpen.current && document.activeElement === document.body) toggleRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      if (open) behind.forEach((el, i) => (el.inert = before[i]));
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    <header className="header" data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className="wrap header__inner">
        <a href="#top" className="brand" aria-label="Eduto ana sayfa" onClick={close}>
          <img className="brand__crest" src="/brand/eduto-crest-192.webp" width={62} height={62} alt="" />
          <span className="brand__word">Eduto</span>
        </a>

        <nav className="header__nav" aria-label="Ana menü">
          <ul>
            {nav.filter((item) => item.inHeader !== false).map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={current === item.href ? "location" : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--ghost header__cta" href="#iletisim">
          Ön Görüşme
        </a>

        <button
          type="button"
          ref={toggleRef}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__label">{open ? "Kapat" : "Menü"}</span>
          <span className="menu-toggle__lines" aria-hidden="true" />
        </button>
      </div>
      <span className="header__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>

      {/* Sibling of <header>: its backdrop-filter would otherwise trap this fixed layer */}
      <div id="mobile-menu" className="mobile-menu" data-open={open || undefined} inert={!open}>
        <nav className="wrap mobile-menu__inner" aria-label="Mobil menü">
          <ol className="mobile-menu__list">
            {nav.map((item, i) => (
              <li key={item.href} style={{ ["--i" as string]: i }}>
                <a href={item.href} onClick={close} aria-current={current === item.href ? "location" : undefined}>
                  <span className="mobile-menu__num">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="mobile-menu__foot">
            <a className="mobile-menu__guide" href={guide.full.href}>
              {guide.full.label} <Arrow />
            </a>
            <a className="btn btn--lime" href="#iletisim" onClick={close}>
              Ücretsiz Ön Görüşme <Arrow />
            </a>
            <a className="mobile-menu__ig" href={site.instagram.url} target="_blank" rel="noopener">
              <Tricolore /> Instagram · @{site.instagram.handle}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
