import { heroContent, outreachMediaSlots } from "../../data/content";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";

export default function Hero() {
  const { heroSpotlight } = outreachMediaSlots;

  return (
    <section id="top" className="hero">
      <Container>
        <div className="hero__grid">
          <div>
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
              <Button href={heroContent.primaryCta.href} variant="primary">
                {heroContent.primaryCta.label}
              </Button>
              <Button
                href={heroContent.secondaryCta.href}
                variant="secondary"
                showArrow={false}
              >
                {heroContent.secondaryCta.label}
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

          {/* Reserved fixed-aspect slot blending real outreach photography with the pathway overlay */}
          <div className="hero__visual-slot">
            <img
              src={heroSpotlight.src}
              alt={heroSpotlight.alt}
              width={heroSpotlight.width}
              height={heroSpotlight.height}
              loading="eager"
              decoding="sync"
              className="hero__visual-photo"
            />
            <div className="hero__visual-scrim" aria-hidden="true" />

            <svg
              className="hero-network hero-network--overlay"
              viewBox="0 0 460 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="heroPathGrad"
                  x1="60"
                  y1="360"
                  x2="390"
                  y2="65"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#66A8FF" />
                  <stop offset="55%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#4FE077" />
                </linearGradient>
              </defs>

              {/* Connected network lines */}
              <path
                d="M90 315 C140 265, 130 190, 210 175 C285 160, 295 235, 365 190"
                stroke="#FFFFFF"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M115 125 C175 155, 225 145, 275 100 C310 70, 350 95, 382 72"
                stroke="#7EE39B"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeDasharray="5 6"
              />

              {/* Primary S-shaped pathway echoing the brand mark */}
              <path
                d="M84 342 C175 332, 270 296, 255 244 C240 194, 152 204, 158 148 C164 96, 282 110, 366 64"
                stroke="url(#heroPathGrad)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Growth arrow tip */}
              <path
                d="M346 58 L374 59 L364 85"
                stroke="#4FE077"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Floating pathway nodes */}
              <g className="hero-network__node">
                <circle
                  cx="84"
                  cy="342"
                  r="16"
                  fill="#0A2A5E"
                  fillOpacity="0.88"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <circle cx="84" cy="342" r="6" fill="#66A8FF" />
              </g>

              <g className="hero-network__node hero-network__node--delay-1">
                <circle
                  cx="158"
                  cy="148"
                  r="17"
                  fill="#0A2A5E"
                  fillOpacity="0.88"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <circle cx="158" cy="148" r="6" fill="#FFFFFF" />
              </g>

              <g className="hero-network__node hero-network__node--delay-2">
                <circle
                  cx="255"
                  cy="244"
                  r="15"
                  fill="#0A2A5E"
                  fillOpacity="0.88"
                  stroke="#4FE077"
                  strokeWidth="2.5"
                />
                <circle cx="255" cy="244" r="5.5" fill="#4FE077" />
              </g>

              <g className="hero-network__node hero-network__node--delay-1">
                <circle
                  className="hero-network__pulse"
                  cx="368"
                  cy="64"
                  r="30"
                  stroke="#4FE077"
                  strokeWidth="2"
                />
                <circle cx="368" cy="64" r="18" fill="#2EAF52" />
                <circle cx="368" cy="64" r="6.5" fill="#FFFFFF" />
              </g>
            </svg>

            <p className="hero__visual-badge">
              <span className="hero__eyebrow-accent" aria-hidden="true" />
              <span>{heroSpotlight.badge}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
