import { useState, type FormEvent } from "react";
import {
  outreachMediaSlots,
  siteMeta,
  volunteerContent,
} from "../../data/content";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Icon from "../ui/Icon";

interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  background: string;
  organization: string;
  role: string;
  skills: string;
  commitment: string;
  mode: string;
  motivation: string;
  safeguardingAgreed: boolean;
  continuityAgreed: boolean;
}

type FormErrors = Partial<Record<keyof VolunteerFormData, string>>;

const INITIAL_FORM: VolunteerFormData = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  background: "",
  organization: "",
  role: "",
  skills: "",
  commitment: "",
  mode: "in-person",
  motivation: "",
  safeguardingAgreed: false,
  continuityAgreed: false,
};

function validateForm(data: VolunteerFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (data.phone.trim().replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (!data.city.trim()) {
    errors.city = "Please enter your city or region.";
  }
  if (!data.background) {
    errors.background = "Please select your current background.";
  }
  if (!data.role) {
    errors.role = "Please choose the volunteer role you are interested in.";
  }
  if (!data.skills.trim()) {
    errors.skills = "Please list your relevant subjects, tools, or skills.";
  }
  if (!data.commitment) {
    errors.commitment = "Please select how often you can commit.";
  }
  if (!data.mode) {
    errors.mode = "Please choose a preferred participation format.";
  }
  if (data.motivation.trim().length < 20) {
    errors.motivation =
      "Please share a short note (at least 20 characters) about why you want to join.";
  }
  if (!data.safeguardingAgreed) {
    errors.safeguardingAgreed =
      "You must agree to our safeguarding and child-protection expectations.";
  }
  if (!data.continuityAgreed) {
    errors.continuityAgreed =
      "Please confirm that you understand the commitment and communication requirement.";
  }

  return errors;
}

function buildMailtoHref(data: VolunteerFormData): string {
  const subject = encodeURIComponent(
    `Volunteer Application — ${data.fullName} (${data.role})`,
  );
  const body = encodeURIComponent(
    [
      `Full Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone}`,
      `City / Region: ${data.city}`,
      `Background: ${data.background}`,
      `Organization / Institution: ${data.organization || "N/A"}`,
      `Preferred Role: ${data.role}`,
      `Skills / Subjects: ${data.skills}`,
      `Commitment: ${data.commitment}`,
      `Preferred Mode: ${data.mode}`,
      "",
      "Motivation:",
      data.motivation,
      "",
      "Agreements confirmed: Safeguarding & Continuity commitments accepted.",
    ].join("\n"),
  );
  return `mailto:${siteMeta.contactEmailPlaceholder}?subject=${subject}&body=${body}`;
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as
  | string
  | undefined;

export default function VolunteerPage() {
  const [formData, setFormData] = useState<VolunteerFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<VolunteerFormData | null>(
    null,
  );

  const updateField = <K extends keyof VolunteerFormData>(
    key: K,
    value: VolunteerFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      if (firstErrorKey) {
        const el = document.getElementById(`volunteer-${firstErrorKey}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setSubmitError(null);

    if (!FORMSPREE_ENDPOINT) {
      // Fallback when VITE_FORMSPREE_ENDPOINT is not configured yet
      setSubmittedData(formData);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          background: formData.background,
          organization: formData.organization || "N/A",
          role: formData.role,
          skills: formData.skills,
          commitment: formData.commitment,
          mode: formData.mode,
          motivation: formData.motivation,
          safeguardingAgreed: formData.safeguardingAgreed ? "Yes" : "No",
          continuityAgreed: formData.continuityAgreed ? "Yes" : "No",
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      setSubmittedData(formData);
    } catch {
      setSubmitError(
        "Could not send your application right now. Please try again, or use the email app link below.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmittedData(null);
  };

  return (
    <section
      id="volunteer"
      className="volunteer-page"
      aria-labelledby="volunteer-page-heading"
    >
      <Container>
        <div className="volunteer-page__top">
          <a href="#top" className="volunteer-back-link">
            <span className="volunteer-back-link__icon" aria-hidden="true">
              <Icon name="arrow-right" size={16} />
            </span>
            <span>{volunteerContent.backLabel}</span>
          </a>

          <p className="section-heading__eyebrow">
            <span className="section-heading__eyebrow-dot" aria-hidden="true" />
            <span>{volunteerContent.eyebrow}</span>
          </p>
          <h1 id="volunteer-page-heading" className="volunteer-page__title">
            {volunteerContent.title}
          </h1>
          <p className="volunteer-page__subtitle">
            {volunteerContent.subtitle}
          </p>
        </div>

        <div className="volunteer-layout">
          <aside className="volunteer-promise" aria-label="Volunteer commitments">
            <img
              src={outreachMediaSlots.volunteerBackdrop.src}
              alt=""
              width={outreachMediaSlots.volunteerBackdrop.width}
              height={outreachMediaSlots.volunteerBackdrop.height}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="section-backdrop__img"
            />
            <div className="volunteer-promise__scrim" aria-hidden="true" />

            <div className="volunteer-promise__inner">
              <h2 className="volunteer-promise__heading">
                {volunteerContent.promiseTitle}
              </h2>
              <p className="volunteer-promise__sub">
                {volunteerContent.promiseSubtitle}
              </p>

              <ol className="volunteer-promise__list">
                {volunteerContent.commitments.map((item) => (
                  <li key={item.number} className="volunteer-promise__item">
                    <span className="volunteer-promise__num" aria-hidden="true">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="volunteer-promise__item-title">
                        {item.title}
                      </h3>
                      <p className="volunteer-promise__item-desc">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="volunteer-promise__return">
                {volunteerContent.inReturnNote}
              </p>
            </div>
          </aside>

          <div className="volunteer-form-card">
            {submittedData ? (
              <div className="volunteer-success" role="status" aria-live="polite">
                <p className="volunteer-success__badge">Ready to send</p>
                <h2>{volunteerContent.form.successTitle}</h2>
                <p className="volunteer-success__body">
                  {volunteerContent.form.successBody}
                </p>

                <dl className="volunteer-summary">
                  <div>
                    <dt>Applicant</dt>
                    <dd>{submittedData.fullName}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      {submittedData.email} · {submittedData.phone}
                    </dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{submittedData.city}</dd>
                  </div>
                  <div>
                    <dt>Preferred Role</dt>
                    <dd>{submittedData.role}</dd>
                  </div>
                  <div>
                    <dt>Commitment</dt>
                    <dd>
                      {submittedData.commitment} ({submittedData.mode})
                    </dd>
                  </div>
                </dl>

                <div className="volunteer-success__actions">
                  <Button
                    href={buildMailtoHref(submittedData)}
                    variant="primary"
                  >
                    {volunteerContent.form.emailFallbackLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    showArrow={false}
                    onClick={handleReset}
                  >
                    {volunteerContent.form.resetLabel}
                  </Button>
                  <Button href="#top" variant="ghost" showArrow={false}>
                    {volunteerContent.backLabel}
                  </Button>
                </div>
              </div>
            ) : (
              <form className="volunteer-form" onSubmit={handleSubmit} noValidate>
                <div className="volunteer-form__header">
                  <h2>{volunteerContent.form.heading}</h2>
                  <p>{volunteerContent.form.subheading}</p>
                </div>

                <div className="volunteer-form__grid">
                  <div className="form-field">
                    <label htmlFor="volunteer-fullName">Full Name *</label>
                    <input
                      id="volunteer-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Kwame Mensah"
                      value={formData.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "volunteer-fullName-err" : undefined
                      }
                      required
                    />
                    {errors.fullName && (
                      <p
                        id="volunteer-fullName-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-email">Email Address *</label>
                    <input
                      id="volunteer-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="e.g. name@example.com"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "volunteer-email-err" : undefined
                      }
                      required
                    />
                    {errors.email && (
                      <p
                        id="volunteer-email-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-phone">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="volunteer-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. +233 24 000 0000"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "volunteer-phone-err" : undefined
                      }
                      required
                    />
                    {errors.phone && (
                      <p
                        id="volunteer-phone-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-city">City / Region *</label>
                    <input
                      id="volunteer-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Accra, Greater Accra"
                      value={formData.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={
                        errors.city ? "volunteer-city-err" : undefined
                      }
                      required
                    />
                    {errors.city && (
                      <p
                        id="volunteer-city-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-background">
                      Current Background *
                    </label>
                    <select
                      id="volunteer-background"
                      name="background"
                      value={formData.background}
                      onChange={(e) => updateField("background", e.target.value)}
                      aria-invalid={Boolean(errors.background)}
                      aria-describedby={
                        errors.background
                          ? "volunteer-background-err"
                          : undefined
                      }
                      required
                    >
                      <option value="">Select your background</option>
                      {volunteerContent.form.backgrounds.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                    {errors.background && (
                      <p
                        id="volunteer-background-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.background}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-organization">
                      University / Organization (Optional)
                    </label>
                    <input
                      id="volunteer-organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. KNUST, UG, or Workplace"
                      value={formData.organization}
                      onChange={(e) =>
                        updateField("organization", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="volunteer-role">
                      Preferred Volunteer Role *
                    </label>
                    <select
                      id="volunteer-role"
                      name="role"
                      value={formData.role}
                      onChange={(e) => updateField("role", e.target.value)}
                      aria-invalid={Boolean(errors.role)}
                      aria-describedby={
                        errors.role ? "volunteer-role-err" : undefined
                      }
                      required
                    >
                      <option value="">Choose a clear role</option>
                      {volunteerContent.form.roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    {errors.role && (
                      <p
                        id="volunteer-role-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.role}
                      </p>
                    )}
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="volunteer-skills">
                      Relevant Subjects, Tools, or Experience *
                    </label>
                    <input
                      id="volunteer-skills"
                      name="skills"
                      type="text"
                      placeholder="e.g. JHS Maths & Integrated Science, Arduino/Python, career mentoring, public speaking"
                      value={formData.skills}
                      onChange={(e) => updateField("skills", e.target.value)}
                      aria-invalid={Boolean(errors.skills)}
                      aria-describedby={
                        errors.skills ? "volunteer-skills-err" : undefined
                      }
                      required
                    />
                    {errors.skills && (
                      <p
                        id="volunteer-skills-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.skills}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="volunteer-commitment">
                      Availability & Commitment *
                    </label>
                    <select
                      id="volunteer-commitment"
                      name="commitment"
                      value={formData.commitment}
                      onChange={(e) => updateField("commitment", e.target.value)}
                      aria-invalid={Boolean(errors.commitment)}
                      aria-describedby={
                        errors.commitment
                          ? "volunteer-commitment-err"
                          : undefined
                      }
                      required
                    >
                      <option value="">Select your availability</option>
                      {volunteerContent.form.commitments.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.commitment && (
                      <p
                        id="volunteer-commitment-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.commitment}
                      </p>
                    )}
                  </div>

                  <fieldset className="form-field form-fieldset">
                    <legend>Preferred Format *</legend>
                    <div className="form-radio-group">
                      {volunteerContent.form.modes.map((option) => (
                        <label key={option.value} className="form-radio-option">
                          <input
                            type="radio"
                            name="mode"
                            value={option.value}
                            checked={formData.mode === option.value}
                            onChange={(e) => updateField("mode", e.target.value)}
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="form-field form-field--full">
                    <label htmlFor="volunteer-motivation">
                      Why do you want to volunteer with SNA Guides Foundation? *
                    </label>
                    <textarea
                      id="volunteer-motivation"
                      name="motivation"
                      rows={4}
                      placeholder="Tell us briefly what motivates you to mentor or teach JHS and SHS students."
                      value={formData.motivation}
                      onChange={(e) =>
                        updateField("motivation", e.target.value)
                      }
                      aria-invalid={Boolean(errors.motivation)}
                      aria-describedby={
                        errors.motivation
                          ? "volunteer-motivation-err"
                          : undefined
                      }
                      required
                    />
                    {errors.motivation && (
                      <p
                        id="volunteer-motivation-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.motivation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-agreements">
                  <div className="form-checkbox-wrap">
                    <label className="form-checkbox">
                      <input
                        id="volunteer-safeguardingAgreed"
                        type="checkbox"
                        checked={formData.safeguardingAgreed}
                        onChange={(e) =>
                          updateField("safeguardingAgreed", e.target.checked)
                        }
                        aria-invalid={Boolean(errors.safeguardingAgreed)}
                        aria-describedby={
                          errors.safeguardingAgreed
                            ? "volunteer-safeguardingAgreed-err"
                            : undefined
                        }
                      />
                      <span>{volunteerContent.form.safeguardingLabel} *</span>
                    </label>
                    {errors.safeguardingAgreed && (
                      <p
                        id="volunteer-safeguardingAgreed-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.safeguardingAgreed}
                      </p>
                    )}
                  </div>

                  <div className="form-checkbox-wrap">
                    <label className="form-checkbox">
                      <input
                        id="volunteer-continuityAgreed"
                        type="checkbox"
                        checked={formData.continuityAgreed}
                        onChange={(e) =>
                          updateField("continuityAgreed", e.target.checked)
                        }
                        aria-invalid={Boolean(errors.continuityAgreed)}
                        aria-describedby={
                          errors.continuityAgreed
                            ? "volunteer-continuityAgreed-err"
                            : undefined
                        }
                      />
                      <span>{volunteerContent.form.continuityLabel} *</span>
                    </label>
                    {errors.continuityAgreed && (
                      <p
                        id="volunteer-continuityAgreed-err"
                        className="form-error"
                        role="alert"
                      >
                        {errors.continuityAgreed}
                      </p>
                    )}
                  </div>
                </div>

                {submitError && (
                  <p className="form-error" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="volunteer-form__actions">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : volunteerContent.form.submitLabel}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
