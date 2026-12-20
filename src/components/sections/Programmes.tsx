import { programmesContent } from "../../data/content";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="programmes-section"
      aria-labelledby="programmes-heading"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={programmesContent.eyebrow}
            title={programmesContent.title}
            subtitle={programmesContent.subtitle}
            align="center"
            titleId="programmes-heading"
          />
        </Reveal>

        <div className="programmes-grid">
          {programmesContent.items.map((programme, index) => (
            <Reveal
              key={programme.id}
              delayMs={index * 60}
            >
              <article className="programme-card">
                <span className="programme-card__icon">
                  <Icon name={programme.icon} size={24} />
                </span>
                <span className="programme-card__audience">
                  {programme.audience}
                </span>
                <h3>{programme.title}</h3>
                <p className="programme-card__desc">{programme.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={200}>
          <p className="programmes-note">{programmesContent.approachNote}</p>
        </Reveal>
      </Container>
    </section>
  );
}

