"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, Section } from "@/components/ui";
import { contact, site } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "interest" | "consent", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Shared field chrome. text-base matters: anything under 16px makes iOS Safari
   zoom the viewport when the field takes focus. */
const fieldClass =
  "min-h-12 w-full rounded-xl border border-ink-line bg-ink px-4 text-base text-sand placeholder:text-sand-faint focus:border-ember focus:outline-none";
const labelClass = "mb-2 block font-display text-sm tracking-[0.1em] uppercase text-sand-dim";

export function Contact() {
  const formId = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const interest = String(data.get("interest") ?? "");

    if (name.length < 2) next.name = "Please tell us your name.";
    if (!emailPattern.test(email)) next.email = "That email address looks incomplete.";
    if (!interest) next.interest = "Pick a route, or “Not sure yet”.";
    if (!data.get("consent")) next.consent = "We need your consent to reply.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Move focus to the first problem so keyboard and screen-reader users
      // land on it rather than hunting for the message.
      const firstKey = Object.keys(next)[0];
      document.getElementById(`${formId}-${firstKey}`)?.focus();
      return;
    }

    // TODO(client): POST to the real enquiry endpoint / CRM here. Nothing
    // leaves the browser today, so no data is stored or transmitted.
    setSent(true);
    form.reset();
  }

  return (
    <Section id="contact" className="border-t border-ink-line bg-ink-soft/40">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="eyebrow text-ember">{contact.eyebrow}</p>
            <h2 className="mt-3 text-display sm:mt-4">{contact.title}</h2>
            <p className="mt-5 text-lead text-sand-dim">{contact.body}</p>

            <dl className="mt-8 space-y-5 border-t border-ink-line pt-7 sm:mt-10">
              <div>
                <dt className="eyebrow text-sand-faint">Call</dt>
                <dd className="mt-1.5">
                  <a
                    href={site.phoneHref}
                    className="font-display text-lg tracking-[0.04em] transition-colors hover:text-ember"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-sand-faint">Email</dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-display text-lg tracking-[0.04em] break-all transition-colors hover:text-ember"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-sand-faint">Workshop</dt>
                <dd className="mt-1.5 max-w-xs text-sand-dim">{site.address}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-ink-line bg-ink p-5 sm:p-7 lg:p-8">
            {sent ? (
              <div role="status" className="py-8 text-center sm:py-16">
                <p className="font-display text-2xl font-semibold text-ember sm:text-3xl">
                  Enquiry noted
                </p>
                <p className="mx-auto mt-4 max-w-sm text-sand-dim">
                  A road captain will be in touch within two working days. If it
                  is urgent, call {site.phone}.
                </p>
                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => setSent(false)}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${formId}-name`} className={labelClass}>
                      Name
                    </label>
                    <input
                      id={`${formId}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                      className={fieldClass}
                    />
                    {errors.name ? (
                      <p id={`${formId}-name-error`} className="mt-2 text-sm text-ember-bright">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={`${formId}-email`} className={labelClass}>
                      Email
                    </label>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                      className={fieldClass}
                    />
                    {errors.email ? (
                      <p id={`${formId}-email-error`} className="mt-2 text-sm text-ember-bright">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor={`${formId}-phone`} className={labelClass}>
                      Phone <span className="text-sand-faint">(optional)</span>
                    </label>
                    <input
                      id={`${formId}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${formId}-riders`} className={labelClass}>
                      Riders
                    </label>
                    <input
                      id={`${formId}-riders`}
                      name="riders"
                      type="number"
                      min={1}
                      max={20}
                      defaultValue={1}
                      inputMode="numeric"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${formId}-interest`} className={labelClass}>
                    Which ride
                  </label>
                  <Select
                    id={`${formId}-interest`}
                    name="interest"
                    invalid={Boolean(errors.interest)}
                    describedBy={errors.interest ? `${formId}-interest-error` : undefined}
                    placeholder="Choose an expedition"
                    options={contact.interests}
                  />
                  {errors.interest ? (
                    <p id={`${formId}-interest-error`} className="mt-2 text-sm text-ember-bright">
                      {errors.interest}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor={`${formId}-experience`} className={labelClass}>
                    Riding experience
                  </label>
                  <Select
                    id={`${formId}-experience`}
                    name="experience"
                    placeholder="Roughly where are you at?"
                    options={contact.experienceLevels}
                  />
                </div>

                <div>
                  <label htmlFor={`${formId}-message`} className={labelClass}>
                    Anything else
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={4}
                    placeholder="Dates you have in mind, your own bike, group details…"
                    className={`${fieldClass} min-h-28 resize-y py-3 leading-relaxed`}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-consent`}
                    className="flex cursor-pointer items-start gap-3 text-sm text-sand-dim"
                  >
                    <input
                      id={`${formId}-consent`}
                      name="consent"
                      type="checkbox"
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
                      className="mt-0.5 size-5 shrink-0 accent-ember"
                    />
                    <span>
                      I am happy for {site.shortName} to contact me about this
                      enquiry.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p id={`${formId}-consent-error`} className="mt-2 text-sm text-ember-bright">
                      {errors.consent}
                    </p>
                  ) : null}
                </div>

                <Button type="submit" className="w-full">
                  Send enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Native select with the platform arrow replaced so it matches the inputs. */
function Select({
  id,
  name,
  options,
  placeholder,
  invalid,
  describedBy,
}: {
  id: string;
  name: string;
  options: readonly string[];
  placeholder: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        defaultValue=""
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${fieldClass} appearance-none pr-11`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 8"
        className="pointer-events-none absolute top-1/2 right-4 w-3 -translate-y-1/2 text-sand-faint"
      >
        <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
