import { useEffect, useState } from "react";
import { useAnyInView } from "../hooks";
import { site, whatsappUrl } from "../site";
import "./MobileBar.css";

/** Fixed action bar on mobile: appears after the hero, hides at the form/footer. */
export function MobileBar() {
  const [pastHero, setPastHero] = useState(false);
  const inView = useAnyInView(["#iletisim", "#site-footer"]);
  const hidden = !pastHero || inView["#iletisim"] || inView["#site-footer"];

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mobile-bar" data-hidden={hidden || undefined} inert={hidden}>
      {whatsappUrl ? (
        <a className="mobile-bar__ig" href={whatsappUrl} target="_blank" rel="noopener">
          WhatsApp
        </a>
      ) : (
        <a className="mobile-bar__ig" href={site.instagram.dm} target="_blank" rel="noopener">
          Instagram DM
        </a>
      )}
      <a className="mobile-bar__cta" href="#iletisim">
        Ücretsiz Görüşme
      </a>
    </div>
  );
}
