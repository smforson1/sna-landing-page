import { howItWorksContent } from "../../data/content";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function HowItWorks() {
  return (
    <section
      id="about"
      className="pathway-section"
      aria-labelledby="how-it-works-heading"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={howItWorksContent.eyebrow}
            title={howItWorksContent.title}
            subtitle={howItWorksContent.subtitle}
            align="center"
            titleId="how-it-works-heading"
          />
        </Reveal>

        <ol className="pathway-steps">
          {howItWorksContent.steps.map((step, index) => (
            <li
              key={step.stepNumber}
              className={index % 2 === 1 ? "pathway-step--offset" : undefined}
            >
              <Reveal delayMs={index * 70}>
                <article className="pathway-card">
                  <div className="pathway-card__top">
                    <span className="pathway-card__badge">
                      {step.stepNumber} · {step.stage}
                    </span>
                    <span className="pathway-card__icon">
                      <Icon name={step.icon} size={22} />
                    </span>
                  </div>

                  <h3>{step.title}</h3>
                  <p className="pathway-card__desc">{step.description}</p>

                  <p className="pathway-card__outcome">
                    <span
                      className="pathway-card__outcome-icon"
                      aria-hidden="true"
                    >
                      <Icon name="arrow-right" size={16} />
                    </span>
                    <span>{step.outcome}</span>
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delayMs={220}>
          <p className="pathway-continuity">{howItWorksContent.continuityNote}</p>
        </Reveal>
      </Container>
    </section>
  );
}

