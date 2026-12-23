import { guide, nav } from "../content";
import { site, whatsappUrl } from "../site";
import { Tricolore } from "./ui/Heading";
import "./Footer.css";

/** `base`: "/" on the pages beside the home page, where "#paketler" has to lead back to it. */
export function Footer({ base = "" }: { base?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="site-footer">
      <div className="wrap footer__top">
        <img className="footer__crest" src="/brand/eduto-crest-192.webp" width={112} height={112} alt="Eduto logosu" loading="lazy" />
        <p className="footer__word" aria-label="Eduto">
          <span className="footer__rule" />
          Eduto
          <span className="footer__rule" />
        </p>
        <p className="footer__tag">{site.tagline}</p>
        <p className="footer__motto" lang="it">
          Studiare in Italia, con metodo.
        </p>

        <address className="footer__contact">
          <a href={site.office.mapUrl} target="_blank" rel="noopener" lang="it">
            {site.office.street} · {site.office.city}
          </a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener">
              WhatsApp · {site.whatsappDisplay}
            </a>
          )}
        </address>

        <nav aria-label="Alt menü">
          <ul className="footer__nav">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href.startsWith("#") ? base + item.href : item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href={guide.full.href}>2027/28 Rehberi</a>
            </li>
            <li>
              <a href={`${base}#iletisim`}>İletişim</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="wrap footer__bottom">
        <p>
          © {year} Eduto. Tüm hakları saklıdır. ·{" "}
          <a href={site.kvkkUrl} className="footer__legal">
            KVKK ve gizlilik
          </a> ·{" "}
          <a href="/erisilebilirlik.html" className="footer__legal">
            Erişilebilirlik
          </a>{" "}
          ·{" "}
          <a href="/kosullar.html" className="footer__legal">
            Kullanım koşulları
          </a>
        </p>
        <Tricolore />
        <span className="footer__links">
          <a href={site.instagram.url} target="_blank" rel="noopener">
            Instagram · @{site.instagram.handle}
          </a>
          <a href="#top" className="footer__top-link">
            Başa dön <span className="arrow footer__up" aria-hidden="true" />
          </a>
        </span>
      </div>
    </footer>
  );
}
