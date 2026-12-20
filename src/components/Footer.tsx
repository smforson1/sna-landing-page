import {
  footerContent,
  navigationContent,
  siteMeta,
} from "../data/content";
import Container from "./ui/Container";
import Logo from "./ui/Logo";

export default function Footer() {
  return (
    <footer id="contact" className="footer" data-surface="dark">
      <Container>
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Logo
              variant="stacked"
              tone="white"
              className="footer__logo"
            />
            <p className="footer__summary">{footerContent.summary}</p>
          </div>

          <div>
            <h2 className="footer__heading">{footerContent.exploreHeading}</h2>
            <ul className="footer__list">
              {navigationContent.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">{footerContent.connectHeading}</h2>
            <ul className="footer__list">
              <li>
                <a
                  href={`mailto:${siteMeta.contactEmailPlaceholder}`}
                  className="footer__link"
                >
                  {siteMeta.contactEmailPlaceholder}
                </a>
              </li>
              <li>
                <span>{siteMeta.locationPlaceholder}</span>
              </li>
              {footerContent.socialLinks.map((social) => (
                <li key={social.label}>
                  <a href={social.href} className="footer__link">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {footerContent.copyrightSuffix}
          </p>
          <p>{siteMeta.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
