import { useEffect, useState } from "react";
import { heroContent, heroSlides } from "../../data/content";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hasMultipleSlides = heroSlides.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides || isPaused) {
      return;
    }

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused]);

  return (
    <section
      id="top"
      className="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero__media" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={index === activeIndex ? slide.alt : ""}
            width={slide.width}
            height={slide.height}
            loading={index === 0 ? "eager" : "lazy"}
            decoding={index === 0 ? "sync" : "async"}
            className={`hero__bg-img ${
              index === activeIndex ? "hero__bg-img--active" : ""
            }`}
          />
        ))}
        <div className="hero__scrim" />
      </div>

      <Container className="hero__content-wrap">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-accent" aria-hidden="true" />
            <span>{heroContent.eyebrow}</span>
          </p>

          <h1 className="hero__title">
            {heroContent.headlineLead}{" "}
            <span className="hero__title-highlight">
              {heroContent.headlineAccent}
            </span>
          </h1>

          <p className="hero__subtitle">{heroContent.subheadline}</p>

          <div className="hero__actions">
            <Button href={heroContent.primaryCta.href} variant="on-dark">
              {heroContent.primaryCta.label}
            </Button>
            <Button
              href={heroContent.secondaryCta.href}
              variant="secondary"
              showArrow={false}
              className="hero__btn-white"
            >
              {heroContent.secondaryCta.label}
            </Button>
            <Button
              href={heroContent.tertiaryCta.href}
              variant="secondary"
              showArrow={false}
              className="hero__btn-outline"
            >
              {heroContent.tertiaryCta.label}
            </Button>
          </div>

          <ul className="hero__audience-note" aria-label="Who we serve">
            {heroContent.audiences.map((audience) => (
              <li key={audience} className="hero__audience-item">
                <span className="hero__audience-marker" aria-hidden="true">
                  <Icon name="arrow-right" size={15} />
                </span>
                <span>{audience}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {hasMultipleSlides && (
        <div className="hero__dots" role="tablist" aria-label="Hero slides">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show slide ${index + 1}`}
              className={`hero__dot ${
                index === activeIndex ? "hero__dot--active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
