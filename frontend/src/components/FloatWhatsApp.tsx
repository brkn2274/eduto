import { useEffect, useState } from "react";
import { useAnyInView } from "../hooks";
import { whatsappUrl } from "../site";
import "./FloatWhatsApp.css";

/** Desktop only: a quiet WhatsApp pill in the corner once the hero is passed (phones have the bottom bar). */
export function FloatWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const inView = useAnyInView(["#iletisim", "#site-footer"]);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!whatsappUrl) return null;
  const hidden = !pastHero || inView["#iletisim"] || inView["#site-footer"];
  return (
    <a className="float-wa" href={whatsappUrl} target="_blank" rel="noopener" data-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined}>
      <span className="float-wa__dot" aria-hidden="true" />
      WhatsApp'tan yazın
    </a>
  );
}
