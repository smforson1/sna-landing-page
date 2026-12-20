import { ctaContent, outreachMediaSlots } from "../../data/content";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function CTA() {
  const { ctaBackdrop } = outreachMediaSlots;

  return (
    <section
      id="get-started"
      className="cta-section"
      data-surface="dark"
      aria-labelledby="cta-heading"
    >
      <img
        src={ctaBackdrop.src}
        alt=""
        width={ctaBackdrop.width}
        height={ctaBackdrop.height}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="section-backdrop__img"
      />
      <div className="cta-section__scrim" aria-hidden="true" />

      <Container className="cta-section__content">
        <Reveal>
          <div className="cta-box">
            <SectionHeading
              eyebrow={ctaContent.eyebrow}
              title={ctaContent.title}
              subtitle={ctaContent.subtitle}
              align="center"
              tone="light"
              titleId="cta-heading"
            />
            <div className="cta-box__actions">
              <Button href={ctaContent.primaryAction.href} variant="on-dark">
                {ctaContent.primaryAction.label}
              </Button>
              <Button
                href={ctaContent.secondaryAction.href}
                variant="secondary"
                showArrow={false}
                className="cta-box__btn-secondary"
              >
                {ctaContent.secondaryAction.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
