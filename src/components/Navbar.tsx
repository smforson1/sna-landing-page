import { useEffect, useRef, useState } from "react";
import { navigationContent, siteMeta } from "../data/content";
import Button from "./ui/Button";
import Container from "./ui/Container";
import Icon from "./ui/Icon";
import Logo from "./ui/Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 16);

      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-surface="dark"]',
      );
      const navProbeY = 38;
      let isDark = false;
      for (const section of Array.from(darkSections)) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navProbeY && rect.bottom >= navProbeY) {
          isDark = true;
          break;
        }
      }
      setOverDark(isDark);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    firstMobileLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navClasses = [
    "navbar",
    scrolled ? "navbar--scrolled" : "",
    overDark && !menuOpen ? "navbar--over-dark" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const activeTone = overDark && !menuOpen ? "white" : "default";

  return (
    <>
      <header className={navClasses}>
        <Container className="navbar__inner">
          <a
            href="#top"
            className="navbar__brand"
            aria-label={`${siteMeta.organizationName} home`}
          >
            <Logo
              variant={activeTone === "white" ? "symbol" : "primary"}
              tone={activeTone}
              eager
              className="navbar__logo-full"
            />
            <Logo
              variant="symbol"
              tone={activeTone}
              eager
              className="navbar__logo-compact"
            />
          </a>

          <nav className="navbar__desktop" aria-label="Primary navigation">
            <ul className="navbar__links">
              {navigationContent.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="navbar__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href={navigationContent.ctaHref} variant="primary" size="sm">
              {navigationContent.ctaLabel}
            </Button>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="navbar__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>
        </Container>
      </header>

      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <ul className="mobile-nav__links">
          {navigationContent.items.map((item, idx) => (
            <li key={item.href}>
              <a
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                href={item.href}
                className="mobile-nav__link"
                onClick={closeMenu}
              >
                <span>{item.label}</span>
                <Icon name="arrow-right" size={18} />
              </a>
            </li>
          ))}
        </ul>
        <Button
          href={navigationContent.ctaHref}
          variant="primary"
          onClick={closeMenu}
        >
          {navigationContent.ctaLabel}
        </Button>
      </nav>
    </>
  );
}
