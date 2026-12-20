import { ourWorkContent } from "../../data/content";
import Container from "../ui/Container";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

export default function OurWork() {
  const isSingleFeatured = ourWorkContent.photos.length === 1;
  const featuredPhoto = ourWorkContent.photos[0];

  return (
    <section
      id="our-work"
      className="our-work-section"
      aria-labelledby="our-work-heading"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={ourWorkContent.eyebrow}
            title={ourWorkContent.title}
            subtitle={ourWorkContent.subtitle}
            align="center"
            titleId="our-work-heading"
          />
        </Reveal>

        {isSingleFeatured && featuredPhoto ? (
          <Reveal delayMs={80}>
            <article className="our-work-featured">
              <div className="our-work-featured__media">
                <img
                  src={featuredPhoto.src}
                  alt={featuredPhoto.alt}
                  width={featuredPhoto.width}
                  height={featuredPhoto.height}
                  loading="lazy"
                  decoding="async"
                  className="our-work-featured__img"
                />
              </div>

              <div className="our-work-featured__body">
                <span className="our-work-badge">
                  <Icon name="camera" size={15} />
                  <span>{featuredPhoto.tag}</span>
                </span>

                <h3>{featuredPhoto.title}</h3>
                <p className="our-work-featured__caption">
                  {featuredPhoto.caption}
                </p>

                <div className="our-work-next-slot">
                  <p className="our-work-next-slot__title">
                    {ourWorkContent.moreComingTitle}
                  </p>
                  <p className="our-work-next-slot__note">
                    {ourWorkContent.moreComingNote}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ) : (
          <div className="our-work-grid">
            {ourWorkContent.photos.map((photo, index) => (
              <Reveal key={photo.id} delayMs={index * 70}>
                <article className="our-work-card">
                  <div className="our-work-card__media">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="our-work-card__img"
                    />
                  </div>
                  <div className="our-work-card__body">
                    <span className="our-work-badge">{photo.tag}</span>
                    <h3>{photo.title}</h3>
                    <p className="our-work-card__caption">{photo.caption}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
