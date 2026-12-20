import { upcomingHubContent } from "../../data/content";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function UpcomingTabs() {
  return (
    <section
      className="upcoming-section"
      aria-labelledby="upcoming-hub-heading"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={upcomingHubContent.eyebrow}
            title={upcomingHubContent.title}
            subtitle={upcomingHubContent.subtitle}
            align="center"
            titleId="upcoming-hub-heading"
          />
        </Reveal>

        <div className="upcoming-grid">
          {upcomingHubContent.items.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 70}>
              <article id={item.id} className="upcoming-card">
                <div className="upcoming-card__header">
                  <span className="upcoming-card__icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span className="upcoming-card__tag">{item.tag}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="upcoming-card__desc">{item.description}</p>

                <p className="upcoming-card__slot">{item.slotNote}</p>

                {item.actionLabel && item.actionHref && (
                  <div className="upcoming-card__action">
                    <Button
                      href={item.actionHref}
                      variant="primary"
                      size="sm"
                    >
                      {item.actionLabel}
                    </Button>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
