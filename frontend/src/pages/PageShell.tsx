import type { ReactNode } from "react";
import { Footer } from "../components/Footer";
import { useReveal } from "../hooks";
import "./PageShell.css";

const links = [
  { href: "/planim", label: "Planım" },
  { href: "/veliler", label: "Veliler" },
  { href: "/rehber", label: "Rehber" },
];

/** Bar and footer for the pages beside the home page (/planim, /veliler). */
export function PageShell({ current, children }: { current: string; children: ReactNode }) {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <header className="pagebar" id="top">
        <div className="wrap pagebar__inner">
          <a className="pagebar__home" href="/" aria-label="Eduto ana sayfa">
            <img src="/brand/eduto-crest-192.webp" width={44} height={44} alt="" />
            <span>Eduto</span>
          </a>
          <nav aria-label="Sayfalar">
            {links.map((l) => (
              <a key={l.href} href={l.href} aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </a>
            ))}
            <a className="pagebar__cta" href="/#iletisim">
              Ücretsiz ön görüşme
            </a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <Footer base="/" />
    </>
  );
}
