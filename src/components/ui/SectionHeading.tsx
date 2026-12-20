interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  titleId?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "default",
  titleId,
}: SectionHeadingProps) {
  const classes = [
    "section-heading",
    align === "center" ? "section-heading--center" : "",
    tone === "light" ? "section-heading--light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classes}>
      <p className="section-heading__eyebrow">
        <span className="section-heading__eyebrow-dot" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={titleId}>{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </header>
  );
}

